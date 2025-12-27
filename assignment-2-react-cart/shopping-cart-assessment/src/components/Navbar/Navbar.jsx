import { Link } from "react-router-dom";
import { FaShoppingCart, FaHome } from "react-icons/fa";
import { useContext } from "react";
import { CartContext } from "../../hooks/CartContext";
import "./Navbar.css";
export default function Navbar() {
  const { itemCount } = useContext(CartContext);

  return (
    <div className="navbar">
      <Link to="/" className="nav-icon">
        <FaHome />
      </Link>

      <Link to="/cart" className="nav-icon cart-link">
        <span className="cart-icon-wrap">
          <FaShoppingCart />
          {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
        </span>
      </Link>
    </div>
  );
}
