import { RecommendationEngine } from '../services/recommendationEngine.js';
import { db } from '../utils/mockDatabase.js';

export const getRecommendations = async (req, res, next) => {
  try {
    const preferences = req.body || {};
    const recommendations = RecommendationEngine.generateRecommendations(preferences, db);

    res.json({
      success: true,
      data: recommendations,
      meta: {
        totalMatches: recommendations.length,
        criteria: preferences,
      },
    });
  } catch (err) {
    next(err);
  }
};
