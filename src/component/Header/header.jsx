import { useNavigate, Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import "../Header/header.css";
import profile from "/profile-icon.png";

import search from "/search-logo.svg";
// add lucide icon

import { ShoppingCart, BellDot, UserRound, Heart } from "lucide-react";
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
            <button className="h-btn">
              <Heart className="heading-icons" size={30} strokeWidth={1.75} />
            </button>

            <button className="h-btn">
              <ShoppingCart size={30} strokeWidth={1.75} />
            </button>
            <button className="h-btn">
              <BellDot size={30} strokeWidth={1.75} />
            </button>

            {isLoggedIn ? (
              <button className="h-btn" onClick={LogOut}>
                <UserRound size={30} strokeWidth={1.75} />
                Hey,Patel
              </button>
            ) : (
              <button className="h-btn" onClick={() => navigate("/login")}>
                <UserRound size={30} strokeWidth={1.75} />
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
