import "./productcard.css";
import { useNavigate } from "react-router-dom";

export default function ProductCard({ product }) {
  const { id, image, title, category, price, rating } = product;
  const navigate = useNavigate();
  const handleClick = () => {
    navigate(`/product/${id}`);
  };
  return (
    <div className="product" onClick={handleClick}>
      <img className="product-img" src={image} alt={title} />

      <div className="product-info">
        <h3 className="product-title">{title}</h3>

        <div className="product-meta">
          <div className="pill">{category}</div>
          <div className="pill">⭐ {rating?.rate ?? 0}</div>
        </div>

        <div className="product-price">${price}</div>
        <div className="product-reviews">{rating?.count ?? 0} reviews</div>
      </div>
    </div>
  );
}
