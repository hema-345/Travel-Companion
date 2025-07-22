const API_URL = "http://localhost:8080/api/trips";

export const fetchTrips = async (email) => {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API_URL}/${email}`, {
    headers: {
      "Authorization": `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch trips");
  }

  return res.json();
};

export const saveTrip = async (trip) => {
  const token = localStorage.getItem("token");

  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
    body: JSON.stringify(trip),
  });

  if (!res.ok) {
    throw new Error("Failed to save trip");
  }

  return res.json();
};

export const deleteTrip = async (id) => {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: {
      "Authorization": `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error("Failed to delete trip");
  }
};

// ✅ Added: Update a trip
export const updateTrip = async (id, trip) => {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
    body: JSON.stringify(trip),
  });

  if (!res.ok) {
    throw new Error("Failed to update trip");
  }

  return res.json();
};
