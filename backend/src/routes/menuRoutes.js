import express from 'express';
import {
  getCategories,
  addCategory,
  getMenuItems,
  addMenuItem,
  updateMenuItem,
  toggleItemAvailability,
  deleteMenuItem,
} from '../controllers/menuController.js';
import {
  getOwnerRestaurant,
  updateOwnerRestaurant,
} from '../controllers/restaurantController.js';
import { getOrders, updateOrderStatus } from '../controllers/orderController.js';
import { replyToReview } from '../controllers/reviewController.js';
import { authenticateToken } from '../middleware/auth.js';
import { requireRole } from '../middleware/roleGuard.js';

const router = express.Router();

// Owner Protected Routes
router.use(authenticateToken, requireRole(['RESTAURANT_OWNER', 'ADMIN']));

// Restaurant Profile
router.get('/restaurant', getOwnerRestaurant);
router.put('/restaurant', updateOwnerRestaurant);

// Categories
router.get('/categories', getCategories);
router.post('/categories', addCategory);

// Menu Items
router.get('/menu-items', getMenuItems);
router.post('/menu-items', addMenuItem);
router.put('/menu-items/:id', updateMenuItem);
router.patch('/menu-items/:id/availability', toggleItemAvailability);
router.delete('/menu-items/:id', deleteMenuItem);

// Orders Fulfillment
router.get('/orders', getOrders);
router.patch('/orders/:id/status', updateOrderStatus);

// Review Replies
router.post('/reviews/:id/reply', replyToReview);

// Owner analytics summary
router.get('/analytics', (req, res) => {
  res.json({
    success: true,
    data: {
      todayRevenue: 485.5,
      activeOrdersCount: 2,
      totalMenuItems: 12,
      avgRating: 4.8,
    },
  });
});

export default router;
