import { useNavigate, Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import "../Header/header.css";
import profile from "/profile-icon.png";
import like from "/like-logo.svg";
import cart from "/cart-icon.svg";
import notification from "/notification-logo.svg";
import search from "/search-logo.svg";
// add lucide icon

import { ShoppingCart, BellCheckIcon, BellDot } from "lucide-react";
import CetegoryPage from "../CetegoryPage/cetegoryPage";

function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const ShowCetegory = ["/", "/home", "/cetegory"].includes(location.pathname);

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsLoggedIn(true);
    } else {
      console.log("please login");
    }
  }, []);

  const LogOut = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
  };

  return (
    <>
      <header>
        <nav className="navbar">
          <div className="logo-icon">
            <button className="logo-btn" onClick={() => navigate("/")}>
              <img
                src="/web-logo.svg"
                alt="website-logo"
                className="site-logo"
              />
            </button>
          </div>
          <div className="search-box">
            <div className="input-box" contentEditable="true"></div>
            <img src={search} alt="searc-icon" className="search-logo" />
          </div>
          <div className="buttons">
            <button className="like-btn">
              <img src={like} alt="like-logo" className="logo" />
            </button>

            <button className="cart-btn">
              {/* <img src={cart} alt="cart-icon" className="logo" /> */}
              <ShoppingCart strokeWidth={1.75} />
            </button>
            <button className="notification-btn">
              {/* <img src={notification} alt="cart-icon" className="logo" /> */}
              <BellDot strokeWidth={1.75} />
            </button>

            {isLoggedIn ? (
              <button className="btn-logout" onClick={LogOut}>
                <img src={profile} alt="profile-icon" className="img-profile" />
                Hey,Patel
              </button>
            ) : (
              <button className="btn-login" onClick={() => navigate("/login")}>
                <img src={profile} alt="profile-icon" className="img-profile" />
                Login
              </button>
            )}
          </div>
        </nav>
      </header>
      {ShowCetegory && (
        <div className="cetegory-list">
          <button onClick={() => navigate("/cetegory")}> All Cetegory</button>
          <button>Deals</button>
          <button>Best Seller</button>
          <button>New Arrivale</button>
          <button>Electronics</button>
          <button>Sport</button>
          <button>Home & Living</button>
          <button>Beauty</button>
          <button>Fashion</button>
          <button>Mobiles</button>
        </div>
      )}
    </>
  );
}
export default Header;
