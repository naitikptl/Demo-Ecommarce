import { useState, useEffect, createContext, useContext } from "react";

import {
  getProductsAPI,
  getProductByIdAPI,
  getProductByCategoryAPI,
  getProductByName,
} from "../Service/productService";
import axios from "axios";
const prodctContext = createContext();

// provider
export const ProductsProvider = ({ children }) => {
  const [products, setProducts] = useState([]);

  const getProduct = async () => {
    try {
      const response = await getProductsAPI();
      setProducts(response.products);
      return products.products;
    } catch (error) {
      console.error("backend error", error?.response?.data ?? error);
    }
  };
  const getProductById = async (product_id) => {
    try {
      const response = await getProductByIdAPI(product_id);

      return response.products;
    } catch (error) {
      console.error("backend error", error?.response?.data ?? error);
    }
  };

  const getProductByCategory = async (categoryIds) => {
    console.log(categoryIds);
    try {
      const response = await getProductByCategoryAPI(categoryIds);
      console.log(response);
      return response.products;
    } catch (error) {
      console.error("backend error", error);
    }
  };

  return (
    <prodctContext.Provider
      value={{ getProduct, getProductById, getProductByCategory, products }}
    >
      {children}
    </prodctContext.Provider>
  );
};

// custome hook

export const useProducts = () => {
  const context = useContext(prodctContext);
  return context;
};
