import { useState, useContext, createContext } from "react";

import {
  fetchProfileAPI,
  updateUserProfileAPI,
  fetchUserAddressAPI,
} from "../Service/profileServise";

const profileContext = createContext();

export const ProfileProvider = ({ children }) => {
  const FetchUserProfile = async () => {
    try {
      const response = await fetchProfileAPI();
      return response;
    } catch (error) {
      console.error("backend error", error?.response?.data ?? error);
      return error?.response?.data ?? error;
    }
  };
  const UpdateUserProfile = async (name, email, phone) => {
    try {
      const response = await updateUserProfileAPI(name, email, phone);
      return response;
    } catch (error) {
      console.error("backedn error", error?.response?.data ?? error);
      return error?.response?.data ?? error;
    }
  };
  return (
    <profileContext.Provider value={{ FetchUserProfile, UpdateUserProfile }}>
      {children}
    </profileContext.Provider>
  );
};

export const useProfile = () => {
  const context = useContext(profileContext);
  return context;
};
