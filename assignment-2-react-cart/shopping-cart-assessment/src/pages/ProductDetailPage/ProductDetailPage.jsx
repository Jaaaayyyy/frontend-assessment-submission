import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { CartContext } from "../../hooks/CartContext";
import StarRating from "../../components/RatingStars/RatingStars";
import "./ProductDetailPage.css";

const ProductDetailPage = () => {
  const { id } = useParams();
  const { dispatch } = useContext(CartContext);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errMsg, setErrMsg] = useState("");

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Fetch failed");
        return res.json();
      })
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch(() => {
        setErrMsg("Something went wrong. Please try again later.");
        setLoading(false);
      });
  }, [id]);

  const handleAddToCart = () => {
    // NOT DONE YET. CART STUFF.
    console.log("Add to cart:", product);
    dispatch({
      type: "ADD_ITEM",
      payload: {
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
      },
    });
  };

  if (loading)
    return (
      <div className="state-container">
        <h2 className="state-title">Loading...</h2>
      </div>
    );
  if (errMsg)
    return (
      <div className="state-container">
        <h2 className="state-title error">{errMsg}</h2>
      </div>
    );
  if (!product) return null;

  return (
    <div className="detail-page">
      <div className="detail-shell">
        {/* Left: big image */}
        <div className="detail-left">
          <div className="detail-image-wrap">
            <img
              className="detail-img"
              src={product.image}
              alt={product.title}
            />
          </div>
        </div>

        <div className="detail-right">
          <p className="detail-title">{product.title}</p>

          {/* Description directly under title */}
          <p className="detail-desc">{product.description}</p>

          {/* Rating */}
          <div className="detail-rating-row">
            <StarRating value={product?.rating?.rate ?? 0} />
            <p className="detail-rating-text">
              {product?.rating?.rate ?? 0} ({product?.rating?.count ?? 0})
            </p>
          </div>

          {/* Price */}
          <p className="detail-price">${product.price}</p>

          {/* CTA */}
          <button className="add-btn" onClick={handleAddToCart}>
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
