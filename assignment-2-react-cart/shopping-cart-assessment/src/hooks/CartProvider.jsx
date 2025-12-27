import { useEffect, useMemo, useReducer } from "react";
import cartReducer from "./cartReducer";
import { CartContext } from "./CartContext";
const LOCAL_STORAGE_KEY = "guestcart";

function initCart() {
  const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
}

export default function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, [], initCart);

  useEffect(() => {
    console.log(
      "🔢 Total qty:",
      cart.reduce((sum, item) => sum + item.qty, 0),
    );
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  const totalCost = useMemo(
    () => cart.reduce((acc, product) => acc + product.price * product.qty, 0),
    [cart],
  );

  const itemCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart],
  );

  // Optimization to prevent unneccessary re-rendering of context consumers
  const value = useMemo(
    () => ({ cart, dispatch, itemCount, totalCost }),
    [cart, itemCount, totalCost],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
