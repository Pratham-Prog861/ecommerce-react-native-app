import * as React from "react";
import { JSX } from "react";

import {
  Product,
  CartItem,
  Order,
} from "../types/products";

import {
  generateProducts,
  generateOrders,
} from "../utils/generate-dummy-data";

// ================= CONTEXT TYPE =================
interface StoreContextType {
  products: Product[];
  cart: CartItem[];
  orders: Order[];

  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  decrementFromCart: (productId: string) => void;
  clearCart: () => void;
}

// ================= CONTEXT =================
export const StoreContext = React.createContext<StoreContextType>({
  products: [],
  cart: [],
  orders: [],
  addToCart: () => {},
  removeFromCart: () => {},
  decrementFromCart: () => {},
  clearCart: () => {},
});

// ================= PROVIDER =================
export const StoreProvider = ({
  children,
}: React.PropsWithChildren): JSX.Element => {
  const [products, setProducts] = React.useState<Product[]>([]);
  const [cart, setCart] = React.useState<CartItem[]>([]);
  const [orders, setOrders] = React.useState<Order[]>([]);

  // Load dummy data
  React.useEffect(() => {
    setProducts(generateProducts());
    setOrders(generateOrders());
  }, []);

  // ================= CART FUNCTIONS =================

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);

      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const decrementFromCart = (productId: string) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === productId);
      if (!existing) return prev;
      
      if (existing.quantity <= 1) {
        return prev.filter((item) => item.product.id !== productId);
      }
      
      return prev.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: item.quantity - 1 }
          : item
      );
    });
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        cart,
        orders,
        addToCart,
        removeFromCart,
        decrementFromCart,
        clearCart,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};