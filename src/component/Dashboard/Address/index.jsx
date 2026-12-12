import { useState, useEffect } from "react";
import "../dashboard.css";
import axios from "axios";
import { useProfile } from "../../ContextAPI/profileContext";
function Address() {
  const { FetchUserAddress, UpDateUserAddress } = useProfile();
  const [isEdite, setIsEdite] = useState(false);
  const [address, setAddress] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const baseURL = import.meta.env.VITE_BACKEND_API_URL;
  const handleChanges = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    const fetchAddress = async () => {
      const response = await FetchUserAddress();
      console.log("response", response);
      setAddress(response.address);

      setIsLoading(false);
    };

    fetchAddress();
  }, []);

  console.log(address);

  const updateAddressReq = async () => {
    const response = await UpDateUserAddress(
      address.full_name,
      address.phone,
      address.address_line1,
      address.address_line2,
      address.city,
      address.state,
      address.pincode,
      address.country,
    );
  };

  return (
    <div className="account-container">
      <div className="title">
        <h1>Address</h1>
        <div onClick={() => setIsEdite(!isEdite)}>
          {isEdite ? (
            <button onClick={updateAddressReq}>save change</button>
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
            value={address ? address.full_name : ""}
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
            value={address ? address.phone : ""}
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
            value={address ? address.address_line1 : ""}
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
            value={address ? address.address_line2 : ""}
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
            value={address ? address.city : ""}
            readOnly={!isEdite}
            onChange={handleChanges}
          />
        </div>
        <div className="detail-raw">
          <label>State</label>
          <input
            type="text"
            name="state"
            value={address ? address.state : ""}
            readOnly={!isEdite}
            onChange={handleChanges}
          />
        </div>
        <div className="detail-raw">
          <label>Pincode</label>
          <input
            type="tel"
            name="pincode"
            value={address ? address.pincode : ""}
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
            value={address ? address.country : ""}
            readOnly={!isEdite}
            onChange={handleChanges}
          />
        </div>
      </div>
    </div>
  );
}

export default Address;
