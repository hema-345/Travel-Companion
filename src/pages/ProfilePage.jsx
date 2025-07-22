import React, { useRef, useState, useEffect } from 'react';
import './ProfilePage.css';
import EditProfileModal from '../components/EditProfileModal';
import axios from 'axios';
import { FaArrowLeft } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';


import { parseJwt } from '../utils/jwtUtils';

const token = localStorage.getItem('token');
const userPayload = parseJwt(token);

console.log("Decoded JWT:", userPayload);  // Optional debugging


const ProfilePage = () => {
  const fileInputRef = useRef(null);
  const [submitted, setSubmitted] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [tempImage, setTempImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const [profile, setProfile] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    bio: '',
    travelPreference: '',
    imageUrl: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png',
  });

  const token = localStorage.getItem('token');
  const navigate = useNavigate();

  useEffect(() => {
    if (!submitted && token) {
      axios
        .get('http://localhost:8080/api/profile', {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => {
          if (res.data) {
            setProfile({
              ...res.data,
              imageUrl: res.data.imageUrl || profile.imageUrl,
            });
            setSubmitted(true);
          }
        })
        .catch((err) => {
          console.error('Failed to fetch profile:', err);
        });
    }
  }, [submitted, token]);

  const convertToBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (err) => reject(err);
    });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (profile.phone.length !== 10) {
      alert('Phone number must be exactly 10 digits.');
      return;
    }

    const updatedProfile = { ...profile };
    if (tempImage) {
      updatedProfile.imageUrl = tempImage;
    }

    try {
      setLoading(true);
      const response = await axios.post(
        'http://localhost:8080/api/profile',
        updatedProfile,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setProfile(response.data);
      setSubmitted(true);
    } catch (err) {
      console.error('Failed to save profile:', err);
    } finally {
      setTempImage(null);
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'phone') {
      if (!/^\d*$/.test(value)) return;
      if (value.length > 10) return;
    }
    setProfile({ ...profile, [name]: value });
  };

  const handleImageClick = () => {
    fileInputRef.current.click();
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      try {
        const base64 = await convertToBase64(file);
        setTempImage(base64);
      } catch (err) {
        console.error('Image conversion failed', err);
      }
    }
  };

  const handleEdit = () => {
    setShowEditModal(true);
  };

  const handleProfileUpdate = async (updatedData) => {
    console.log('Received updatedData:', updatedData);

    const finalData = {
      ...profile,
      ...updatedData,
    };

    if (updatedData.imageUrl && updatedData.imageUrl !== profile.imageUrl) {
      finalData.imageUrl = updatedData.imageUrl;
      console.log('Image will be updated to:', updatedData.imageUrl.substring(0, 50) + '...');
    }

    try {
      setLoading(true);
      const response = await axios.post(
        'http://localhost:8080/api/profile',
        finalData,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setProfile({
        ...response.data,
        imageUrl: response.data.imageUrl || finalData.imageUrl,
      });
      setShowEditModal(false);
    } catch (err) {
      console.error('Error updating profile:', err);
      alert('Failed to update profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-profile-container">
      <button className="back-button" onClick={() => navigate(-1)}>
        <FaArrowLeft className="arrow-icon" />
      </button>

      {!submitted ? (
        <form className="profile-form" onSubmit={handleSubmit}>
          <h2>Create Profile</h2>
          <div className="profile-pic-wrapper" onClick={handleImageClick}>
            <img
              src={tempImage || profile.imageUrl}
              alt="Profile"
              className="profile-pic"
              title="Click to upload profile picture"
            />
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              onChange={handleImageUpload}
              style={{ display: 'none' }}
            />
          </div>
          <input type="text" name="name" placeholder="Name" value={profile.name} onChange={handleChange} required />
          <input type="email" name="email" placeholder="Email" value={profile.email} onChange={handleChange} required />
          <input type="text" name="phone" placeholder="Phone (10 digits)" value={profile.phone} onChange={handleChange} required />
          <input type="text" name="location" placeholder="Location" value={profile.location} onChange={handleChange} required />
          <input type="text" name="bio" placeholder="Short Bio" value={profile.bio} onChange={handleChange} maxLength={120} />
          <input type="text" name="travelPreference" placeholder="Travel Preference" value={profile.travelPreference} onChange={handleChange} />
          <button type="submit" className="btn" disabled={loading}>
            {loading ? 'Saving...' : 'Create Profile'}
          </button>
        </form>
      ) : (
        <div className="profile-card">
          <div className="profile-header">
            <div className="profile-img-wrapper">
              <img
                src={profile.imageUrl}
                alt="Profile"
                className="profile-img"
              />
            </div>
          </div>
          <div className="profile-body">
            <h2 className="profile-name">{profile.name}</h2>
            <div className="profile-info">
              <p><strong>Location:</strong> {profile.location}</p>
              {profile.bio && <p><strong>Bio:</strong> {profile.bio}</p>}
              {profile.travelPreference && <p><strong>Travel Preference:</strong> {profile.travelPreference}</p>}
            </div>
            <button className="edit-btn" onClick={handleEdit} disabled={loading}>
              {loading ? 'Updating...' : 'Edit Profile'}
            </button>
          </div>
        </div>
      )}

      <EditProfileModal
        show={showEditModal}
        handleClose={() => setShowEditModal(false)}
        profileData={profile}
        onSave={handleProfileUpdate}
      />
    </div>
  );
};

export default ProfilePage;
