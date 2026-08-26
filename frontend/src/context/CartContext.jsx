import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('foodguide_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [restaurant, setRestaurant] = useState(() => {
    try {
      const saved = localStorage.getItem('foodguide_cart_restaurant');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [conflictModalOpen, setConflictModalOpen] = useState(false);
  const [pendingItem, setPendingItem] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('foodguide_cart', JSON.stringify(cartItems));
    if (cartItems.length === 0) {
      setRestaurant(null);
      localStorage.removeItem('foodguide_cart_restaurant');
    } else if (restaurant) {
      localStorage.setItem('foodguide_cart_restaurant', JSON.stringify(restaurant));
    }
  }, [cartItems, restaurant]);

  /**
   * Add item to cart
   * Checks if adding from a different restaurant
   */
  const addToCart = (item, targetRestaurant, quantity = 1, specialInstructions = '') => {
    // If cart has items from a different restaurant, show conflict modal
    if (restaurant && targetRestaurant && restaurant.id !== targetRestaurant.id && cartItems.length > 0) {
      setPendingItem({ item, restaurant: targetRestaurant, quantity, specialInstructions });
      setConflictModalOpen(true);
      return false;
    }

    // Set active restaurant if empty
    if (!restaurant && targetRestaurant) {
      setRestaurant(targetRestaurant);
    }

    setCartItems((prevItems) => {
      const existingIndex = prevItems.findIndex((i) => i.id === item.id);
      if (existingIndex > -1) {
        const updated = [...prevItems];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
          specialInstructions: specialInstructions || updated[existingIndex].specialInstructions,
        };
        return updated;
      } else {
        return [
          ...prevItems,
          {
            ...item,
            quantity,
            specialInstructions,
          },
        ];
      }
    });

    return true;
  };

  const updateQuantity = (itemId, delta) => {
    setCartItems((prev) => {
      return prev
        .map((item) => {
          if (item.id === itemId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean);
    });
  };

  const removeFromCart = (itemId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  const clearCart = () => {
    setCartItems([]);
    setRestaurant(null);
    localStorage.removeItem('foodguide_cart');
    localStorage.removeItem('foodguide_cart_restaurant');
  };

  const resolveConflict = (replace) => {
    if (replace && pendingItem) {
      setRestaurant(pendingItem.restaurant);
      setCartItems([
        {
          ...pendingItem.item,
          quantity: pendingItem.quantity,
          specialInstructions: pendingItem.specialInstructions,
        },
      ]);
    }
    setPendingItem(null);
    setConflictModalOpen(false);
  };

  // Calculations
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);
  const deliveryFee = restaurant ? Number(restaurant.delivery_fee || 2.99) : 0;
  const tax = Number((subtotal * 0.05).toFixed(2)); // 5% tax
  const totalAmount = Number((subtotal + (subtotal > 0 ? deliveryFee : 0) + tax).toFixed(2));

  return (
    <CartContext.Provider
      value={{
        cartItems,
        restaurant,
        itemCount,
        subtotal,
        deliveryFee,
        tax,
        totalAmount,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        conflictModalOpen,
        resolveConflict,
        pendingItem,
        isDrawerOpen,
        setIsDrawerOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};
