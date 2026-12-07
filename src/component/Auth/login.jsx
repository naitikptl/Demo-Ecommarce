import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "./auth.css";

import { Eye } from "lucide-react";
import { useUserDeatail } from "../ContextAPI/userContext";
function login() {
  const navigate = useNavigate();

  const { userLogin } = useUserDeatail();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const userLoginhandle = async (e) => {
    e.preventDefault();
    const response = await userLogin(email, password);

    if (response) {
      localStorage.setItem("user", response.userId);
      navigate("/");
    } else {
      console.log(response.message);
    }
  };

  return (
    <>
      <div className="main-container">
        <div className="auth-container">
          <div className="logo">
            <img
              src="./web-logo.svg"
              alt="web-site logo "
              onClick={() => navigate("/")}
            />
          </div>
          <div>
            <h2>LOG IN</h2>
          </div>
          <div className="login-form">
            <button className="google-btn">
              <img
                src="./google-icon.svg"
                alt="Google icon"
                className="google-img"
              />
              Login via Google
            </button>

            <div className="divider">
              <span>OR</span>
            </div>
          </div>

          <div className="login-form">
            <div className="login-box">
              <label>Email or Username</label>
              <div className="filed-box">
                <input
                  className="input"
                  type="text"
                  placeholder="enter your email"
                  value={email}
                  required
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label>Password</label>
              <div className="filed-box">
                <input
                  className="input"
                  type="text"
                  placeholder="enter your password "
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                ></input>
                <Eye className="eye-btn" />
              </div>

              <span>Forget Password</span>
            </div>
            <button className="btn" onClick={userLoginhandle}>
              LOGIN
            </button>
            <p>
              if you are new customer then First you need to{" "}
              <Link to="/register">Register</Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default login;
