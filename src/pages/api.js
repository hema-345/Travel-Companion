// frontend/src/api.js
const API_BASE_URL = "http://localhost:8080/api/auth";

export const registerUser = async (userData) => {
  return await fetch(`${API_BASE_URL}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });
};

export const loginUser = async (credentials) => {
  return await fetch(`${API_BASE_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });
};
