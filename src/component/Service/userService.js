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
