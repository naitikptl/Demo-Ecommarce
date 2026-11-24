import "../dashboard.css";
import { useState, useEffect } from "react";

function Profile() {
  const [isEdite, setIsEdite] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState({
    name: "naitik patel",
    email: "naitikptl@gamil.com",
    number: "9909238336",
  });
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsLoggedIn(true);
    } else {
      console.log("token not found ");
    }
  }, []);

  const handleChanges = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  return (
    <div className="account-container">
      <div className="title">
        <h1>My Proflie</h1>
        <button onClick={() => setIsEdite(!isEdite)}>
          {isEdite ? "save change" : "Edite"}
        </button>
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
            name="number"
            value={user.number}
            readOnly={!isEdite}
            onChange={handleChanges}
          />
        </div>
      </div>
    </div>
  );
}
export default Profile;
