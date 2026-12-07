import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Eye } from "lucide-react";
import axios from "axios";
import "./auth.css";

import { useUserDeatail } from "../ContextAPI/userContext";

function Register() {
  const navigate = useNavigate();
  const { registerUser } = useUserDeatail();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const registerUserHandle = async (e) => {
    e.preventDefault();
    const response = await registerUser(name, email, password);
    if (response) {
      console.log("register user successful", response);
      localStorage.setItem("user", response);
      navigate("/");
    } else {
      console.log(response.message);
    }
  };

  return (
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
            Register via Google
          </button>

          <div className="divider">
            <span>OR</span>
          </div>
        </div>

        <div className="login-form">
          <div className="login-box">
            <lable>Name</lable>
            <div className="filed-box">
              <input
                className="input"
                type="text"
                placeholder="enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          </div>
          <div className="login-box">
            <lable>Email</lable>
            <div className="filed-box">
              <input
                className="input"
                type="text"
                placeholder="enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div>
            <lable>Password</lable>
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
          </div>
          <button className="btn" onClick={registerUserHandle}>
            Sign in
          </button>
          <p>
            if you have account, you can
            <span>
              {" "}
              <Link to="/login">Login</Link>
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
