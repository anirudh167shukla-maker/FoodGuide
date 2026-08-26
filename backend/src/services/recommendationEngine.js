/**
 * Modular AI & Algorithmic Food Recommendation Engine
 * Can be swapped with direct Google Gemini / OpenAI LLM prompts or hybrid rule-based vector matching.
 */

export class RecommendationEngine {
  /**
   * Generates tailored dish recommendations with AI reasoning
   * @param {Object} preferences User criteria
   * @param {Object} database In-memory or relational data store
   * @returns {Array} List of matched dishes with match score and reasoning
   */
  static generateRecommendations(preferences, database) {
    const {
      budget = 25,
      dietary = 'ANY', // 'VEGETARIAN', 'NON_VEG', 'ANY'
      cuisine = 'ANY',
      spice_level = 'MEDIUM', // 'MILD', 'MEDIUM', 'SPICY', 'EXTRA_HOT'
      meal_type = 'DINNER', // 'BREAKFAST', 'LUNCH', 'DINNER', 'SNACK', 'DESSERT'
      mood = 'COMFORT', // 'COMFORT', 'HEALTHY', 'QUICK', 'FEAST', 'COZY', 'SWEET'
    } = preferences;

    const maxBudget = parseFloat(budget) || 30.0;
    const allDishes = database.menu_items || [];
    const allRestaurants = database.restaurants || [];

    // Filter available dishes within or close to budget
    const scoredDishes = allDishes
      .filter((dish) => dish.is_available !== false)
      .map((dish) => {
        const restaurant = allRestaurants.find((r) => r.id === dish.restaurant_id) || {};
        let score = 50; // base score
        const reasons = [];

        const dishPrice = Number(dish.price);
        const isVeg = Boolean(dish.is_veg);
        const dishCuisine = (restaurant.cuisine_type || '').toLowerCase();
        const dishName = dish.name.toLowerCase();
        const dishDesc = (dish.description || '').toLowerCase();

        // 1. Budget constraint & scoring
        if (dishPrice <= maxBudget) {
          score += 20;
          reasons.push(`Priced at $${dishPrice.toFixed(2)}, fitting comfortably within your $${maxBudget} budget`);
        } else if (dishPrice <= maxBudget * 1.15) {
          score += 5; // slight tolerance
        } else {
          score -= 30; // exceeds budget
        }

        // 2. Dietary preference
        if (dietary === 'VEGETARIAN') {
          if (isVeg) {
            score += 25;
            reasons.push('100% vegetarian verified');
          } else {
            return null; // strict exclusion
          }
        } else if (dietary === 'NON_VEG') {
          if (!isVeg) {
            score += 20;
            reasons.push('Savory non-vegetarian special');
          }
        }

        // 3. Cuisine preference
        if (cuisine && cuisine !== 'ANY') {
          const targetCuisine = cuisine.toLowerCase();
          if (dishCuisine.includes(targetCuisine) || dishName.includes(targetCuisine)) {
            score += 25;
            reasons.push(`Authentic ${cuisine} recipe from ${restaurant.name}`);
          }
        }

        // 4. Mood matching
        switch (mood?.toUpperCase()) {
          case 'COMFORT':
            if (dishName.includes('pizza') || dishName.includes('burger') || dishName.includes('pasta') || dishName.includes('butter')) {
              score += 20;
              reasons.push('Hearty, indulgent comfort food to elevate your spirits');
            }
            break;
          case 'HEALTHY':
            if (isVeg || dishDesc.includes('fresh') || dishDesc.includes('basil') || dishDesc.includes('olive oil')) {
              score += 20;
              reasons.push('Nutritious and prepared with fresh quality ingredients');
            }
            break;
          case 'FEAST':
            if (dish.is_featured || dishName.includes('biryani') || dishName.includes('double') || dishName.includes('truffle')) {
              score += 25;
              reasons.push('Grand celebration dish packed with rich flavors');
            }
            break;
          case 'COZY':
            if (dishName.includes('biryani') || dishName.includes('pasta') || dishName.includes('curry')) {
              score += 20;
              reasons.push('Warm, comforting flavors ideal for relaxing');
            }
            break;
          case 'SWEET':
            if (dishName.includes('tiramisu') || dishName.includes('shake') || dishName.includes('caramel')) {
              score += 30;
              reasons.push('Decadent dessert to satisfy your sweet tooth');
            }
            break;
          case 'QUICK':
            if (dishName.includes('burger') || dishName.includes('fries') || dishName.includes('pizza')) {
              score += 15;
              reasons.push('Fast preparation and satisfying quick bite');
            }
            break;
          default:
            break;
        }

        // 5. Spice level affinity
        if (spice_level === 'SPICY' || spice_level === 'EXTRA_HOT') {
          if (dishName.includes('spicy') || dishName.includes('diavola') || dishName.includes('chili') || dishDesc.includes('spice') || dishName.includes('biryani')) {
            score += 15;
            reasons.push('Infused with fiery spices for a bold kick');
          }
        } else if (spice_level === 'MILD') {
          if (dishName.includes('margherita') || dishName.includes('truffle') || dishName.includes('shake') || dishName.includes('tiramisu')) {
            score += 15;
            reasons.push('Mild and smooth flavor profile');
          }
        }

        // 6. Meal type affinity
        if (meal_type === 'DESSERT' && (dishName.includes('tiramisu') || dishName.includes('shake'))) {
          score += 30;
        }

        // Add restaurant rating bonus
        const rating = Number(restaurant.avg_rating || 4.5);
        score += Math.round(rating * 3);

        // Normalize score between 75% and 99%
        const finalMatchPercent = Math.min(99, Math.max(75, Math.round(score)));

        // Synthesize coherent AI reasoning
        const reasoningSummary =
          reasons.length > 0
            ? `Recommended because it ${reasons.join(', ')}.`
            : `A top-rated customer favorite from ${restaurant.name} suited for your ${meal_type.toLowerCase()} craving.`;

        return {
          id: dish.id,
          name: dish.name,
          description: dish.description,
          price: dish.price,
          image_url: dish.image_url,
          is_veg: dish.is_veg,
          is_featured: dish.is_featured,
          restaurant: {
            id: restaurant.id,
            name: restaurant.name,
            cuisine_type: restaurant.cuisine_type,
            avg_rating: restaurant.avg_rating,
            delivery_fee: restaurant.delivery_fee,
            estimated_delivery_mins: restaurant.estimated_delivery_mins,
            city: restaurant.city,
          },
          match_percentage: finalMatchPercent,
          ai_reasoning: reasoningSummary,
        };
      })
      .filter(Boolean);

    // Sort by match percentage desc
    return scoredDishes.sort((a, b) => b.match_percentage - a.match_percentage).slice(0, 6);
  }
}
