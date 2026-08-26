import express from 'express';
import {
  getAdminAnalytics,
  getAdminUsers,
  toggleUserStatus,
  getAdminRestaurants,
  updateRestaurantStatus,
  getAdminOrders,
} from '../controllers/adminController.js';
import { authenticateToken } from '../middleware/auth.js';
import { requireRole } from '../middleware/roleGuard.js';

const router = express.Router();

router.use(authenticateToken, requireRole(['ADMIN']));

router.get('/analytics', getAdminAnalytics);
router.get('/users', getAdminUsers);
router.patch('/users/:id/status', toggleUserStatus);
router.get('/restaurants', getAdminRestaurants);
router.patch('/restaurants/:id/status', updateRestaurantStatus);
router.get('/orders', getAdminOrders);

export default router;
