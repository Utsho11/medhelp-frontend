import { authKey } from "../constants/constants";
import { decodedToken } from "../utils/jwt";
import {
  getFromLocalStorage,
  removeFromLocalStorage,
  setToLocalStorage,
} from "../utils/local-storage";
import { IUser } from "../types";

export const storeUserInfo = (accessToken: string) => {
  // Store in LocalStorage
  setToLocalStorage(authKey, accessToken);

  // Also set cookie for Next.js Server Middleware
  if (typeof document !== "undefined") {
    document.cookie = `accessToken=${accessToken}; path=/; max-age=${7 * 24 * 60 * 60}; SameSite=Lax`;
  }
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
  removeFromLocalStorage(authKey);
  if (typeof document !== "undefined") {
    document.cookie = "accessToken=; path=/; max-age=0";
  }
};
