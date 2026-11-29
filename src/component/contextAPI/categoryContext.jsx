import { useSate, useEffect, createContext, useContext, useState } from "react";

import {
  getCategoriesAPI,
  getMainCategoriesAPI,
  getSubCategoryAPI,
} from "../Service/categoryService";

// createContext is use for creating context. this is a like a box where i can store category detail.
const categoryContext = createContext(null);

// useContext is use for creating provider, this is providing a detail of category to context.

export const CategoryProvider = ({ children }) => {
  const [categories, setCategories] = useState([]);
  const [mainCategory, setMainCategory] = useState([]);
  const getCategories = async () => {
    try {
      const response = await getCategoriesAPI();

      setCategories(response.data);
    } catch (error) {
      console.error("backend request error", error.response?.data ?? error);
    }
  };

  const getMainCategory = async () => {
    try {
      const response = await getMainCategoriesAPI();
      setMainCategory(response.category);
      return response.category;
    } catch (error) {
      console.error("backend response error ", error.response?.data ?? error);
    }
  };

  return (
    <categoryContext.Provider
      value={{ getCategories, getMainCategory, mainCategory }}
    >
      {children}
    </categoryContext.Provider>
  );
};

// useContext is use for making custome hook for using context data to every page and every child component

export const useCategories = () => {
  const context = useContext(categoryContext);
  return context;
};
