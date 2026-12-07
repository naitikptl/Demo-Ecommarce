import "../dashboard.css";
import { useState, useEffect } from "react";
import axios from "axios";

import { useProfile } from "../../ContextAPI/profileContext";
function Profile() {
  const { FetchUserProfile, UpdateUserProfile } = useProfile();
  const [isEdite, setIsEdite] = useState(false);
  const [user, setUser] = useState({});

  useEffect(() => {
    const fetchUser = async () => {
      const response = await FetchUserProfile();
      setUser(response);
    };
    fetchUser();
  }, []);

  const handleChanges = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const userDateChangeReq = async () => {
    const response = await UpdateUserProfile(user.name, user.email, user.phone);
  };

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
