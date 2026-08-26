import { db } from '../utils/mockDatabase.js';

export const createOrder = async (req, res, next) => {
  try {
    const customer_id = req.user.id;
    const { restaurant_id, items, delivery_address_snapshot, payment_method, special_instructions } = req.body;

    if (!restaurant_id || !items || items.length === 0 || !delivery_address_snapshot) {
      return res.status(400).json({ success: false, message: 'Missing required order details' });
    }

    const rest = db.restaurants.find((r) => r.id === parseInt(restaurant_id));
    if (!rest) {
      return res.status(404).json({ success: false, message: 'Restaurant not found' });
    }

    let subtotal = 0;
    const populatedItems = items.map((line, idx) => {
      const dish = db.menu_items.find((d) => d.id === line.menu_item_id);
      const unitPrice = dish ? Number(dish.price) : 10.0;
      const itemName = dish ? dish.name : 'Deluxe Item';
      const itemTotal = unitPrice * line.quantity;
      subtotal += itemTotal;

      return {
        id: idx + 1,
        menu_item_id: line.menu_item_id,
        item_name: itemName,
        unit_price: unitPrice,
        quantity: line.quantity,
        total_price: itemTotal,
        special_requests: line.special_requests || '',
      };
    });

    const delivery_fee = Number(rest.delivery_fee || 2.99);
    const tax = Number((subtotal * 0.05).toFixed(2));
    const total_amount = Number((subtotal + delivery_fee + tax).toFixed(2));

    const orderId = db.orders.length + 1;
    const order_number = `FG-20260824-${String(orderId).padStart(4, '0')}`;

    const newOrder = {
      id: orderId,
      order_number,
      customer_id,
      customer_name: req.user.name || 'Valued Customer',
      customer_phone: req.user.phone || '+1555000005',
      restaurant_id: rest.id,
      restaurant_name: rest.name,
      restaurant_phone: rest.phone || '+1555111001',
      delivery_address_snapshot,
      subtotal,
      delivery_fee,
      tax,
      total_amount,
      payment_method: payment_method || 'CASH_ON_DELIVERY',
      payment_status: payment_method === 'CASH_ON_DELIVERY' ? 'PENDING' : 'PAID',
      order_status: 'PLACED',
      special_instructions: special_instructions || '',
      created_at: new Date().toISOString(),
      items: populatedItems,
    };

    db.orders.unshift(newOrder);

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      data: newOrder,
    });
  } catch (err) {
    next(err);
  }
};

export const getOrders = async (req, res, next) => {
  try {
    let orders = db.orders;

    if (req.user.role === 'CUSTOMER') {
      orders = orders.filter((o) => o.customer_id === req.user.id);
    } else if (req.user.role === 'RESTAURANT_OWNER') {
      const ownerRest = db.restaurants.find((r) => r.owner_id === req.user.id);
      const restId = ownerRest ? ownerRest.id : 1;
      orders = orders.filter((o) => o.restaurant_id === restId);
    }

    res.json({ success: true, data: orders });
  } catch (err) {
    next(err);
  }
};

export const getOrderById = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const order = db.orders.find((o) => o.id === id);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }
    res.json({ success: true, data: order });
  } catch (err) {
    next(err);
  }
};

export const cancelOrder = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const { reason } = req.body;
    const index = db.orders.findIndex((o) => o.id === id);
    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    if (db.orders[index].order_status !== 'PLACED') {
      return res.status(400).json({
        success: false,
        message: 'Order cannot be cancelled once cooking has begun.',
      });
    }

    db.orders[index].order_status = 'CANCELLED';
    db.orders[index].cancellation_reason = reason || 'Customer requested cancellation';

    res.json({ success: true, message: 'Order cancelled', data: db.orders[index] });
  } catch (err) {
    next(err);
  }
};

export const updateOrderStatus = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const { order_status } = req.body;
    const index = db.orders.findIndex((o) => o.id === id);
    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    db.orders[index].order_status = order_status;
    if (order_status === 'DELIVERED') {
      db.orders[index].delivered_at = new Date().toISOString();
      db.orders[index].payment_status = 'PAID';
    }

    res.json({ success: true, message: 'Order status updated', data: db.orders[index] });
  } catch (err) {
    next(err);
  }
};
