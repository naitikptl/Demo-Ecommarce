import { useState, useContext, createContext } from "react";

import {
  fetchProfileAPI,
  updateUserProfileAPI,
  fetchUserAddressAPI,
  upDateUserAddressAPI,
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

  const FetchUserAddress = async () => {
    try {
      const response = await fetchUserAddressAPI();
      console.log(response);
      return response;
    } catch (error) {
      console.error("backedn error", error?.response?.data ?? error);
      return error?.response?.data ?? error;
    }
  };

  const UpDateUserAddress = async (
    full_name,
    phone,
    address_line1,
    address_line2,
    city,
    state,
    pincode,
    country,
  ) => {
    try {
      const response = await upDateUserAddressAPI(
        full_name,
        phone,
        address_line1,
        address_line2,
        city,
        state,
        pincode,
        country,
      );
      return response;
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <profileContext.Provider
      value={{
        FetchUserProfile,
        UpdateUserProfile,
        FetchUserAddress,
        UpDateUserAddress,
      }}
    >
      {children}
    </profileContext.Provider>
  );
};

export const useProfile = () => {
  const context = useContext(profileContext);
  return context;
};
