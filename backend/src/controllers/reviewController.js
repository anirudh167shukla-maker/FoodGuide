import { db } from '../utils/mockDatabase.js';

export const createReview = async (req, res, next) => {
  try {
    const customer_id = req.user.id;
    const { order_id, restaurant_id, rating, comment } = req.body;

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ success: false, message: 'Rating must be between 1 and 5 stars' });
    }

    const newRev = {
      id: db.reviews.length + 1,
      order_id: parseInt(order_id),
      customer_id,
      customer_name: req.user.name || 'Verified Customer',
      restaurant_id: parseInt(restaurant_id),
      rating: parseInt(rating),
      comment: comment || '',
      reply: null,
      created_at: new Date().toISOString(),
    };

    db.reviews.unshift(newRev);

    // Recalculate restaurant avg rating
    const restReviews = db.reviews.filter((r) => r.restaurant_id === parseInt(restaurant_id));
    const avg = restReviews.reduce((sum, r) => sum + r.rating, 0) / restReviews.length;
    const restIndex = db.restaurants.findIndex((r) => r.id === parseInt(restaurant_id));
    if (restIndex > -1) {
      db.restaurants[restIndex].avg_rating = parseFloat(avg.toFixed(2));
      db.restaurants[restIndex].total_reviews = restReviews.length;
    }

    res.status(201).json({ success: true, message: 'Review submitted', data: newRev });
  } catch (err) {
    next(err);
  }
};

export const replyToReview = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const { reply } = req.body;
    const index = db.reviews.findIndex((r) => r.id === id);
    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Review not found' });
    }

    db.reviews[index].reply = reply;
    res.json({ success: true, message: 'Reply posted', data: db.reviews[index] });
  } catch (err) {
    next(err);
  }
};
