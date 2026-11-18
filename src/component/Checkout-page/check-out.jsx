import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

import { useProducts } from "../contextAPI/contextAPI";

// css style
import "./checkout.css";

import { CirclePlus, CircleMinus } from "lucide-react";

function CheckOutPage() {
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pinCode, setPinCode] = useState(null);

  const { products } = useProducts();

  const { id } = useParams();

  const [order, setOrder] = useState("");

  useEffect(() => {
    const orderItem = products.find((item) => item.id === Number(id));
    setOrder(orderItem);
  }, [id]);
  console.log(order);
  return (
    <div className="main-container">
      <div className="step-counter">
        <div className="step-count">1</div>
        <div className="step-count">1</div>
        <div className="step-count">1</div>
      </div>
      <div className="checkout-container">
        <div className="left-container">
          <h2>Shipping Address</h2>
          <label className="user-box">
            <span>Full Name</span>
            <input
              type="text"
              value={name}
              placeholder="Ex. John Doen"
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <label className="user-box">
            <span>Phone Number</span>
            <input
              type="tel"
              value={number}
              onChange={(e) => {
                const value = e.target.value;

                if (/^\d{0,10}$/.test(value)) {
                  setNumber(value);
                }
              }}
              placeholder="+91 ##########"
              maxLength={10}
            />
          </label>
          <label className="user-box">
            <span>Address</span>
            <input
              type="text"
              value={address}
              placeholder="001, green park socity"
              onChange={(e) => setAddress(e.target.value)}
            />
          </label>
          <div className="location">
            <label className="user-box">
              <span>City</span>
              <input
                type="text"
                value={city}
                placeholder="etc"
                onChange={(e) => setCity(e.target.value)}
              />
            </label>
            <label className="user-box">
              <span>State</span>
              <input
                type="text"
                value={state}
                placeholder="Delhi"
                onChange={(e) => setState(e.target.value)}
              />
            </label>
            <label className="user-box">
              <span>Pin code</span>
              <input
                type="tel"
                value={pinCode}
                placeholder="305004"
                onChange={(e) => setPinCode(e.target.value)}
              />
            </label>
          </div>
          <p>
            <input type="checkbox" />
            <span>Save this Address</span>
          </p>

          <h2>Payment Methods</h2>

          <div className="payment-box">
            <label className="payment-option">
              <input type="radio" name="payment" code="online" />
              <span>Cradit-card/ Debit-card</span>
            </label>
            <label className="payment-option">
              <input type="radio" name="payment" code="online" />
              <span>Net Banking</span>
            </label>
            <label className="payment-option">
              <input type="radio" name="payment" code="online" />
              <span>UPI</span>
            </label>
            <label className="payment-option">
              <input type="radio" name="payment" code="online" />
              <span>COD</span>
            </label>
          </div>
        </div>

        <div className="right-container">
          <h2>Order Summary</h2>
          <div className="order-summary">
            <div className="order-item">
              <img className="order-img" alt="product" src={order.image} />
              <span>
                <h3>{order.name}</h3>
              </span>
              <div className="qnt-box">
                <button className="qnt-btn">
                  <CircleMinus size={16} strokeWidth={1.75} />
                </button>
                <span>1</span>
                <button className="qnt-btn">
                  <CirclePlus size={16} strokeWidth={1.75} />
                </button>
              </div>
              <span>
                <h3>₹{order.originalPrice}/-</h3>
              </span>
            </div>
          </div>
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
          <button className="order-btn">Place Order</button>
        </div>
      </div>
    </div>
  );
}

export default CheckOutPage;
