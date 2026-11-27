import { useState, useEffect } from "react";
import "../dashboard.css";
import axios from "axios";

function Address() {
  const [isEdite, setIsEdite] = useState(false);
  const [address, setAddress] = useState([]);
  const baseURL = import.meta.env.VITE_BACKEND_API_URL;
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchAddress = async () => {
      try {
        const response = await axios.get(`${baseURL}/address`, {
          headers: {
            Authorization: token,
          },
        });
        setAddress(response.data.address[0]);
        console.log(response.data.address);
      } catch (error) {
        console.error(error.response?.data ?? error, "backend error");
      }
    };
    if (token) {
      fetchAddress();
    }
  }, [token]);

  const handleChanges = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };
  console.log(address);

  const updateAddress = async () => {
    try {
      const response = await axios.post(
        `${baseURL}/address/update`,
        {
          full_name: address.full_name,
          phone: address.phone,
          address_line1: address.address_line1,
          address_line2: address.address_line2,
          city: address.city,
          state: address.state,
          pincode: address.pincode,
          country: address.country,
        },
        {
          headers: {
            Authorization: token,
          },
        },
      );
      console.log("request send to backend");
    } catch (error) {
      console.error(error.response?.data ?? error, "backend error");
    }
  };

  return (
    <div className="account-container">
      <div className="title">
        <h1>Address</h1>
        <div onClick={() => setIsEdite(!isEdite)}>
          {isEdite ? (
            <button onClick={updateAddress}>save change</button>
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
            name="full_name"
            value={address.full_name}
            readOnly={!isEdite}
            placeholder="enter your name"
            onChange={handleChanges}
          />
        </div>
        <div className="detail-raw">
          <label>Phone number</label>
          <input
            type="tel"
            name="phone"
            value={address.phone}
            readOnly={!isEdite}
            placeholder="enter your phone number"
            onChange={handleChanges}
          />
        </div>
        <div className="detail-raw">
          <label>Address Line 1</label>
          <input
            type="text"
            name="address_line1"
            value={address.address_line1}
            readOnly={!isEdite}
            placeholder="address"
            onChange={handleChanges}
          />
        </div>
        <div className="detail-raw">
          <label>
            Address Line 2 <span>Optional</span>
          </label>
          <input
            type="text"
            name="address_line2"
            value={address.address_line2}
            readOnly={!isEdite}
            placeholder="address"
            onChange={handleChanges}
          />
        </div>
        <div className="detail-raw">
          <label>Your City</label>
          <input
            type="text"
            name="city"
            value={address.city}
            readOnly={!isEdite}
            onChange={handleChanges}
          />
        </div>
        <div className="detail-raw">
          <label>State</label>
          <input
            type="text"
            name="state"
            value={address.state}
            readOnly={!isEdite}
            onChange={handleChanges}
          />
        </div>
        <div className="detail-raw">
          <label>Pincode</label>
          <input
            type="tel"
            name="pincode"
            value={address.pincode}
            readOnly={!isEdite}
            placeholder="ex. 313001"
            onChange={handleChanges}
          />
        </div>
        <div className="detail-raw">
          <label>Country</label>
          <input
            type="text"
            name="country"
            value={address.country}
            readOnly={!isEdite}
            onChange={handleChanges}
          />
        </div>
      </div>
    </div>
  );
}

export default Address;
