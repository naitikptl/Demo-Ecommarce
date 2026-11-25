import { useState } from "react";
import { useProducts } from "../../contextAPI/contextAPI";
import { Heart } from "lucide-react";
function WishList() {
  const { products } = useProducts();
  return (
    <div className="account-container">
      <div className="title">
        <h1>Wish List</h1>
      </div>
      <div className="wishlist-product">
        <div className="cards-template">
          {products.slice(0, 7).map((product, index) => (
            <div className="cards" key={index || product}>
              <div className="product image">
                <img src={product.image} alt="product img " />
                <Heart />
              </div>
              <span>{product.name}</span>
              <div className="price-tag">
                <div className="discount-price">
                  <h2>₹{product.originalPrice}</h2>
                </div>
                <div className="original-price">
                  <h3>₹{product.discountedPrice}</h3>
                </div>
                <div className="discount">
                  <h3>%{product.discountPercentage} off</h3>
                </div>
              </div>
              <button>Add to cart</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default WishList;
