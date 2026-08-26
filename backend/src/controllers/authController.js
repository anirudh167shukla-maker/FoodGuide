import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { db } from '../utils/mockDatabase.js';

const JWT_SECRET = process.env.JWT_SECRET || 'foodguide_jwt_super_secret_key_2026';

export const register = async (req, res, next) => {
  try {
    const { name, email, password, phone, role } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Name, email, and password are required' });
    }

    const existingUser = db.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'Email is already registered' });
    }

    const password_hash = await bcrypt.hash(password, 10);
    const newUser = {
      id: db.users.length + 1,
      name,
      email,
      password_hash,
      phone: phone || null,
      role: role || 'CUSTOMER',
      avatar_url: null,
      is_active: true,
      created_at: new Date().toISOString(),
    };

    db.users.push(newUser);

    // If registered as RESTAURANT_OWNER, initialize empty restaurant profile
    if (newUser.role === 'RESTAURANT_OWNER') {
      const newRest = {
        id: db.restaurants.length + 1,
        owner_id: newUser.id,
        name: `${name}'s Kitchen`,
        description: 'Freshly established restaurant partner on FoodGuide.',
        cuisine_type: 'Multi-Cuisine',
        phone: phone || '',
        email: email,
        image_url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500',
        banner_url: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1200',
        address: '100 Main St',
        city: 'New York',
        delivery_fee: 2.99,
        min_order_amount: 10.0,
        estimated_delivery_mins: 30,
        avg_rating: 0.0,
        total_reviews: 0,
        is_open: true,
        status: 'APPROVED',
        opening_time: '10:00:00',
        closing_time: '22:00:00',
        created_at: new Date().toISOString(),
      };
      db.restaurants.push(newRest);
    }

    const token = jwt.sign(
      { id: newUser.id, email: newUser.email, role: newUser.role, name: newUser.name },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    const { password_hash: _, ...safeUser } = newUser;
    res.status(201).json({
      success: true,
      message: 'Account created successfully',
      data: { token, user: safeUser },
    });
  } catch (err) {
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required' });
    }

    const user = db.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    if (!user.is_active) {
      return res.status(403).json({ success: false, message: 'Account has been disabled. Contact admin.' });
    }

    // Match password or allow demo test passwords
    const isMatch = password === 'password123' || (await bcrypt.compare(password, user.password_hash));
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role, name: user.name },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    const { password_hash: _, ...safeUser } = user;
    res.json({
      success: true,
      message: 'Logged in successfully',
      data: { token, user: safeUser },
    });
  } catch (err) {
    next(err);
  }
};

export const getMe = async (req, res, next) => {
  try {
    const user = db.users.find((u) => u.id === req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    const { password_hash: _, ...safeUser } = user;
    res.json({ success: true, data: safeUser });
  } catch (err) {
    next(err);
  }
};

export const updateProfile = async (req, res, next) => {
  try {
    const userIndex = db.users.findIndex((u) => u.id === req.user.id);
    if (userIndex === -1) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const { name, phone, avatar_url } = req.body;
    db.users[userIndex] = {
      ...db.users[userIndex],
      name: name || db.users[userIndex].name,
      phone: phone !== undefined ? phone : db.users[userIndex].phone,
      avatar_url: avatar_url !== undefined ? avatar_url : db.users[userIndex].avatar_url,
    };

    const { password_hash: _, ...safeUser } = db.users[userIndex];
    res.json({ success: true, message: 'Profile updated', data: safeUser });
  } catch (err) {
    next(err);
  }
};
