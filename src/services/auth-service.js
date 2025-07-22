const API_URL = '/api'; // Update if backend port differs

export const getUserDetails = async (token) => {
  try {
    const response = await fetch(`${API_URL}/user/details`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (!response.ok) throw new Error("Failed to fetch user details");
    return await response.json();
  } catch (error) {
    console.error("Error fetching user details:", error);
    return null;
  }
};
