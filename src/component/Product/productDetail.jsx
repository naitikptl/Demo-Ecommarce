import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./product.css";
import { useProducts } from "../contextAPI/contextAPI";

import { Star, Warehouse, TimerReset, Heart } from "lucide-react";

function productPage() {
  const { products } = useProducts();
  const { id, name } = useParams();

  const [productDetail, setProductDetail] = useState(null);
  const [productColor, setProductColr] = useState("");

  useEffect(() => {
    const selectedProduct = products.find((item) => item.id === Number(id));
    setProductDetail(selectedProduct);
  }, [products, id]);
  if (!productDetail) {
    return <h2>Loading product...</h2>;
  }

  return (
    <>
      <div className="main-container">
        <div className="bread-crumb">electronics - Home audio - speakers </div>
        <div className="ppd">
          <div className="leftCol">
            <div className="small-img">
              <div className="simg-card"></div>
              <div className="simg-card"></div>
              <div className="simg-card"></div>
              <div className="simg-card"></div>
              <div className="simg-card">see All</div>
            </div>
            <div className="big-img">
              <img src={productDetail.image} />
            </div>
          </div>
          <div className="rightCol">
            <div className="product-name">
              <h1>{productDetail.name}</h1>
            </div>
            <div className="discp">
              <h2>{productDetail.description}</h2>
            </div>
            <div className="rating">
              <Star />
              {productDetail.rating}
            </div>
            <div className="product-price">
              <div className="discount-price">
                <h2> ₹{productDetail.discountedPrice}/- </h2>
              </div>
              <div className="original-price">
                <h3>₹{productDetail.originalPrice}/-</h3>
              </div>
              <div className="discount">
                <h3>{productDetail.discountPercentage}% off</h3>
              </div>
              <p>inclusive of all taxes</p>
            </div>
            <div className="stock">
              <p>
                <Warehouse color="green" />
                in stock ({productDetail.stock})
              </p>
            </div>
            <div className="colour-container">
              <div>
                <div className="colour-tag">
                  <h3>Colour:Black</h3>
                </div>
                <div className="color-option">
                  {productDetail?.colors?.map((color, index) => (
                    <>
                      <div
                        key={index}
                        title={color.name}
                        className="colour-box"
                        style={{ backgroundColor: color.code }}
                      ></div>
                    </>
                  ))}
                </div>
              </div>
            </div>
            <div className="quntity-box">
              <p>
                Quantity: <button>-</button>
                <span>2</span>
                <button>+</button>
              </p>
            </div>
            <div className="contant">
              <button className="buy-btn">Buy Now</button>
              <button className="buy-btn">Add to Cart</button>
              <span>
                <button className="wishlist-btn">
                  <Heart className=" heart" size={26} />
                </button>
                Add to Wishlist
              </span>
            </div>
          </div>
        </div>
        <div className="detail-box">
          <div className="mini-box">
            <img src="/delivery-icon.svg" alt="icon" className="img-icon" />{" "}
            <div className="txt-area">
              <h2>Free Shipping</h2>
              <h4>On All Products</h4>
            </div>
          </div>
          <div className="mini-box">
            <TimerReset strokeWidth={1.75} size={80} />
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
    </>
  );
}

export default productPage;
