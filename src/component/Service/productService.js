import axios from "axios";
import { categories } from "../ContextAPI/contextAPI";

const baseURL = import.meta.env.VITE_BACKEND_API_URL;

export async function getProductsAPI() {
  const response = await axios.get(`${baseURL}/product`, {
    withCredentials: true,
  });
  return response.data;
}
export async function getProductByCategoryAPI(categoryIds) {
  console.log(categoryIds);
  const response = await axios.get(`${baseURL}/product/filter`, {
    params: {
      categories: categoryIds,
    },
  });

  return response.data;
}

export async function getProductByIdAPI(product_id) {
  const response = await axios.get(`${baseURL}/product/${product_id}`, {
    withCredentials: true,
  });

  return response.data;
}

export async function getProductByName(product_name) {
  const response = await axios.get(`${baseURL}/product/${product_name}`, {
    withCredentials: true,
  });
  return response.data;
}
