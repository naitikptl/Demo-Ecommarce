import axios from "axios";

const baseURL = import.meta.env.VITE_BACKEND_API_URL;

export async function fetchProfileAPI() {
  const response = await axios.get(`${baseURL}/profile`, {
    withCredentials: true,
  });
  return response.data;
}
export async function updateUserProfileAPI(name, email, phone) {
  const response = await axios.post(
    `${baseURL}/profile/update`,
    { name, email, phone },
    {
      withCredentials: true,
    },
  );
  return response.data;
}

export async function upDateUserAddressAPI(
  full_name,
  phone,
  address_line1,
  address_line2,
  city,
  state,
  pincode,
  country,
) {
  const response = await axios.post(
    `${baseURL}/address/update`,
    {
      full_name,
      phone,
      address_line1,
      address_line2,
      city,
      state,
      pincode,
      country,
    },
    {
      withCredentials: true,
    },
  );
  return response.data;
}
export async function fetchUserAddressAPI() {
  const response = await axios.get(`${baseURL}/address`, {
    withCredentials: true,
  });
  return response.data;
}
