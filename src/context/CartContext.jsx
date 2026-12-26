import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
<<<<<<< HEAD
<<<<<<< HEAD

const CartContext = createContext(null);
const B2BCartContext = createContext(null);

const CART_STORAGE_KEY = "nilnovaz-cart";
const STORAGE_KEY = "nilnovaz-b2b-cart";

const readCustomerCart = () => {
  try {
    const saved = localStorage.getItem(CART_STORAGE_KEY);
=======
=======
>>>>>>> a5f5d261d5faa06ae00b8a46fc8146d9fe84c32f
import { convertToUsd } from "../utils/currencyFormatter";

const B2BCartContext = createContext(null);
const CartContext = createContext(null);

const STORAGE_KEY = "nilnovaz-b2b-cart";
const STOREFRONT_STORAGE_KEY = "nilnovaz-storefront-cart";

const readStorefrontCart = () => {
  try {
    const saved = localStorage.getItem(STOREFRONT_STORAGE_KEY);
<<<<<<< HEAD
>>>>>>> origin/master
=======
>>>>>>> a5f5d261d5faa06ae00b8a46fc8146d9fe84c32f
    if (!saved) return [];

    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export function CartProvider({ children }) {
<<<<<<< HEAD
<<<<<<< HEAD
  const [items, setItems] = useState(() => readCustomerCart());

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
=======
=======
>>>>>>> a5f5d261d5faa06ae00b8a46fc8146d9fe84c32f
  const [items, setItems] = useState(() => readStorefrontCart());

  useEffect(() => {
    localStorage.setItem(STOREFRONT_STORAGE_KEY, JSON.stringify(items));
<<<<<<< HEAD
>>>>>>> origin/master
=======
>>>>>>> a5f5d261d5faa06ae00b8a46fc8146d9fe84c32f
  }, [items]);

  const addItem = (product, quantity = 1) => {
    if (!product) return;

    const quantityToAdd = Math.max(1, Number(quantity) || 1);
    setItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === product.id);

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantityToAdd }
            : item
        );
      }

      return [...currentItems, { ...product, quantity: quantityToAdd }];
    });
  };

  const updateQuantity = (productId, quantity) => {
    setItems((currentItems) =>
      currentItems.map((item) =>
        item.id === productId
          ? { ...item, quantity: Math.max(1, Number(quantity) || 1) }
          : item
      )
    );
  };

  const removeItem = (productId) => {
    setItems((currentItems) =>
      currentItems.filter((item) => item.id !== productId)
    );
  };

  const clearCart = () => setItems([]);
<<<<<<< HEAD
<<<<<<< HEAD
  const subtotal = items.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  );
  const tax = subtotal * 0.05;
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const value = {
    items,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
=======
=======
>>>>>>> a5f5d261d5faa06ae00b8a46fc8146d9fe84c32f
  const itemCount = useMemo(
    () => items.reduce((count, item) => count + item.quantity, 0),
    [items]
  );
  const subtotal = useMemo(
    () =>
      items.reduce(
        (sum, item) =>
          sum + convertToUsd(Number(item.price), item.currency) * item.quantity,
        0
      ),
    [items]
  );
  const tax = subtotal * 0.05;

  const value = {
    items,
<<<<<<< HEAD
>>>>>>> origin/master
=======
>>>>>>> a5f5d261d5faa06ae00b8a46fc8146d9fe84c32f
    itemCount,
    subtotal,
    tax,
    total: subtotal + tax,
    isEmpty: items.length === 0,
<<<<<<< HEAD
<<<<<<< HEAD
=======
=======
>>>>>>> a5f5d261d5faa06ae00b8a46fc8146d9fe84c32f
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
<<<<<<< HEAD
>>>>>>> origin/master
=======
>>>>>>> a5f5d261d5faa06ae00b8a46fc8146d9fe84c32f
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}

const readCart = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return [];

    const parsed = JSON.parse(saved);

    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export function B2BCartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => readCart());

  /* Save cart whenever it changes */
  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(cartItems)
    );
  }, [cartItems]);

  /* ---------------------------------------------
     ADD ITEM
  --------------------------------------------- */
  const addItem = (product, quantity = null) => {
    if (!product) return;

    const minimumQuantity = Number(product.minOrder) || 1;
    const stock = Number(product.stock) || Infinity;

    const requestedQuantity =
      Number(quantity) || minimumQuantity;

    const quantityToAdd = Math.max(
      requestedQuantity,
      minimumQuantity
    );

    setCartItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        const newQuantity =
          existingItem.quantity + quantityToAdd;

        if (newQuantity > stock) {
          return currentItems;
        }

        return currentItems.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: newQuantity,
              }
            : item
        );
      }

      return [
        ...currentItems,
        {
          ...product,
          quantity: Math.min(quantityToAdd, stock),
        },
      ];
    });
  };

  /* ---------------------------------------------
     UPDATE QUANTITY
  --------------------------------------------- */
  const updateQuantity = (productId, quantity) => {
    setCartItems((currentItems) =>
      currentItems.map((item) => {
        if (item.id !== productId) {
          return item;
        }

        const minimumQuantity =
          Number(item.minOrder) || 1;

        const stock =
          Number(item.stock) || Infinity;

        const newQuantity = Math.max(
          minimumQuantity,
          Math.min(Number(quantity) || minimumQuantity, stock)
        );

        return {
          ...item,
          quantity: newQuantity,
        };
      })
    );
  };

  /* ---------------------------------------------
     REMOVE ITEM
  --------------------------------------------- */
  const removeItem = (productId) => {
    setCartItems((currentItems) =>
      currentItems.filter(
        (item) => item.id !== productId
      )
    );
  };

  /* ---------------------------------------------
     CLEAR CART
  --------------------------------------------- */
  const clearCart = () => {
    setCartItems([]);
  };

  /* ---------------------------------------------
     TOTAL QUANTITY
  --------------------------------------------- */
  const cartCount = useMemo(
    () =>
      cartItems.reduce(
        (total, item) => total + item.quantity,
        0
      ),
    [cartItems]
  );

  /* ---------------------------------------------
     CART TOTAL
  --------------------------------------------- */
  const cartTotal = useMemo(
    () =>
      cartItems.reduce(
        (total, item) =>
          total + Number(item.price) * item.quantity,
        0
      ),
    [cartItems]
  );

  const value = {
    cartItems,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    cartCount,
    cartTotal,
  };

  return (
    <B2BCartContext.Provider value={value}>
      {children}
    </B2BCartContext.Provider>
  );
}

export function useB2BCart() {
  const context = useContext(B2BCartContext);

  if (!context) {
    throw new Error(
      "useB2BCart must be used inside B2BCartProvider"
    );
  }

  return context;
}