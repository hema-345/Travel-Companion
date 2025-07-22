// src/utils/jwtUtils.js

// Decode JWT token
export const parseJwt = (token) => {
  try {
    return JSON.parse(atob(token.split('.')[1]));
  } catch (e) {
    return {};
  }
};

// Check if the JWT token is expired
export const isTokenExpired = (token) => {
  const decoded = parseJwt(token);
  if (!decoded.exp) return true;

  const currentTime = Math.floor(Date.now() / 1000); // in seconds
  return decoded.exp < currentTime;
};
