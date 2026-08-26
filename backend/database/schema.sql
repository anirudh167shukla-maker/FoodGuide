-- =============================================================================
-- FoodGuide Food Delivery Platform - MySQL Database Schema
-- Database: foodguide_db
-- Character Set: utf8mb4, Collation: utf8mb4_unicode_ci
-- =============================================================================

CREATE DATABASE IF NOT EXISTS `foodguide_db` 
    DEFAULT CHARACTER SET utf8mb4 
    DEFAULT COLLATE utf8mb4_unicode_ci;

USE `foodguide_db`;

-- Temporarily disable foreign key checks for clean teardown/setup
SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS `reviews`;
DROP TABLE IF EXISTS `order_items`;
DROP TABLE IF EXISTS `orders`;
DROP TABLE IF EXISTS `cart_items`;
DROP TABLE IF EXISTS `carts`;
DROP TABLE IF EXISTS `menu_items`;
DROP TABLE IF EXISTS `categories`;
DROP TABLE IF EXISTS `restaurants`;
DROP TABLE IF EXISTS `addresses`;
DROP TABLE IF EXISTS `users`;

SET FOREIGN_KEY_CHECKS = 1;

-- =============================================================================
-- 1. USERS TABLE
-- Manages platform authentication, accounts, and role-based permissions
-- Roles: CUSTOMER, RESTAURANT_OWNER, ADMIN
-- =============================================================================
CREATE TABLE `users` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `name` VARCHAR(100) NOT NULL,
    `email` VARCHAR(150) NOT NULL UNIQUE,
    `password_hash` VARCHAR(255) NOT NULL,
    `phone` VARCHAR(20) NULL,
    `role` ENUM('CUSTOMER', 'RESTAURANT_OWNER', 'ADMIN') NOT NULL DEFAULT 'CUSTOMER',
    `avatar_url` VARCHAR(500) NULL,
    `is_active` BOOLEAN NOT NULL DEFAULT TRUE,
    `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Indexes
    INDEX `idx_users_email` (`email`),
    INDEX `idx_users_role` (`role`),
    INDEX `idx_users_is_active` (`is_active`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================================================
-- 2. ADDRESSES TABLE
-- Stores multiple customer delivery locations (Home, Work, Other)
-- =============================================================================
CREATE TABLE `addresses` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `user_id` INT UNSIGNED NOT NULL,
    `label` VARCHAR(50) NOT NULL DEFAULT 'Home', -- e.g., 'Home', 'Office', 'Other'
    `street_address` VARCHAR(255) NOT NULL,
    `city` VARCHAR(100) NOT NULL,
    `state` VARCHAR(100) NULL,
    `postal_code` VARCHAR(20) NULL,
    `latitude` DECIMAL(10, 8) NULL,
    `longitude` DECIMAL(11, 8) NULL,
    `delivery_notes` VARCHAR(255) NULL,
    `is_default` BOOLEAN NOT NULL DEFAULT FALSE,
    `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Foreign Keys
    CONSTRAINT `fk_addresses_user_id` 
        FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) 
        ON DELETE CASCADE ON UPDATE CASCADE,
        
    -- Indexes
    INDEX `idx_addresses_user_id` (`user_id`),
    INDEX `idx_addresses_city` (`city`),
    INDEX `idx_addresses_is_default` (`is_default`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================================================
-- 3. RESTAURANTS TABLE
-- Managed by restaurant owners, verified and moderated by admins
-- =============================================================================
CREATE TABLE `restaurants` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `owner_id` INT UNSIGNED NOT NULL,
    `name` VARCHAR(150) NOT NULL,
    `description` TEXT NULL,
    `cuisine_type` VARCHAR(200) NOT NULL, -- Comma-separated tags e.g. "Italian, Pizza, Fast Food"
    `phone` VARCHAR(20) NULL,
    `email` VARCHAR(150) NULL,
    `image_url` VARCHAR(500) NULL,        -- Main card thumbnail/logo
    `banner_url` VARCHAR(500) NULL,       -- Header background banner
    `address` VARCHAR(255) NOT NULL,
    `city` VARCHAR(100) NOT NULL,
    `latitude` DECIMAL(10, 8) NULL,
    `longitude` DECIMAL(11, 8) NULL,
    `delivery_radius_km` DECIMAL(4, 2) NOT NULL DEFAULT 10.00,
    `delivery_fee` DECIMAL(8, 2) NOT NULL DEFAULT 2.99,
    `min_order_amount` DECIMAL(8, 2) NOT NULL DEFAULT 10.00,
    `estimated_delivery_mins` INT UNSIGNED NOT NULL DEFAULT 30,
    `avg_rating` DECIMAL(3, 2) NOT NULL DEFAULT 0.00,
    `total_reviews` INT UNSIGNED NOT NULL DEFAULT 0,
    `is_open` BOOLEAN NOT NULL DEFAULT TRUE,
    `status` ENUM('PENDING', 'APPROVED', 'SUSPENDED', 'REJECTED') NOT NULL DEFAULT 'APPROVED',
    `opening_time` TIME NOT NULL DEFAULT '09:00:00',
    `closing_time` TIME NOT NULL DEFAULT '22:00:00',
    `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Foreign Keys
    CONSTRAINT `fk_restaurants_owner_id` 
        FOREIGN KEY (`owner_id`) REFERENCES `users` (`id`) 
        ON DELETE CASCADE ON UPDATE CASCADE,
        
    -- Indexes
    INDEX `idx_restaurants_owner_id` (`owner_id`),
    INDEX `idx_restaurants_city` (`city`),
    INDEX `idx_restaurants_status` (`status`),
    INDEX `idx_restaurants_is_open` (`is_open`),
    INDEX `idx_restaurants_avg_rating` (`avg_rating`),
    INDEX `idx_restaurants_cuisine_type` (`cuisine_type`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================================================
-- 4. CATEGORIES TABLE
-- Restaurant-specific menu organization (e.g. Starters, Main Course, Drinks)
-- =============================================================================
CREATE TABLE `categories` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `restaurant_id` INT UNSIGNED NOT NULL,
    `name` VARCHAR(100) NOT NULL,
    `display_order` INT NOT NULL DEFAULT 0,
    `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Foreign Keys
    CONSTRAINT `fk_categories_restaurant_id` 
        FOREIGN KEY (`restaurant_id`) REFERENCES `restaurants` (`id`) 
        ON DELETE CASCADE ON UPDATE CASCADE,
        
    -- Indexes
    INDEX `idx_categories_restaurant_id` (`restaurant_id`),
    INDEX `idx_categories_display_order` (`display_order`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================================================
-- 5. MENU_ITEMS TABLE
-- Individual food dishes offered by a restaurant
-- =============================================================================
CREATE TABLE `menu_items` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `restaurant_id` INT UNSIGNED NOT NULL,
    `category_id` INT UNSIGNED NULL,
    `name` VARCHAR(150) NOT NULL,
    `description` TEXT NULL,
    `price` DECIMAL(8, 2) NOT NULL,
    `image_url` VARCHAR(500) NULL,
    `is_veg` BOOLEAN NOT NULL DEFAULT FALSE,
    `is_available` BOOLEAN NOT NULL DEFAULT TRUE,
    `is_featured` BOOLEAN NOT NULL DEFAULT FALSE,
    `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Foreign Keys
    CONSTRAINT `fk_menu_items_restaurant_id` 
        FOREIGN KEY (`restaurant_id`) REFERENCES `restaurants` (`id`) 
        ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT `fk_menu_items_category_id` 
        FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) 
        ON DELETE SET NULL ON UPDATE CASCADE,
        
    -- Indexes
    INDEX `idx_menu_items_restaurant_id` (`restaurant_id`),
    INDEX `idx_menu_items_category_id` (`category_id`),
    INDEX `idx_menu_items_is_available` (`is_available`),
    INDEX `idx_menu_items_is_veg` (`is_veg`),
    INDEX `idx_menu_items_is_featured` (`is_featured`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================================================
-- 6. CARTS TABLE
-- Active user shopping carts (enforcing single-restaurant order model)
-- =============================================================================
CREATE TABLE `carts` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `user_id` INT UNSIGNED NOT NULL UNIQUE,
    `restaurant_id` INT UNSIGNED NULL,
    `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Foreign Keys
    CONSTRAINT `fk_carts_user_id` 
        FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) 
        ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT `fk_carts_restaurant_id` 
        FOREIGN KEY (`restaurant_id`) REFERENCES `restaurants` (`id`) 
        ON DELETE SET NULL ON UPDATE CASCADE,
        
    -- Indexes
    INDEX `idx_carts_user_id` (`user_id`),
    INDEX `idx_carts_restaurant_id` (`restaurant_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================================================
-- 7. CART_ITEMS TABLE
-- Line items held inside a customer's active cart
-- =============================================================================
CREATE TABLE `cart_items` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `cart_id` INT UNSIGNED NOT NULL,
    `menu_item_id` INT UNSIGNED NOT NULL,
    `quantity` INT UNSIGNED NOT NULL DEFAULT 1,
    `special_instructions` VARCHAR(255) NULL,
    `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Unique constraint: A dish appears once per cart, quantity is incremented
    UNIQUE KEY `uk_cart_menu_item` (`cart_id`, `menu_item_id`),
    
    -- Foreign Keys
    CONSTRAINT `fk_cart_items_cart_id` 
        FOREIGN KEY (`cart_id`) REFERENCES `carts` (`id`) 
        ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT `fk_cart_items_menu_item_id` 
        FOREIGN KEY (`menu_item_id`) REFERENCES `menu_items` (`id`) 
        ON DELETE CASCADE ON UPDATE CASCADE,
        
    -- Indexes
    INDEX `idx_cart_items_cart_id` (`cart_id`),
    INDEX `idx_cart_items_menu_item_id` (`menu_item_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================================================
-- 8. ORDERS TABLE
-- Completed and active customer orders with lifecycle status
-- Order Status Lifecycle: PLACED -> CONFIRMED -> PREPARING -> OUT_FOR_DELIVERY -> DELIVERED (or CANCELLED)
-- =============================================================================
CREATE TABLE `orders` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `order_number` VARCHAR(50) NOT NULL UNIQUE,
    `customer_id` INT UNSIGNED NOT NULL,
    `restaurant_id` INT UNSIGNED NOT NULL,
    `delivery_address_snapshot` TEXT NOT NULL,
    `subtotal` DECIMAL(10, 2) NOT NULL,
    `delivery_fee` DECIMAL(8, 2) NOT NULL DEFAULT 0.00,
    `tax` DECIMAL(8, 2) NOT NULL DEFAULT 0.00,
    `total_amount` DECIMAL(10, 2) NOT NULL,
    `payment_method` ENUM('CASH_ON_DELIVERY', 'CARD', 'UPI', 'ONLINE_DEMO') NOT NULL DEFAULT 'CASH_ON_DELIVERY',
    `payment_status` ENUM('PENDING', 'PAID', 'FAILED') NOT NULL DEFAULT 'PENDING',
    `order_status` ENUM('PLACED', 'CONFIRMED', 'PREPARING', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED') NOT NULL DEFAULT 'PLACED',
    `special_instructions` TEXT NULL,
    `cancellation_reason` VARCHAR(255) NULL,
    `estimated_delivery_time` TIMESTAMP NULL,
    `delivered_at` TIMESTAMP NULL,
    `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Foreign Keys
    CONSTRAINT `fk_orders_customer_id` 
        FOREIGN KEY (`customer_id`) REFERENCES `users` (`id`) 
        ON UPDATE CASCADE,
    CONSTRAINT `fk_orders_restaurant_id` 
        FOREIGN KEY (`restaurant_id`) REFERENCES `restaurants` (`id`) 
        ON UPDATE CASCADE,
        
    -- Indexes
    INDEX `idx_orders_customer_id` (`customer_id`),
    INDEX `idx_orders_restaurant_id` (`restaurant_id`),
    INDEX `idx_orders_order_number` (`order_number`),
    INDEX `idx_orders_order_status` (`order_status`),
    INDEX `idx_orders_payment_status` (`payment_status`),
    INDEX `idx_orders_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================================================
-- 9. ORDER_ITEMS TABLE
-- Frozen snapshot of purchased items in an order (retains history if dish is modified/deleted)
-- =============================================================================
CREATE TABLE `order_items` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `order_id` INT UNSIGNED NOT NULL,
    `menu_item_id` INT UNSIGNED NULL,
    `item_name` VARCHAR(150) NOT NULL,
    `unit_price` DECIMAL(8, 2) NOT NULL,
    `quantity` INT UNSIGNED NOT NULL DEFAULT 1,
    `total_price` DECIMAL(10, 2) NOT NULL,
    `special_requests` VARCHAR(255) NULL,
    `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    
    -- Foreign Keys
    CONSTRAINT `fk_order_items_order_id` 
        FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) 
        ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT `fk_order_items_menu_item_id` 
        FOREIGN KEY (`menu_item_id`) REFERENCES `menu_items` (`id`) 
        ON DELETE SET NULL ON UPDATE CASCADE,
        
    -- Indexes
    INDEX `idx_order_items_order_id` (`order_id`),
    INDEX `idx_order_items_menu_item_id` (`menu_item_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================================================
-- 10. REVIEWS TABLE
-- Ratings (1 to 5 stars) & reviews submitted by customers for delivered orders
-- =============================================================================
CREATE TABLE `reviews` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `order_id` INT UNSIGNED NOT NULL UNIQUE, -- Enforces maximum 1 review per order
    `customer_id` INT UNSIGNED NOT NULL,
    `restaurant_id` INT UNSIGNED NOT NULL,
    `rating` TINYINT UNSIGNED NOT NULL,
    `comment` TEXT NULL,
    `reply` TEXT NULL,                      -- Restaurant owner's response
    `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Check Constraint: Rating must be between 1 and 5
    CONSTRAINT `chk_reviews_rating` CHECK (`rating` >= 1 AND `rating` <= 5),
    
    -- Foreign Keys
    CONSTRAINT `fk_reviews_order_id` 
        FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) 
        ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT `fk_reviews_customer_id` 
        FOREIGN KEY (`customer_id`) REFERENCES `users` (`id`) 
        ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT `fk_reviews_restaurant_id` 
        FOREIGN KEY (`restaurant_id`) REFERENCES `restaurants` (`id`) 
        ON DELETE CASCADE ON UPDATE CASCADE,
        
    -- Indexes
    INDEX `idx_reviews_restaurant_id` (`restaurant_id`),
    INDEX `idx_reviews_customer_id` (`customer_id`),
    INDEX `idx_reviews_order_id` (`order_id`),
    INDEX `idx_reviews_rating` (`rating`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================================================
-- TRIGGERS: AUTOMATIC RESTAURANT RATING RECALCULATION
-- Keeps restaurant `avg_rating` and `total_reviews` in sync when reviews are created, updated, or deleted
-- =============================================================================

DELIMITER $$

DROP TRIGGER IF EXISTS `trg_after_review_insert`$$
CREATE TRIGGER `trg_after_review_insert`
AFTER INSERT ON `reviews`
FOR EACH ROW
BEGIN
    UPDATE `restaurants`
    SET 
        `avg_rating` = (SELECT IFNULL(ROUND(AVG(`rating`), 2), 0.00) FROM `reviews` WHERE `restaurant_id` = NEW.`restaurant_id`),
        `total_reviews` = (SELECT COUNT(*) FROM `reviews` WHERE `restaurant_id` = NEW.`restaurant_id`)
    WHERE `id` = NEW.`restaurant_id`;
END$$

DROP TRIGGER IF EXISTS `trg_after_review_update`$$
CREATE TRIGGER `trg_after_review_update`
AFTER UPDATE ON `reviews`
FOR EACH ROW
BEGIN
    UPDATE `restaurants`
    SET 
        `avg_rating` = (SELECT IFNULL(ROUND(AVG(`rating`), 2), 0.00) FROM `reviews` WHERE `restaurant_id` = NEW.`restaurant_id`),
        `total_reviews` = (SELECT COUNT(*) FROM `reviews` WHERE `restaurant_id` = NEW.`restaurant_id`)
    WHERE `id` = NEW.`restaurant_id`;
END$$

DROP TRIGGER IF EXISTS `trg_after_review_delete`$$
CREATE TRIGGER `trg_after_review_delete`
AFTER DELETE ON `reviews`
FOR EACH ROW
BEGIN
    UPDATE `restaurants`
    SET 
        `avg_rating` = (SELECT IFNULL(ROUND(AVG(`rating`), 2), 0.00) FROM `reviews` WHERE `restaurant_id` = OLD.`restaurant_id`),
        `total_reviews` = (SELECT COUNT(*) FROM `reviews` WHERE `restaurant_id` = OLD.`restaurant_id`)
    WHERE `id` = OLD.`restaurant_id`;
END$$

DELIMITER ;
