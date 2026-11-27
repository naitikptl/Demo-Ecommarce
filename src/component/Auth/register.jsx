import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Eye } from "lucide-react";
import axios from "axios";
import "./auth.css";

function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const registerUser = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:8008/api/register", {
        name,
        email,
        password,
      });

      console.log("regoster user successful", response.data);
      localStorage.setItem("token", JSON.stringify(response.data.token));
      navigate("/");
    } catch (error) {
      console.error(
        "Registration failed:",
        error.response?.data ?? error.message,
      );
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
          <button className="btn" onClick={registerUser}>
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
