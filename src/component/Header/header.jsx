import { useNavigate, Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import "../Header/header.css";

import search from "/search-logo.svg";
// add lucide icon

import {
  ShoppingCart,
  BellDot,
  UserRound,
  Heart,
  Search,
  X,
} from "lucide-react";
import CetegoryPage from "../CetegoryPage/cetegoryPage";

import { useAuth } from "../ContextAPI/userContext";

function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const ShowCetegory = ["/", "/home", "/cetegory"].includes(location.pathname);

  const { user, isLoggedIn, logOutUser } = useAuth();

  // const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const handleNavigate = (path) => {
    navigate(path);
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    isLoggedIn();
  }, []);

  const LogOut = () => {
    // localStorage.removeItem("user");
    // setIsLoggedIn(false);
    logOutUser();
  };

  console.log(user, " user id");

  return (
    <>
      <header>
        <nav className="navbar">
          <div className="logo-icon">
            <button className="logo-btn" onClick={() => handleNavigate("/")}>
              <img
                src="/web-logo.svg"
                alt="website-logo"
                className="site-logo"
              />
            </button>
          </div>
          <div className="search-box">
            <div className="input-box" contentEditable="true"></div>
            <Search size={16} strokeWidth={1.75} />
          </div>
          <div className="buttons">
            <button className="h-btn">
              <Heart className="heading-icons" size={30} strokeWidth={1.75} />
            </button>

            <button className="h-btn" onClick={() => handleNavigate("/cart")}>
              <ShoppingCart size={30} strokeWidth={1.75} />
            </button>
            <button className="h-btn">
              <BellDot size={30} strokeWidth={1.75} />
            </button>

            <button
              className="h-btn f-btn"
              onClick={() => setIsProfileOpen(!isProfileOpen)}
            >
              <UserRound size={30} strokeWidth={1.75} />
              Hey,Patel
            </button>
            {isProfileOpen && (
              <>
                <div
                  className={`profile-overlay ${isProfileOpen ? "active" : ""}`}
                  onClick={() => setIsProfileOpen(false)}
                ></div>

                <div
                  className={`profile-dropdown ${isProfileOpen ? "active" : ""}`}
                >
                  <div className="profile-header">
                    <h2>My Account</h2>

                    <button onClick={() => setIsProfileOpen(false)}>
                      <X />
                    </button>
                  </div>

                  <div className="profile-detail">
                    {user ? (
                      <div className="profile-row">
                        <span
                          className="profile-line"
                          onClick={() => {
                            handleNavigate("/profile");
                            setIsProfileOpen(false);
                          }}
                        >
                          My Profile
                        </span>
                        <span className="profile-line">My Orders</span>
                        <span className="profile-line">Wishlist</span>
                        <span className="profile-line">Settings</span>
                        <span className="profile-line">
                          {" "}
                          <button onClick={LogOut}>Log Out</button>
                        </span>
                      </div>
                    ) : (
                      <div className="profile-row">
                        <h3>Welcome!</h3>
                        <p>Login to access your account.</p>

                        <button
                          onClick={() => {
                            handleNavigate("/login");
                            setIsProfileOpen(false);
                          }}
                        >
                          Sign In
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </>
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
