import "../dashboard.css";
import { useState, useEffect } from "react";
import axios from "axios";

function Profile() {
  const [isEdite, setIsEdite] = useState(false);
  const [user, setUser] = useState({});
  const token = localStorage.getItem("token");
  const baseURL = import.meta.env.VITE_BACKEND_API_URL;
  console.log(baseURL);
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axios.get(
          `${baseURL}/profile`,

          {
            headers: {
              Authorization: token,
            },
          },
        );
        setUser(response.data);
      } catch (error) {
        console.error(
          "user profile fetch error",
          error.response?.data ?? error.message,
        );
      }
    };
    if (token) {
      fetchUser();
    }
  }, [token]);

  const handleChanges = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
    console.log(user);
  };
  console.log(user);

  const userDateChangeReq = async () => {
    try {
      const response = await axios.post(
        `${baseURL}/profile/update`,
        { name: user.name, email: user.email, phone: user.phone },
        {
          headers: {
            Authorization: token,
          },
        },
      );
      console.log(response.data);
      console.log("request sent on save chnage button ");
    } catch (error) {
      console.error(
        "reqest send but data not chnage ",
        error.response?.data ?? error.message,
      );
    }
  };
  console.log("Frontend user data:", user);

  console.log("Phone:", user.phone);

  return (
    <div className="account-container">
      <div className="title">
        <h1>My Proflie</h1>
        <div onClick={() => setIsEdite(!isEdite)}>
          {isEdite ? (
            <button onClick={userDateChangeReq}>save change</button>
          ) : (
            <button>Edite</button>
          )}
        </div>
      </div>
      <div className="profile-detail">
        <div className="detail-raw">
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            value={user.name}
            readOnly={!isEdite}
            onChange={handleChanges}
          />
        </div>
        <div className="detail-raw">
          <label>Email Address</label>
          <input
            type="text"
            name="email"
            value={user.email}
            readOnly={!isEdite}
            onChange={handleChanges}
          />
        </div>
        <div className="detail-raw">
          <label>Phone</label>
          <input
            type="tel"
            name="phone"
            value={user.phone}
            readOnly={!isEdite}
            onChange={handleChanges}
            placeholder="add number "
          />
        </div>
      </div>
    </div>
  );
}
export default Profile;
