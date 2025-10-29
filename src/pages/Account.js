// src/pages/Account.js
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Account() {
  const navigate = useNavigate();
  const [user, setUser] = useState({ name: "", email: "", password: "" });

  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("user"));
    if (stored) {
      setUser(stored);
    }
  }, []);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const saveChanges = () => {
    localStorage.setItem("user", JSON.stringify(user));
    setEditMode(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("loggedUser");
    navigate("/login");
  };

  return (
    <div className="container mt-4">
      <h2>Account Information</h2>

      {!editMode ? (
        <div className="mt-3">
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>

          <button className="btn btn-secondary me-2" onClick={() => setEditMode(true)}>
            Edit
          </button>
          <button className="btn btn-danger" onClick={handleLogout}>
            Logout
          </button>
        </div>
      ) : (
        <div style={{ maxWidth: "400px" }} className="mt-3">
          <div className="mb-3">
            <label>Name</label>
            <input
              className="form-control"
              name="name"
              value={user.name}
              onChange={handleChange}
            />
          </div>
          <div className="mb-3">
            <label>Email</label>
            <input
              className="form-control"
              name="email"
              value={user.email}
              onChange={handleChange}
            />
          </div>

          <button className="btn btn-primary me-2" onClick={saveChanges}>
            Save
          </button>
          <button className="btn btn-secondary" onClick={() => setEditMode(false)}>
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}

export default Account;