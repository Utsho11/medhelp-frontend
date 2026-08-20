import { authKey } from "../constants/constants";
import { decodedToken } from "../utils/jwt";
import {
  getFromLocalStorage,
  removeFromLocalStorage,
  setToLocalStorage,
} from "../utils/local-storage";
import { IUser } from "../types";

export const storeUserInfo = (accessToken: string) => {
  return setToLocalStorage(authKey, accessToken);
};

export const getUserInfo = (): IUser | null => {
  const authToken = getFromLocalStorage(authKey);
  if (authToken) {
    return decodedToken(authToken);
  }
  return null;
};

export const isLoggedIn = (): boolean => {
  const authToken = getFromLocalStorage(authKey);
  return Boolean(authToken);
};

export const removeUser = () => {
  return removeFromLocalStorage(authKey);
};
