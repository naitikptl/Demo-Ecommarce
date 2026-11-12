import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "./auth.css";

function login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState();
  const [password, setPassword] = useState();
  const correctEmail = "naitik@gmail.com";
  const correctPassword = 12345;

  const userLogin = async () => {
    try {
      const response = await axios.post("https://httpbin.org/post", {
        email: email,
        password: password,
      });

      console.log("request send ");
      if (email == correctEmail && password == correctPassword) {
        console.log("login successfull");
        localStorage.setItem("token", response.data.accessToken);

        navigate("/");
      }
    } catch (error) {
      console.log("failed to login ");
    }
  };

  return (
    <>
      <div className="auth-container">
        <div className="login-form">
          <div className="login-box">
            <lable>Email:</lable>
            <input
              className="input"
              type="text"
              placeholder="enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            ></input>
          </div>
          <div>
            <lable>Password:</lable>
            <input
              className="input"
              type="text"
              placeholder="enter your password "
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            ></input>
          </div>
          <button className="btn" onClick={userLogin}>
            LOGIN
          </button>
          <p>
            if you are new customer then First you need to{" "}
            <Link to="/register">Register</Link>
          </p>
        </div>
      </div>
    </>
  );
}

export default login;
