import { FaLinkedinIn } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import "./footer.css";
import { FaFacebookF, FaInstagram, FaTelegram } from "react-icons/fa";

function Footer() {
  const navigate = useNavigate();
  const handleNavigation = (path) => {
    navigate(path);

    window.scrollTo({
      top: 0,

      behavior: "smooth",
    });
  };
  return (
    <footer className="footer">
      <div className="main-contain">
        <div className="container">
          <div className="contain">
            <h3>ShopSphere</h3>
            <button>About us</button>
            <button>Our story</button>
            <button>Careers</button>
            <button>Contact</button>
            <button>Blogs</button>
          </div>
          <div className="contain">
            <h3>Customer Care</h3>
            <button>Contact us</button>
            <button>Shipping</button>
            <button>Order tracking</button>
            <button>REturns</button>
          </div>
          <div className="contain">
            <h3>Explore</h3>
            <button>Electronics</button>
            <button>Fashion</button>
            <button>Man Wear</button>
            <button>Woman Wear</button>
            <button>Home and Living</button>
          </div>
          <div className="contain">
            <h3>Policies</h3>
            <button>Privacy</button>
            <button>Terms</button>
            <button>Return</button>
            <button>Refunds</button>
            <button>Cookies</button>
          </div>
          <div className="contain">
            <h3>Account</h3>
            <button onClick={() => handleNavigation("/register")}>
              Register
            </button>
            <button onClick={() => handleNavigation("/login")}>Login</button>
            <button onClick={() => handleNavigation("/profile")}>
              Profile
            </button>
          </div>
        </div>
        <div className="media-box">
          <h3> Follow us</h3>
          <div className="media-icon">
            <a href="https://www.instagram.com/nick_.ptl05/" target="_blank">
              <FaInstagram />
            </a>
            <a>
              <FaFacebookF />
            </a>

            <a>
              <FaTelegram />
            </a>
            <a>
              <FaLinkedinIn />
            </a>
          </div>
        </div>
      </div>
      <div className="rights-box">
        <div className="site-logo">
          <img src="/web-logo.svg" alt="site-logo" className="site-logo" />
        </div>
        <div className="rights-text">
          <p>© 2026 ShopSphere. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
export default Footer;
