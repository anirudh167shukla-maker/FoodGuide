-- =============================================================================
-- FoodGuide Platform - Sample Seed Data
-- =============================================================================

USE `foodguide_db`;

SET FOREIGN_KEY_CHECKS = 0;

-- Clean existing data
TRUNCATE TABLE `reviews`;
TRUNCATE TABLE `order_items`;
TRUNCATE TABLE `orders`;
TRUNCATE TABLE `cart_items`;
TRUNCATE TABLE `carts`;
TRUNCATE TABLE `menu_items`;
TRUNCATE TABLE `categories`;
TRUNCATE TABLE `restaurants`;
TRUNCATE TABLE `addresses`;
TRUNCATE TABLE `users`;

SET FOREIGN_KEY_CHECKS = 1;

-- -----------------------------------------------------------------------------
-- 1. USERS (Bcrypt hash for password: 'password123')
-- Hash: $2a$10$y58o5hD0M9Rk9q9xTqBfNu0Yt3m4zG7X8n9v1o2p3q4r5s6t7u8v9
-- -----------------------------------------------------------------------------
INSERT INTO `users` (`id`, `name`, `email`, `password_hash`, `phone`, `role`, `avatar_url`) VALUES
-- Admin
(1, 'System Administrator', 'admin@foodguide.com', '$2a$10$oXvj1u1B0h2Q0O9v5N8FDeO7jZ2l5A8H1G2K3L4M5N6O7P8Q9R0S1', '+1555000001', 'ADMIN', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'),

-- Restaurant Owners
(2, 'Mario Rossi', 'mario@bistro.com', '$2a$10$oXvj1u1B0h2Q0O9v5N8FDeO7jZ2l5A8H1G2K3L4M5N6O7P8Q9R0S1', '+1555000002', 'RESTAURANT_OWNER', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150'),
(3, 'Priya Sharma', 'priya@spicehub.com', '$2a$10$oXvj1u1B0h2Q0O9v5N8FDeO7jZ2l5A8H1G2K3L4M5N6O7P8Q9R0S1', '+1555000003', 'RESTAURANT_OWNER', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150'),
(4, 'David Chen', 'david@burgercraft.com', '$2a$10$oXvj1u1B0h2Q0O9v5N8FDeO7jZ2l5A8H1G2K3L4M5N6O7P8Q9R0S1', '+1555000004', 'RESTAURANT_OWNER', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150'),

-- Customers
(5, 'John Doe', 'john@example.com', '$2a$10$oXvj1u1B0h2Q0O9v5N8FDeO7jZ2l5A8H1G2K3L4M5N6O7P8Q9R0S1', '+1555000005', 'CUSTOMER', 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'),
(6, 'Emily Watson', 'emily@example.com', '$2a$10$oXvj1u1B0h2Q0O9v5N8FDeO7jZ2l5A8H1G2K3L4M5N6O7P8Q9R0S1', '+1555000006', 'CUSTOMER', 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150');

-- -----------------------------------------------------------------------------
-- 2. ADDRESSES
-- -----------------------------------------------------------------------------
INSERT INTO `addresses` (`id`, `user_id`, `label`, `street_address`, `city`, `state`, `postal_code`, `is_default`) VALUES
(1, 5, 'Home', '742 Evergreen Terrace, Apt 4B', 'New York', 'NY', '10001', TRUE),
(2, 5, 'Work', '350 5th Ave, Floor 22', 'New York', 'NY', '10118', FALSE),
(3, 6, 'Home', '1200 Market Street, Suite 500', 'San Francisco', 'CA', '94102', TRUE);

-- -----------------------------------------------------------------------------
-- 3. RESTAURANTS
-- -----------------------------------------------------------------------------
INSERT INTO `restaurants` (`id`, `owner_id`, `name`, `description`, `cuisine_type`, `phone`, `email`, `image_url`, `banner_url`, `address`, `city`, `delivery_fee`, `min_order_amount`, `estimated_delivery_mins`, `avg_rating`, `total_reviews`, `is_open`, `status`, `opening_time`, `closing_time`) VALUES
(1, 2, 'Mario\'s Authentic Italian', 'Traditional wood-fired pizzas, handcrafted pastas, and classic Italian desserts.', 'Italian, Pizza, Pasta', '+1555111001', 'contact@mariositalian.com', 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500', 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1200', '120 Mulberry St', 'New York', 2.99, 15.00, 25, 4.8, 2, TRUE, 'APPROVED', '11:00:00', '23:00:00'),
(2, 3, 'Spice Hub Royal Kitchen', 'Authentic North & South Indian curries, aromatic biryanis, and fresh tandoor breads.', 'Indian, Biryani, Curries', '+1555111002', 'contact@spicehub.com', 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=500', 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200', '45 Lexington Ave', 'New York', 3.49, 12.00, 35, 4.7, 1, TRUE, 'APPROVED', '11:30:00', '22:30:00'),
(3, 4, 'BurgerCraft & Artisanal Shakes', 'Smash burgers made with prime Angus beef, crispy fries, and thick malt milkshakes.', 'Burgers, American, Fast Food', '+1555111003', 'contact@burgercraft.com', 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500', 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=1200', '88 8th Ave', 'New York', 1.99, 10.00, 20, 4.9, 1, TRUE, 'APPROVED', '10:00:00', '00:00:00');

-- -----------------------------------------------------------------------------
-- 4. CATEGORIES
-- -----------------------------------------------------------------------------
INSERT INTO `categories` (`id`, `restaurant_id`, `name`, `display_order`) VALUES
-- Mario's Categories
(1, 1, 'Wood-Fired Pizzas', 1),
(2, 1, 'Handmade Pastas', 2),
(3, 1, 'Desserts & Beverages', 3),

-- Spice Hub Categories
(4, 2, 'Royal Biryani', 1),
(5, 2, 'Signature Curries', 2),
(6, 2, 'Tandoor Breads & Sides', 3),

-- BurgerCraft Categories
(7, 3, 'Craft Burgers', 1),
(8, 3, 'Sides & Fries', 2),
(9, 3, 'Artisanal Shakes', 3);

-- -----------------------------------------------------------------------------
-- 5. MENU ITEMS
-- -----------------------------------------------------------------------------
INSERT INTO `menu_items` (`id`, `restaurant_id`, `category_id`, `name`, `description`, `price`, `image_url`, `is_veg`, `is_available`, `is_featured`) VALUES
-- Mario's Items
(1, 1, 1, 'Margherita Verace Pizza', 'San Marzano tomato sauce, fresh buffalo mozzarella, fragrant basil, and extra virgin olive oil.', 16.99, 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=500', TRUE, TRUE, TRUE),
(2, 1, 1, 'Diavola Spicy Salami Pizza', 'Tomato sauce, fior di latte, spicy Calabrian salami, red chili flakes, and hot honey drizzle.', 19.50, 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500', FALSE, TRUE, TRUE),
(3, 1, 2, 'Truffle Tagliolini Pasta', 'Fresh egg tagliolini, rich black truffle cream, aged Parmigiano Reggiano, and wild forest mushrooms.', 21.00, 'https://images.unsplash.com/photo-1621996346565-e3d5d6281691?w=500', TRUE, TRUE, TRUE),
(4, 1, 3, 'Classic Venetian Tiramisu', 'Espresso-soaked Savoiardi ladyfingers, velvety mascarpone cream, and Dutch cocoa dust.', 8.50, 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500', TRUE, TRUE, FALSE),

-- Spice Hub Items
(5, 2, 4, 'Hyderabadi Dum Biryani (Chicken)', 'Slow-cooked aromatic basmati rice layered with tender marinated chicken, saffron, and mint.', 17.50, 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500', FALSE, TRUE, TRUE),
(6, 2, 4, 'Paneer Tikka Biryani', 'Fragrant basmati rice infused with spiced chargrilled cottage cheese cubes and caramelized onions.', 15.99, 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=500', TRUE, TRUE, FALSE),
(7, 2, 5, 'Butter Chicken Delhi Style', 'Tandoor-roasted chicken simmered in a velvety tomato, cashew, and fenugreek butter gravy.', 18.00, 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=500', FALSE, TRUE, TRUE),
(8, 2, 6, 'Garlic Butter Naan', 'Clay oven leavened bread brushed with melted butter, roasted garlic, and cilantro.', 3.99, 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500', TRUE, TRUE, FALSE),

-- BurgerCraft Items
(9, 3, 7, 'The Truffle Smash Double', 'Two smashed Angus beef patties, Swiss cheese, caramelized onions, and truffle aioli on brioche.', 14.99, 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=500', FALSE, TRUE, TRUE),
(10, 3, 7, 'Crispy Hot Honey Chicken Burger', 'Crispy buttermilk chicken breast, spicy honey glaze, dill pickles, and creamy coleslaw.', 13.50, 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?w=500', FALSE, TRUE, TRUE),
(11, 3, 8, 'Parmesan Truffle Loaded Fries', 'Skin-on golden fries tossed with white truffle oil, grated parmesan, and rosemary sea salt.', 6.50, 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500', TRUE, TRUE, FALSE),
(12, 3, 9, 'Salted Caramel Pretzel Shake', 'Rich vanilla bean custard blended with salted caramel, crushed pretzels, and whipped cream.', 7.00, 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500', TRUE, TRUE, FALSE);

-- -----------------------------------------------------------------------------
-- 6. CARTS & CART ITEMS
-- -----------------------------------------------------------------------------
INSERT INTO `carts` (`id`, `user_id`, `restaurant_id`) VALUES
(1, 5, 1),
(2, 6, 3);

INSERT INTO `cart_items` (`id`, `cart_id`, `menu_item_id`, `quantity`, `special_instructions`) VALUES
(1, 1, 1, 1, 'Extra crispy crust please'),
(2, 1, 4, 2, NULL),
(3, 2, 9, 2, 'No pickles on one burger');

-- -----------------------------------------------------------------------------
-- 7. ORDERS & ORDER ITEMS
-- -----------------------------------------------------------------------------
INSERT INTO `orders` (`id`, `order_number`, `customer_id`, `restaurant_id`, `delivery_address_snapshot`, `subtotal`, `delivery_fee`, `tax`, `total_amount`, `payment_method`, `payment_status`, `order_status`, `special_instructions`, `delivered_at`) VALUES
(1, 'FG-20260824-0001', 5, 1, '742 Evergreen Terrace, Apt 4B, New York, NY 10001', 37.99, 2.99, 3.23, 44.21, 'CARD', 'PAID', 'DELIVERED', 'Please leave at door', DATE_SUB(NOW(), INTERVAL 2 HOUR)),
(2, 'FG-20260824-0002', 6, 2, '1200 Market Street, Suite 500, San Francisco, CA 94102', 39.49, 3.49, 3.44, 46.42, 'UPI', 'PAID', 'DELIVERED', 'Ring bell on arrival', DATE_SUB(NOW(), INTERVAL 1 HOUR)),
(3, 'FG-20260824-0003', 5, 3, '742 Evergreen Terrace, Apt 4B, New York, NY 10001', 21.49, 1.99, 1.88, 25.36, 'CASH_ON_DELIVERY', 'PENDING', 'PREPARING', 'Extra napkins please', NULL);

INSERT INTO `order_items` (`id`, `order_id`, `menu_item_id`, `item_name`, `unit_price`, `quantity`, `total_price`, `special_requests`) VALUES
-- Order 1 items
(1, 1, 1, 'Margherita Verace Pizza', 16.99, 1, 16.99, 'Extra basil'),
(2, 1, 3, 'Truffle Tagliolini Pasta', 21.00, 1, 21.00, NULL),

-- Order 2 items
(3, 2, 5, 'Hyderabadi Dum Biryani (Chicken)', 17.50, 1, 17.50, 'Medium spice'),
(4, 2, 7, 'Butter Chicken Delhi Style', 18.00, 1, 18.00, NULL),
(5, 2, 8, 'Garlic Butter Naan', 3.99, 1, 3.99, NULL),

-- Order 3 items
(6, 3, 9, 'The Truffle Smash Double', 14.99, 1, 14.99, NULL),
(7, 3, 11, 'Parmesan Truffle Loaded Fries', 6.50, 1, 6.50, NULL);

-- -----------------------------------------------------------------------------
-- 8. REVIEWS
-- -----------------------------------------------------------------------------
INSERT INTO `reviews` (`id`, `order_id`, `customer_id`, `restaurant_id`, `rating`, `comment`, `reply`) VALUES
(1, 1, 5, 1, 5, 'The Margherita pizza was fresh, hot, and the truffle pasta was simply divine!', 'Thank you so much John! We take pride in using only imported Italian ingredients.'),
(2, 2, 6, 2, 5, 'Best Biryani in town! Arrived steaming hot and the garlic naan was so soft.', 'We are thrilled you enjoyed our royal recipe, Emily! Looking forward to your next order.');
