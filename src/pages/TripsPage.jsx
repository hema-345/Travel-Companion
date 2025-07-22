import React, { useState, useEffect } from "react";
import "./TripsPage.css";
import { fetchTrips, saveTrip, deleteTrip } from '../services/trip-service';
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";  // 🔁 Import this
import { FaArrowLeft } from "react-icons/fa";     // 🔁 Import icon

const TripsPage = () => {
  const [trip, setTrip] = useState({
    destination: "",
    fromDate: "",
    toDate: "",
    preferences: "",
  });

  const [trips, setTrips] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const navigate = useNavigate();  // 🔁 Initialize navigation

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const decoded = jwtDecode(token);
      const userEmail = decoded.sub || decoded.email;
      fetchTrips(userEmail).then(setTrips);
    } catch (err) {
      console.error("Invalid token");
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTrip({ ...trip, [name]: value });
  };

  const handleAddTrip = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!token) return;
    const decoded = jwtDecode(token);
    const userEmail = decoded.sub || decoded.email;

    const newTrip = { ...trip, userEmail };

    if (editingIndex !== null) {
      const updatedTrips = [...trips];
      updatedTrips[editingIndex] = newTrip;
      setTrips(updatedTrips);
      setEditingIndex(null);
    } else {
      try {
        const savedTrip = await saveTrip(newTrip);
        setTrips([...trips, savedTrip]);
      } catch (err) {
        console.error("Failed to save trip:", err);
      }
    }

    setTrip({ destination: "", fromDate: "", toDate: "", preferences: "" });
  };

  const handleDelete = async (index) => {
    const tripToDelete = trips[index];
    try {
      await deleteTrip(tripToDelete.id);
      setTrips(trips.filter((_, i) => i !== index));
    } catch (err) {
      console.error("Failed to delete trip:", err);
    }
  };

  const handleEdit = (index) => {
    setTrip(trips[index]);
    setEditingIndex(index);
  };

  return (
    <div className="page-background">
      {/* 🔙 Back Button */}
      <button className="trip-back-button" onClick={() => navigate(-1)}>
        <FaArrowLeft className="trip-back-icon" />
      </button>

      <div className="trip-form-container">
        <h2 className="form-heading">
          🌍 {editingIndex !== null ? "Edit Trip" : "Plan a New Trip"}
        </h2>

        <form onSubmit={handleAddTrip} className="trip-form">
          <label>
            📍 Destination
            <input
              type="text"
              name="destination"
              value={trip.destination}
              onChange={handleChange}
              required
              placeholder="e.g., Tokyo"
            />
          </label>

          <div className="date-fields">
            <label>
              📅 From
              <input
                type="date"
                name="fromDate"
                value={trip.fromDate}
                onChange={handleChange}
                required
              />
            </label>
            <label>
              📅 To
              <input
                type="date"
                name="toDate"
                value={trip.toDate}
                onChange={handleChange}
                required
              />
            </label>
          </div>

          <label>
            🎯 Preferences
            <textarea
              name="preferences"
              value={trip.preferences}
              onChange={handleChange}
              placeholder="e.g., Food, Mountains, Historical sites"
              required
            />
          </label>

          <button type="submit" className="submit-button">
            {editingIndex !== null ? "✏ Update Trip" : "➕ Add Trip"}
          </button>
        </form>
      </div>

      <div className="trip-list">
        <h3>🧳 My Trips</h3>
        {trips.length === 0 ? (
          <p>No trips planned yet.</p>
        ) : (
          <ul>
            {trips.map((t, i) => (
              <li key={i}>
                <strong>📍 {t.destination}</strong>
                <br />
                📅 {t.fromDate} → {t.toDate}
                <br />
                🎯 {t.preferences}
                <div className="trip-buttons">
                  <button className="edit-button" onClick={() => handleEdit(i)}>
                    ✏ Edit
                  </button>
                  <button className="delete-button" onClick={() => handleDelete(i)}>
                    🗑 Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default TripsPage;