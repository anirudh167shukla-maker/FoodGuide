import { db } from '../utils/mockDatabase.js';

export const getAddresses = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const addresses = db.addresses.filter((a) => a.user_id === userId);
    res.json({ success: true, data: addresses });
  } catch (err) {
    next(err);
  }
};

export const addAddress = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { label, street_address, city, state, postal_code, delivery_notes, is_default } = req.body;

    if (!street_address || !city) {
      return res.status(400).json({ success: false, message: 'Street address and city are required' });
    }

    if (is_default) {
      db.addresses.forEach((a) => {
        if (a.user_id === userId) a.is_default = false;
      });
    }

    const newAddr = {
      id: db.addresses.length + 1,
      user_id: userId,
      label: label || 'Home',
      street_address,
      city,
      state: state || 'NY',
      postal_code: postal_code || '',
      delivery_notes: delivery_notes || '',
      is_default: Boolean(is_default),
      created_at: new Date().toISOString(),
    };

    db.addresses.push(newAddr);
    res.status(201).json({ success: true, message: 'Address saved', data: newAddr });
  } catch (err) {
    next(err);
  }
};

export const updateAddress = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const userId = req.user.id;
    const index = db.addresses.findIndex((a) => a.id === id && a.user_id === userId);
    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Address not found' });
    }

    if (req.body.is_default) {
      db.addresses.forEach((a) => {
        if (a.user_id === userId) a.is_default = false;
      });
    }

    db.addresses[index] = {
      ...db.addresses[index],
      ...req.body,
    };

    res.json({ success: true, message: 'Address updated', data: db.addresses[index] });
  } catch (err) {
    next(err);
  }
};

export const deleteAddress = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const userId = req.user.id;
    db.addresses = db.addresses.filter((a) => !(a.id === id && a.user_id === userId));
    res.json({ success: true, message: 'Address deleted' });
  } catch (err) {
    next(err);
  }
};

export const setDefaultAddress = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const userId = req.user.id;
    db.addresses.forEach((a) => {
      if (a.user_id === userId) a.is_default = a.id === id;
    });
    res.json({ success: true, message: 'Default address updated' });
  } catch (err) {
    next(err);
  }
};
