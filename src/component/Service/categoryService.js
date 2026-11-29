import axios from "axios";

const baseURL = import.meta.env.VITE_BACKEND_API_URL;

export async function getCategoriesAPI() {
  const response = await axios.get(`${baseURL}/category`, {
    withCredentials: true,
  });
  return response.data;
}

export async function getMainCategoriesAPI() {
  const response = await axios.get(`${baseURL}/category/main`, {
    withCredentials: true,
  });
  return response.data;
}

export async function getSubCategoryAPI(caetgoryId) {
  const response = await axios.get(`${baseURL}/category/${caetgoryId}`, {
    withCredentials: true,
  });
  return response.data;
}
