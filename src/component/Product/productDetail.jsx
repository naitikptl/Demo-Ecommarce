import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import "./product.css";

import { Star, Warehouse, TimerReset, Heart, ChevronRight } from "lucide-react";

//backend product data provider

import { useProducts } from "../ContextAPI/productContex";

function productPage() {
  const { products, getProductById } = useProducts();
  const { id, name } = useParams();

  const navigate = useNavigate();

  const [productDetail, setProductDetail] = useState();
  const [productColor, setProductColr] = useState("");

  useEffect(() => {
    // const selectedProduct = products.find((item) => item.id === Number(id));
    const selectedProduct = async () => {
      try {
        const response = await getProductById(id);
        setProductDetail(response);
      } catch (error) {
        console.error("backend error", error?.response?.data ?? error);
      }
    };
    selectedProduct();
  }, [products, id]);
  console.log(productDetail);
  if (!productDetail) {
    return <h2>Loading product...</h2>;
  }

  return (
    <>
      <div className="main-container">
        <div className="bread-crumb">
          <Link to="/">Home</Link>{" "}
          <span>
            <ChevronRight size={13} strokeWidth={1.75} />
          </span>
          <Link to="/cetegory">{productDetail.category}</Link>
          <span>
            <ChevronRight size={13} strokeWidth={1.75} />
          </span>
          <span>{productDetail.name}</span>
        </div>
        <div className="ppd">
          <div className="leftCol">
            <div className="small-img">
              {/* {productDetail.image.slice(0, 4).map((img, index) => (
                <div className="simg-card" key={index}>
                  <img src={img} alt={productDetail.name} />
                </div>
              ))} */}
              <div className="simg-card">
                <img src="" alt="product image" />
              </div>
            </div>
            <div className="big-img">
              <img src={productDetail.image} />
            </div>
          </div>
          <div className="rightCol">
            <div className="product-name">
              <h1>{productDetail.product_name}</h1>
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
                <h2> ₹{productDetail.discount_price}/- </h2>
              </div>
              <div className="original-price">
                <h3>₹{productDetail.orignal_price}/-</h3>
              </div>
              <div className="discount">
                <h3>{productDetail.discount_percentage}% off</h3>
              </div>

              <h3>inclusive of all taxes</h3>
            </div>
            <div className="stock">
              <Warehouse color="green" />
              <p>in stock ({productDetail.stock_quantity})</p>
            </div>
            <div className="colour-container">
              <div className="colour-tag">
                <h3>Colour: Black</h3>
              </div>
              <div className="color-option">
                {productDetail?.colors?.map((color, index) => (
                  <div
                    key={color.id || index}
                    title={color.name}
                    className="colour-box"
                    style={{ backgroundColor: color.code }}
                  ></div>
                ))}
              </div>
            </div>
            <div className="quntity-box">
              <h3>Quantity:</h3> <button className="q-btn">-</button>
              <span>2</span>
              <button className="q-btn">+</button>
            </div>
            <div className="contant">
              <button
                className="buy-btn"
                onClick={() =>
                  navigate(
                    `/check-out/${productDetail.id}/${productDetail.name}`,
                  )
                }
              >
                Buy Now
              </button>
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
