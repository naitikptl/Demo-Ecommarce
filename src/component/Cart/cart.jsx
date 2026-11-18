import { Container } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import "./cart.css";

import { X, CirclePlus, CircleMinus, Trash, MoveRight } from "lucide-react";

function Cart() {
  const navigate = useNavigate();
  return (
    <div className="main-container">
      <div className="sub-header">
        <span>
          <h2>Your Shopping Cart</h2>
        </span>
        <span>
          <button className="clear-btn">
            <X size={18} strokeWidth={1.75} className="x-btn" />
            <span> Clear Cart</span>
          </button>
        </span>
      </div>
      <div className="items-box">
        <div className="left-box">
          <div className="item-row">
            <div className="item-img">
              <img alt="item image " />
            </div>
            <div className="item-detail">
              <div>
                <h3>Product name</h3>
              </div>
              <div>product color</div>
              <div>In Stock</div>
            </div>
            <div className="item-price">
              <span>
                <h3>₹9000/-</h3>
              </span>
            </div>
            <div className="qnt-box cart-qnt">
              <button className="qnt-btn cart">
                <CircleMinus size={16} strokeWidth={1.75} />
              </button>
              <span>1</span>
              <button className="qnt-btn cart">
                <CirclePlus size={16} strokeWidth={1.75} />
              </button>
            </div>
            <div className="item-price">
              <h3>₹9000/-</h3>
            </div>
            <div className="dlt-btn">
              <button>
                <Trash size={26} strokeWidth={1.75} />
              </button>
            </div>
          </div>
          <div className="item-row">
            <div className="item-img">
              <img alt="item image " />
            </div>
            <div className="item-detail">
              <div>
                <h3>Product name</h3>
              </div>
              <div>product color</div>
              <div>In Stock</div>
            </div>
            <div className="item-price">
              <span>
                <h3>₹9000/-</h3>
              </span>
            </div>
            <div className="qnt-box cart-qnt">
              <button className="qnt-btn cart">
                <CircleMinus size={16} strokeWidth={1.75} />
              </button>
              <span>1</span>
              <button className="qnt-btn">
                <CirclePlus size={16} strokeWidth={1.75} />
              </button>
            </div>
            <div className="item-price">
              <h3>₹9000/-</h3>
            </div>
            <div className="dlt-btn">
              <button>
                <Trash size={26} strokeWidth={1.75} />
              </button>
            </div>
          </div>
          <div className="countinue-btn">
            <button onClick={() => navigate("/")}>
              {" "}
              Countinue Shopping <MoveRight strokeWidth={1.75} />
            </button>
          </div>
        </div>
        <div className="right-box">
          <span>
            <h2 id="cart-tag">Order Summary</h2>
          </span>
          <div className="cart-payment">
            <div className="payment-price">
              <div className="price-row">
                <span>
                  <h2>Subtotal:</h2>
                </span>
                <span>
                  <h3>₹9000/-</h3>
                </span>
              </div>
              <div className="price-row discount">
                <span>
                  <h2>Discount:</h2>
                </span>
                <span>
                  <h3>- ₹1500/-</h3>
                </span>
              </div>

              <div className="price-row shipping">
                <span>
                  <h3>Shipping Charge:</h3>
                </span>
                <span>
                  <h3>FREE</h3>
                </span>
              </div>
            </div>

            <div className="price-row total">
              <span>
                <h2>TOTAL:</h2>
              </span>
              <span>
                <h3>₹7500/-</h3>
              </span>
            </div>
            <div className="discount-box">
              <span>
                <p>have a coupen code ?</p>
              </span>
              <label className="discount-row">
                <input type="text" placeholder="  Enter Coupen code" />
                <button>Apply</button>
              </label>
            </div>
            <button className="order-btn">Proccess to Checkout</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
