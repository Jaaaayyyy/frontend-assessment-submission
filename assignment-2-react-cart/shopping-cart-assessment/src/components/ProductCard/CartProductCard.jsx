import { useContext } from "react";
import { CartContext } from "../../hooks/CartContext";
import "./CartProductCard.css";

export default function CartProductCard({ item }) {
  const { dispatch } = useContext(CartContext);

  return (
    <div
      className="product-card-wrapper"
      data-testid="cart-card"
      data-card-id={`cart-card-${item.id}`}
    >
      <div className="product-img-wrap">
        <img
          className="bag-img"
          src={item.image}
          alt={item.title}
          data-testid={`cart-item-image-${item.id}`}
        />
      </div>

      <div className="product-card-right-half">
        <div className="product-card-upper-right">
          <div className="product-card-title-block">
            <h3
              className="product-card-title"
              data-testid={`cart-item-title-${item.id}`}
            >
              {item.title}
            </h3>

            <div
              className="product-unit-price"
              data-testid={`cart-item-unit-price-${item.id}`}
            >
              ${item.price.toFixed(2)}
            </div>
          </div>

          <button
            className="btn-remove-cart-item"
            onClick={() => dispatch({ type: "REMOVE", payload: item.id })}
            aria-label={`Remove ${item.title}`}
            data-testid={`cart-item-remove-${item.id}`}
          >
            ✕
          </button>
        </div>

        <div className="cart-item-qty-modifiers">
          <div
            className="cart-item-qty-pill"
            data-testid={`cart-item-qty-pill-${item.id}`}
          >
            <button
              className="qty-modifier-btn"
              onClick={() => dispatch({ type: "DECREMENT", payload: item.id })}
              data-testid={`cart-item-decrement-${item.id}`}
              aria-label={`Decrement ${item.title}`}
            >
              –
            </button>

            <p className="qty-num" data-testid={`cart-item-qty-${item.id}`}>
              {item.qty}
            </p>

            <button
              className="qty-modifier-btn"
              onClick={() => dispatch({ type: "INCREMENT", payload: item.id })}
              data-testid={`cart-item-increment-${item.id}`}
              aria-label={`Increment ${item.title}`}
            >
              +
            </button>
          </div>

          <div
            className="cart-item-calc-price"
            data-testid={`cart-item-line-total-${item.id}`}
          >
            ${(item.price * item.qty).toFixed(2)}
          </div>
        </div>
      </div>
    </div>
  );
}
