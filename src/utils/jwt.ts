import { jwtDecode } from "jwt-decode";
import { IUser } from "../types";

export const decodedToken = (token: string): IUser | null => {
  try {
    return jwtDecode<IUser>(token);
  } catch (error) {
    return null;
  }
};
