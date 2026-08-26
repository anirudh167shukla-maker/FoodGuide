import { db } from '../utils/mockDatabase.js';

export const getRestaurants = async (req, res, next) => {
  try {
    const { city, cuisine, search, minRating, freeDelivery, sortBy } = req.query;

    let result = db.restaurants.filter((r) => r.status === 'APPROVED');

    if (city && city !== 'All Cities') {
      result = result.filter((r) => r.city?.toLowerCase() === city.toLowerCase());
    }

    if (cuisine && cuisine !== 'All') {
      result = result.filter((r) =>
        r.cuisine_type?.toLowerCase().includes(cuisine.toLowerCase())
      );
    }

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (r) =>
          r.name?.toLowerCase().includes(q) ||
          r.cuisine_type?.toLowerCase().includes(q) ||
          r.description?.toLowerCase().includes(q)
      );
    }

    if (minRating) {
      result = result.filter((r) => Number(r.avg_rating) >= parseFloat(minRating));
    }

    if (freeDelivery === 'true' || freeDelivery === true) {
      result = result.filter((r) => Number(r.delivery_fee) === 0);
    }

    // Attach menu items to each restaurant for easy preview
    const populated = result.map((r) => ({
      ...r,
      menu_items: db.menu_items.filter((item) => item.restaurant_id === r.id),
    }));

    // Sorting
    if (sortBy === 'rating_desc') {
      populated.sort((a, b) => Number(b.avg_rating) - Number(a.avg_rating));
    } else if (sortBy === 'delivery_fee_asc') {
      populated.sort((a, b) => Number(a.delivery_fee) - Number(b.delivery_fee));
    } else if (sortBy === 'time_asc') {
      populated.sort((a, b) => (a.estimated_delivery_mins || 30) - (b.estimated_delivery_mins || 30));
    }

    res.json({ success: true, data: populated });
  } catch (err) {
    next(err);
  }
};

export const getLocations = async (req, res, next) => {
  try {
    const cities = Array.from(new Set(db.restaurants.map((r) => r.city).filter(Boolean)));
    res.json({ success: true, data: cities });
  } catch (err) {
    next(err);
  }
};

export const getRestaurantById = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const rest = db.restaurants.find((r) => r.id === id);
    if (!rest) {
      return res.status(404).json({ success: false, message: 'Restaurant not found' });
    }

    const categories = db.categories
      .filter((c) => c.restaurant_id === id)
      .sort((a, b) => a.display_order - b.display_order);

    const menu_items = db.menu_items.filter((i) => i.restaurant_id === id);
    const reviews = db.reviews.filter((r) => r.restaurant_id === id);

    res.json({
      success: true,
      data: {
        ...rest,
        categories,
        menu_items,
        reviews,
      },
    });
  } catch (err) {
    next(err);
  }
};

export const getRestaurantReviews = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const reviews = db.reviews.filter((r) => r.restaurant_id === id);
    res.json({ success: true, data: reviews });
  } catch (err) {
    next(err);
  }
};

// Owner Operations
export const getOwnerRestaurant = async (req, res, next) => {
  try {
    const ownerId = req.user.id;
    let rest = db.restaurants.find((r) => r.owner_id === ownerId);
    if (!rest) {
      // If none, create default for owner
      rest = {
        id: db.restaurants.length + 1,
        owner_id: ownerId,
        name: `${req.user.name}'s Kitchen`,
        description: 'Quality food made with passion.',
        cuisine_type: 'Multi-Cuisine',
        address: '120 Mulberry St',
        city: 'New York',
        delivery_fee: 2.99,
        min_order_amount: 10.0,
        estimated_delivery_mins: 30,
        avg_rating: 4.8,
        total_reviews: 2,
        is_open: true,
        status: 'APPROVED',
        opening_time: '10:00:00',
        closing_time: '22:00:00',
        created_at: new Date().toISOString(),
      };
      db.restaurants.push(rest);
    }
    res.json({ success: true, data: rest });
  } catch (err) {
    next(err);
  }
};

export const updateOwnerRestaurant = async (req, res, next) => {
  try {
    const ownerId = req.user.id;
    const index = db.restaurants.findIndex((r) => r.owner_id === ownerId);
    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Restaurant not found' });
    }

    db.restaurants[index] = {
      ...db.restaurants[index],
      ...req.body,
    };

    res.json({ success: true, message: 'Restaurant updated', data: db.restaurants[index] });
  } catch (err) {
    next(err);
  }
};
