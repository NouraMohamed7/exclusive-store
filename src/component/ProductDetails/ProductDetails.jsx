import React, { useContext, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ProductsContext } from "../../context/ProductsContext";
import Product from "../../common/product/Product";
import { CartContext } from "../../context/CartContext";
import { FaRegHeart, FaShippingFast, FaShieldAlt } from "react-icons/fa";
import "./ProductDetails.css";

const ProductDetails = () => {
  const { addToCart } = useContext(CartContext);
  const { id } = useParams();
  const { products, loading } = useContext(ProductsContext);

  const [mainImg, setMainImg] = useState("");
  const [count, setCount] = useState(1);
  const [added, setAdded] = useState(false);

  const product = products.find((p) => p._id === id);

  if (loading) return <p className="p-5">Loading product...</p>;

  if (!product) {
    return (
      <div className="product-details-page py-5 my-5 text-center">
        <h2>Product not found</h2>
        <p>This product is not in the catalogue.</p>
        <Link to="/products" className="btn btn-dark mt-2">
          Back to products
        </Link>
      </div>
    );
  }

  const images = product.images?.length ? product.images : [];
  const previewImages = images.length > 1 ? images.slice(0, 4) : images;
  const shownImg = mainImg || images[0] || "";

  const related = products
    .filter((p) => p.category === product.category && p._id !== product._id)
    .slice(0, 4);

  const handleAdd = () => {
    addToCart(product._id, count);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="product-details-page py-5 my-5">
      <div className="product-section">
        <div className="gallery">
          {previewImages.map((img, i) => (
            <img
              key={i}
              src={img}
              alt={`${product.name} view ${i + 1}`}
              className={`thumb ${shownImg === img ? "active" : ""}`}
              onClick={() => setMainImg(img)}
            />
          ))}
        </div>

        <div className="main-image">
          <img src={shownImg} alt={product.name} />
        </div>

        <div className="details">
          <h2 className="title">{product.name}</h2>
          <h3 className="price">${product.price}</h3>
          <p className="desc">{product.description}</p>
          <p className="stock-line">
            {product.stock} in stock &middot; rated {product.rate} / 5
          </p>

          <div className="quantity">
            <button onClick={() => setCount(count > 1 ? count - 1 : 1)}>
              -
            </button>
            <span>{count}</span>
            <button
              onClick={() => setCount(count < product.stock ? count + 1 : count)}
            >
              +
            </button>
          </div>

          <div className="actions">
            <button className="cart" onClick={handleAdd}>
              {added ? "Added to cart!" : "Add to Cart"}
            </button>
            <button className="fav" aria-label="Add to wishlist">
              <FaRegHeart />
            </button>
          </div>

          <div className="extra">
            <div className="service">
              <FaShippingFast className="icon" />
              <div>
                <h4>Fast Delivery</h4>
                <p>
                  Sample copy: this demo does not ship anything, so treat the
                  delivery wording on this page as template text.
                </p>
              </div>
            </div>

            <div className="service">
              <FaShieldAlt className="icon" />
              <div>
                <h4>Quality Guarantee</h4>
                <p>
                  Sample copy for the demo. There is no shop, no stock and no
                  returns behind this page.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="container related-products mt-5">
          <h3 className="mb-4">Related products</h3>
          <div className="container-all-products">
            {related.map((item) => (
              <div className="product-wrapper" key={item._id}>
                <Product ele={item} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
