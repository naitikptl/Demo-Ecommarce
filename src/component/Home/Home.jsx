import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MoveRight } from "lucide-react";
import "../Home/home.css";

import { useProducts } from "../contextAPI/contextAPI";

function Home() {
  const { products, categories } = useProducts();
  const navigate = useNavigate();

  return (
    <>
      <div className="main-container">
        <div className="banner-box">
          <div className="ad-box">this is small add box</div>
          <div className="ad-box"> this is small add box </div>
          <div className="detail-box">
            <div className="mini-box">
              <img src="/delivery-icon.svg" alt="icon" className="img-icon" />{" "}
              <div className="txt-area">
                <h2>Free Shipping</h2>
                <h4>On All Products</h4>
              </div>
            </div>
            <div className="mini-box">
              <img src="/history-icon.svg" alt="icon" className="img-icon" />
              <div className="txt-area">
                <h2>Easy Return</h2>
                <h4>7 Days Return</h4>
              </div>
            </div>
            <div className="mini-box">
              <img src="/payment-icon.svg" alt="icon" className="img-icon" />
              <div className="txt-area">
                <h2>Secure Payment</h2>
                <h4>100% Security </h4>
              </div>
            </div>
            <div className="mini-box">
              <img src="/support-icon.svg" alt="icon" className="img-icon" />
              <div className="txt-area">
                <h2>24/7 Support</h2>
                <h4>anytime, anywhere</h4>
              </div>
            </div>
          </div>
        </div>
        <div className="category-box">
          <div className="heading">
            <h1>Shope by cetegory</h1>
            <button className="btn">
              View All <MoveRight size={25} />
            </button>
          </div>
          <div className="cetegory-area">
            {categories.slice(0, 8).map((category) => (
              <div className="card">
                <img src={category.image} />
                <button>{category.name}</button>
              </div>
            ))}
          </div>
        </div>

        <div className="deal-section">
          <div className="deal-heading">
            <div>
              <h1>Best Deal</h1>
              <h4>Limited time offers</h4>
            </div>
            <button className="btn">
              View All <MoveRight size={25} />
            </button>
          </div>
          <div className="card-container">
            {/* <div className="deal-card">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSg1AseEj10X2T9adUF8o4eCb59AHru0HAAW_lGOE_2iw&s=10"
                alt="image"
                className="card-img"
              />

              <h3>Nike Running shoes</h3>
              <div className="price-tag">
                <div className="discount-price">
                  <h2> ₹4000 </h2>
                </div>
                <div className="original-price">
                  <h3>₹8000</h3>
                </div>
                <div className="discount">
                  <h3>50% off</h3>
                </div>
              </div>
              <button className="buy-btn">Add to cart</button>
            </div> */}
            {products.slice(0, 4).map((item) => (
              <div className="deal-card" key={item.id}>
                <img src={item.image} alt="image" className="card-img" />
                <h3>{item.name}</h3>
                <div className="price-tag">
                  <div className="discount-price">
                    <h2> ₹{item.discountedPrice} </h2>
                  </div>
                  <div className="original-price">
                    <h3>₹{item.originalPrice}</h3>
                  </div>
                  <div className="discount">
                    <h3>{item.discountedPercentage}% off</h3>
                  </div>
                </div>
                <button className="buy-btn">Add to cart</button>
              </div>
            ))}
            {/* <div className="deal-card">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtmidGlNM2BWnTrRzws8DTmrcZevbJThuma_UWgsy6VQ&s=10"
                alt="image"
                className="card-img"
              />

              <h3>Samsung Tv neo QLED</h3>
              <div className="price-tag">
                <div className="discount-price">
                  <h2> ₹4000 </h2>
                </div>
                <div className="original-price">
                  <h3>₹8000</h3>
                </div>
                <div className="discount">
                  <h3>50% off</h3>
                </div>
              </div>
              <button className="buy-btn">Add to cart</button>
            </div>
            <div className="deal-card">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEbSkWyPuMmNZYCgehXcL_SLD0yq3WBu8-4zD9tBcb6A&s=10"
                alt="image"
                className="card-img"
              />
              <h3>Iphone 18 Pro max</h3>
              <div className="price-tag">
                <div className="discount-price">
                  <h2> ₹1,58,000 </h2>
                </div>
                <div className="original-price">
                  <h3>₹1,60,000</h3>
                </div>
                <div className="discount">
                  <h3>6% off</h3>
                </div>
              </div>
              <button className="buy-btn">Add to cart</button>
            </div>
            <div className="deal-card">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrQ6tNO5p8kcVn39Ud_cwGJet1c2M5bemRwy9AKWw0Pg&s=10"
                alt="image"
                className="card-img"
              />

              <h3>PS blutooth earbuds</h3>
              <div className="price-tag">
                <div className="discount-price">
                  <h2> ₹4000 </h2>
                </div>
                <div className="original-price">
                  <h3>₹8000</h3>
                </div>
                <div className="discount">
                  <h3>50% off</h3>
                </div>
              </div>
              <button className="buy-btn">Add to cart</button>
            </div> */}
          </div>
        </div>
      </div>
    </>
  );
}
export default Home;
