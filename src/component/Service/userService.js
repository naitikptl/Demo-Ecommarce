import axios from "axios";

const baseURL = import.meta.env.VITE_BACKEND_API_URL;

export async function userLoginAPI(email, password) {
  const response = await axios.post(
    `${baseURL}/login`,
    {
      email: email,
      password: password,
    },
    {
      withCredentials: true,
    },
  );

  return response.data;
}

export async function registerUserAPI(name, email, password) {
  const response = await axios.post(
    `${baseURL}/register`,
    {
      name: name,
      email: email,
      password: password,
    },
    {
      withCredentials: true,
    },
  );
  return response.data;
}
export async function logoutAPI() {
  const response = await axios.get(`${baseURL}/auth/logout`, {
    withCredentials: true,
  });
}
export async function isLoggedInAPI() {
  const response = await axios.get(`${baseURL}/auth`, {
    withCredentials: true,
  });

  return response.data;
}
