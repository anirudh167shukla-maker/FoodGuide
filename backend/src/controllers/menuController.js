import { db } from '../utils/mockDatabase.js';

export const getCategories = async (req, res, next) => {
  try {
    const ownerId = req.user.id;
    const rest = db.restaurants.find((r) => r.owner_id === ownerId);
    const restId = rest ? rest.id : 1;

    const categories = db.categories.filter((c) => c.restaurant_id === restId);
    res.json({ success: true, data: categories });
  } catch (err) {
    next(err);
  }
};

export const addCategory = async (req, res, next) => {
  try {
    const { name } = req.body;
    const ownerId = req.user.id;
    const rest = db.restaurants.find((r) => r.owner_id === ownerId);
    const restId = rest ? rest.id : 1;

    const newCat = {
      id: db.categories.length + 1,
      restaurant_id: restId,
      name,
      display_order: db.categories.length + 1,
    };
    db.categories.push(newCat);
    res.status(201).json({ success: true, data: newCat });
  } catch (err) {
    next(err);
  }
};

export const getMenuItems = async (req, res, next) => {
  try {
    const ownerId = req.user.id;
    const rest = db.restaurants.find((r) => r.owner_id === ownerId);
    const restId = rest ? rest.id : 1;

    const items = db.menu_items.filter((i) => i.restaurant_id === restId);
    res.json({ success: true, data: items });
  } catch (err) {
    next(err);
  }
};

export const addMenuItem = async (req, res, next) => {
  try {
    const ownerId = req.user.id;
    const rest = db.restaurants.find((r) => r.owner_id === ownerId);
    const restId = rest ? rest.id : 1;

    const { name, description, price, category_id, image_url, is_veg, is_available, is_featured } = req.body;

    const newItem = {
      id: db.menu_items.length + 1,
      restaurant_id: restId,
      category_id: category_id || null,
      name,
      description: description || '',
      price: parseFloat(price),
      image_url: image_url || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500',
      is_veg: is_veg !== undefined ? is_veg : false,
      is_available: is_available !== undefined ? is_available : true,
      is_featured: is_featured !== undefined ? is_featured : false,
      created_at: new Date().toISOString(),
    };

    db.menu_items.push(newItem);
    res.status(201).json({ success: true, data: newItem });
  } catch (err) {
    next(err);
  }
};

export const updateMenuItem = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const index = db.menu_items.findIndex((i) => i.id === id);
    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Item not found' });
    }

    db.menu_items[index] = {
      ...db.menu_items[index],
      ...req.body,
    };

    res.json({ success: true, message: 'Item updated', data: db.menu_items[index] });
  } catch (err) {
    next(err);
  }
};

export const toggleItemAvailability = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const { is_available } = req.body;
    const index = db.menu_items.findIndex((i) => i.id === id);
    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Item not found' });
    }

    db.menu_items[index].is_available = Boolean(is_available);
    res.json({ success: true, data: db.menu_items[index] });
  } catch (err) {
    next(err);
  }
};

export const deleteMenuItem = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    db.menu_items = db.menu_items.filter((i) => i.id !== id);
    res.json({ success: true, message: 'Item deleted' });
  } catch (err) {
    next(err);
  }
};
