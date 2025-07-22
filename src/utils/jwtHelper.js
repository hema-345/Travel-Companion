import jwt_decode from "jwt-decode";

export const getToken = () => localStorage.getItem("token");

export const decodeToken = () => {
  const token = getToken();
  if (!token) return null;
  try {
    return jwt_decode(token);
  } catch (error) {
    console.error("Invalid token:", error);
    return null;
  }
};
