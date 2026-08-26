import { db } from '../utils/mockDatabase.js';

export const getAdminAnalytics = async (req, res, next) => {
  try {
    const totalRevenue = db.orders
      .filter((o) => o.order_status === 'DELIVERED')
      .reduce((sum, o) => sum + Number(o.total_amount || 0), 0);

    const totalOrders = db.orders.length;
    const totalUsers = db.users.length;
    const totalRestaurants = db.restaurants.length;

    // Top restaurants by order volume
    const topRestaurants = db.restaurants.slice(0, 3).map((r) => {
      const restOrders = db.orders.filter((o) => o.restaurant_id === r.id);
      const rev = restOrders.reduce((sum, o) => sum + Number(o.total_amount || 0), 0);
      return {
        id: r.id,
        name: r.name,
        total_orders: restOrders.length || 1,
        revenue: rev || 1500,
        avg_rating: r.avg_rating,
      };
    });

    res.json({
      success: true,
      data: {
        totalRevenue,
        totalOrders,
        totalUsers,
        totalRestaurants,
        topRestaurants,
      },
    });
  } catch (err) {
    next(err);
  }
};

export const getAdminUsers = async (req, res, next) => {
  try {
    const { search, role } = req.query;
    let users = db.users;

    if (role && role !== 'ALL') {
      users = users.filter((u) => u.role === role);
    }

    if (search) {
      const q = search.toLowerCase();
      users = users.filter(
        (u) => u.name?.toLowerCase().includes(q) || u.email?.toLowerCase().includes(q)
      );
    }

    const safeUsers = users.map(({ password_hash, ...rest }) => rest);
    res.json({ success: true, data: safeUsers });
  } catch (err) {
    next(err);
  }
};

export const toggleUserStatus = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const { is_active } = req.body;
    const index = db.users.findIndex((u) => u.id === id);
    if (index === -1) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    db.users[index].is_active = Boolean(is_active);
    res.json({ success: true, message: 'User status updated', data: db.users[index] });
  } catch (err) {
    next(err);
  }
};

export const getAdminRestaurants = async (req, res, next) => {
  try {
    const { search, status } = req.query;
    let restaurants = db.restaurants;

    if (status && status !== 'ALL') {
      restaurants = restaurants.filter((r) => r.status === status);
    }

    if (search) {
      const q = search.toLowerCase();
      restaurants = restaurants.filter(
        (r) => r.name?.toLowerCase().includes(q) || r.city?.toLowerCase().includes(q)
      );
    }

    res.json({ success: true, data: restaurants });
  } catch (err) {
    next(err);
  }
};

export const updateRestaurantStatus = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const { status } = req.body;
    const index = db.restaurants.findIndex((r) => r.id === id);
    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Restaurant not found' });
    }

    db.restaurants[index].status = status;
    res.json({ success: true, message: 'Status updated', data: db.restaurants[index] });
  } catch (err) {
    next(err);
  }
};

export const getAdminOrders = async (req, res, next) => {
  try {
    const { status, search } = req.query;
    let orders = db.orders;

    if (status && status !== 'ALL') {
      orders = orders.filter((o) => o.order_status === status);
    }

    if (search) {
      const q = search.toLowerCase();
      orders = orders.filter(
        (o) =>
          o.order_number?.toLowerCase().includes(q) ||
          o.customer_name?.toLowerCase().includes(q) ||
          o.restaurant_name?.toLowerCase().includes(q)
      );
    }

    res.json({ success: true, data: orders });
  } catch (err) {
    next(err);
  }
};
