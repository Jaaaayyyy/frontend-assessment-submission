// import React from "react";
// import { useContext } from "react";
// import { CartContext } from "../../hooks/CartContext";
// import "./CartPage.css";
// import CartProductCard from "../../components/ProductCard/CartProductCard";
// export default function CartPage() {
//   const { cart, totalCost, itemCount } = useContext(CartContext);

//   return (
//     <div className="cart-page">
//       <header className="cart-header">
//         <h1 className="cart-title">My Cart ({itemCount})</h1>
//       </header>

//       <div className="cart-layout">
//         <div className="cart-left">
//           {cart.length === 0 ? (
//             <p className="cart-empty">Your cart is empty.</p>
//           ) : (
//             <div className="cart-list">
//               {cart.map((item) => (
//                 <CartProductCard key={item.id} item={item} />
//               ))}
//             </div>
//           )}
//         </div>

//         <div className="cart-right">
//           <div className="checkout-card">
//             <div className="checkout-row">
//               <p>Subtotal: ${totalCost.toFixed(2)}</p>
//             </div>

//             <button className="checkout-btn">CHECKOUT</button>

//             <p className="checkout-note">
//               Checkout button is for display-only.
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useContext } from "react";
import { CartContext } from "../../hooks/CartContext";
import "./CartPage.css";
import CartProductCard from "../../components/ProductCard/CartProductCard";

export default function CartPage() {
  const { cart, totalCost, itemCount } = useContext(CartContext);

  return (
    <div className="cart-page" data-testid="cart-page">
      <header className="cart-header" data-testid="cart-header">
        <h1 className="cart-title" data-testid="cart-header-title">
          My Cart (<span data-testid="cart-item-count">{itemCount}</span>)
        </h1>
      </header>

      <div className="cart-layout" data-testid="cart-layout">
        <div className="cart-left" data-testid="cart-left">
          {cart.length === 0 ? (
            <p className="cart-empty" data-testid="cart-empty">
              Your cart is empty.
            </p>
          ) : (
            <div className="cart-list" data-testid="cart-list">
              {cart.map((item) => (
                <CartProductCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>

        <div className="cart-right" data-testid="cart-right">
          <div className="checkout-card" data-testid="checkout-card">
            <div className="checkout-row">
              <p data-testid="cart-subtotal">
                Subtotal: ${totalCost.toFixed(2)}
              </p>
            </div>

            <button className="checkout-btn" data-testid="checkout-btn">
              CHECKOUT
            </button>

            <p className="checkout-note" data-testid="checkout-note">
              Checkout button is for display-only.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
