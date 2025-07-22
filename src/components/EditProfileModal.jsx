import axios from 'axios';
import { useState } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';

function EditProfileModal({ show, onClose, profile, onSave }) {
  const [editedProfile, setEditedProfile] = useState(profile || {});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditedProfile({ ...editedProfile, [name]: value });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditedProfile(prev => ({ ...prev, imageUrl: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePhotoDelete = async () => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete('http://localhost:8080/api/profile/photo', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setEditedProfile(prev => ({ ...prev, imageUrl: null }));
    } catch (error) {
      console.error('❌ Error deleting photo:', error);
    }
  };

  const handleSave = () => {
    onSave(editedProfile);
  };

  return (
    <Modal show={show} onHide={onClose}>
      <Modal.Header closeButton><Modal.Title>Edit Profile</Modal.Title></Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group className="mb-2">
            <Form.Label>Name</Form.Label>
            <Form.Control name="name" value={editedProfile.name || ''} onChange={handleChange} />
          </Form.Group>

          <Form.Group className="mb-2">
            <Form.Label>Location</Form.Label>
            <Form.Control name="location" value={editedProfile.location || ''} onChange={handleChange} />
          </Form.Group>

          <Form.Group className="mb-2">
            <Form.Label>Phone</Form.Label>
            <Form.Control name="phone" value={editedProfile.phone || ''} onChange={handleChange} />
          </Form.Group>

          <Form.Group className="mb-2">
            <Form.Label>Bio</Form.Label>
            <Form.Control as="textarea" name="bio" value={editedProfile.bio || ''} onChange={handleChange} />
          </Form.Group>

          <Form.Group className="mb-2">
            <Form.Label>Travel Preference</Form.Label>
            <Form.Control name="travelPreference" value={editedProfile.travelPreference || ''} onChange={handleChange} />
          </Form.Group>

          <Form.Group className="mb-2">
            <Form.Label>Change Profile Photo</Form.Label>
            <Form.Control type="file" accept="image/*" onChange={handlePhotoChange} />
          </Form.Group>

          {editedProfile.imageUrl && (
            <div className="text-center my-2">
              <img
                src={editedProfile.imageUrl}
                alt="Preview"
                style={{ width: "100px", height: "100px", borderRadius: "50%" }}
              />
              <div>
                <Button variant="danger" size="sm" className="mt-2" onClick={handlePhotoDelete}>
                  Delete Photo
                </Button>
              </div>
            </div>
          )}
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>Cancel</Button>
        <Button variant="primary" onClick={handleSave}>Save Changes</Button>
      </Modal.Footer>
    </Modal>
  );
}

export default EditProfileModal;
