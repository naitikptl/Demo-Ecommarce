import { createContext, useContext } from "react";

import { userLoginAPI, registerUserAPI } from "../Service/userService";

const userContext = createContext();

export const UserProvider = ({ children }) => {
  const userLogin = async (email, password) => {
    try {
      const response = await userLoginAPI(email, password);

      return response;
    } catch (error) {
      console.log("backend error", error?.response?.data ?? error);
    }
  };

  const registerUser = async (name, email, password) => {
    try {
      const response = await registerUserAPI(name, email, password);
      return response.userId;
    } catch (error) {
      console.log("backend error", error?.response?.data ?? error);
      return error?.response?.data;
    }
  };
  return (
    <userContext.Provider value={{ userLogin, registerUser }}>
      {children}
    </userContext.Provider>
  );
};

export const useUserDeatail = () => {
  const context = useContext(userContext);
  return context;
};
