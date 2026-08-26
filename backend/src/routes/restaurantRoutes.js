import express from 'express';
import {
  getRestaurants,
  getLocations,
  getRestaurantById,
  getRestaurantReviews,
  getOwnerRestaurant,
  updateOwnerRestaurant,
} from '../controllers/restaurantController.js';
import { authenticateToken } from '../middleware/auth.js';
import { requireRole } from '../middleware/roleGuard.js';

const router = express.Router();

// Public routes
router.get('/', getRestaurants);
router.get('/locations', getLocations);
router.get('/:id', getRestaurantById);
router.get('/:id/reviews', getRestaurantReviews);

export default router;
