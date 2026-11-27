import { useState, useEffect } from "react";
import "./dashboard.css";
import { User, Heart, PackageSearch, MapPinHouse, LogOut } from "lucide-react";

// component import
import Profile from "./Profile/profile";
import OrderHistory from "./OrderHistory/orderHistory";
import WishList from "./WishList/wishlist";
import Address from "./Address";

function Dashboard() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [tab, setTab] = useState("Profile");
  useEffect(() => {
    const user = localStorage.getItem("token");

    if (user) {
      setIsLoggedIn(true);
    } else {
      console.log("log in first");
    }
  }, []);
  const HandelTabChange = (window) => {
    return setTab(window);
  };
  console.log(tab);
  return (
    <div className="main-container">
      <div className="dashboard-menu">
        <div className="side-menu">
          <ul>
            <li
              className="dashboard-row"
              onClick={() => HandelTabChange("Profile")}
            >
              <User className="dashboard-icon" />
              My Profile
            </li>
            <li
              className="dashboard-row"
              onClick={() => HandelTabChange("WishList")}
            >
              <Heart className="dashboard-icon" />
              Wishlist
            </li>
            <li
              className="dashboard-row"
              onClick={() => HandelTabChange("OrderHistory")}
            >
              <PackageSearch className="dashboard-icon" />
              Orders
            </li>
            <li
              className="dashboard-row"
              onClick={() => HandelTabChange("Address")}
            >
              <MapPinHouse className="dashboard-icon" />
              Address
            </li>
            <li className="dashboard-row">
              <LogOut className="dashboard-icon" />
              Log out
            </li>
          </ul>
        </div>
        {isLoggedIn ? (
          <div className="contant-menu">
            {tab === "Profile" && <Profile />}
            {tab === "WishList" && <WishList />}
            {tab === "OrderHistory" && <OrderHistory />}
            {tab === "Address" && <Address />}
          </div>
        ) : (
          <div className="contant-menu">login fisrt</div>
        )}
      </div>
    </div>
  );
}
export default Dashboard;
