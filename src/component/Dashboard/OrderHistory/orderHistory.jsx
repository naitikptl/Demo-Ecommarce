import { Container } from "lucide-react";

function OrderHistory() {
  return (
    <div className="account-container">
      <div className="title">
        <h1>Order History</h1>
      </div>
      <div className="mini-header">
        <button className="OH-btn">all</button>
        <button className="OH-btn">pendding</button>
        <button className="OH-btn">shipped</button>
        <button className="OH-btn">Delivered</button>
        <button className="OH-btn">cancelled</button>
      </div>
      <div className="order-table">
        <div>Item</div>
        <div>Order Id</div>
        <div>Status</div>
        <div>Price</div>
        <div>Details</div>
      </div>
      <div className="order-container">
        <div className="order-table list">
          <div className="order-row">
            <img />
            <div className="item-detail">
              <span>name</span>
              <span>quntaty</span>
            </div>
          </div>
          <div>Order Id</div>
          <div>pendding</div>
          <div className="order-price">₹6000/-</div>
          <button>View Detail</button>
        </div>
      </div>
    </div>
  );
}

export default OrderHistory;
