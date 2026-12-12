import { createContext, useContext, useState } from "react";

import {
  userLoginAPI,
  registerUserAPI,
  isLoggedInAPI,
  logoutAPI,
} from "../Service/authService";

const authContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const userLogin = async (email, password) => {
    try {
      const response = await userLoginAPI(email, password);

      setUser(response.userId);
      return response;
    } catch (error) {
      console.log("backend error", error?.response?.data ?? error);
    }
  };

  const registerUser = async (name, email, password) => {
    try {
      const response = await registerUserAPI(name, email, password);

      setUser(response.userId);
      return response.userId;
    } catch (error) {
      console.log("backend error", error?.response?.data ?? error);
      return error?.response?.data;
    }
  };

  const isLoggedIn = async () => {
    try {
      const response = await isLoggedInAPI();

      setUser(response.userId);
      return response.data;
    } catch (error) {
      console.log("backend error", error?.response?.data ?? error);
      return error?.response?.data;
    }
  };

  const logOutUser = async () => {
    try {
      await logoutAPI();

      setUser(null);
    } catch (error) {
      return error?.response?.data ?? error;
    }
  };
  return (
    <authContext.Provider
      value={{ userLogin, registerUser, isLoggedIn, user, logOutUser }}
    >
      {children}
    </authContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(authContext);
  return context;
};
