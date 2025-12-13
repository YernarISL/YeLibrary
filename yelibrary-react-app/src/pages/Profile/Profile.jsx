import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { signOutThunk } from "../../store/slices/userSlice";
import { useNavigate } from "react-router";
import "./Profile.css";

const Profile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { email, displayName, id } = useSelector((state) => state.user);

  const handleLogout = async () => {
    dispatch(signOutThunk());
    navigate("/login");
  };

  return (
    <div className="profile-page-wrapper">
      <h1 className="profile-heading">Profile</h1>
      <div className="profile-page-container">
        <div className="profile-info-block">
          <p>
            <strong>User ID:</strong> {id}
          </p>
          <p>
            <strong>Email:</strong> {email}
          </p>
          <p>
            <strong>Display Name:</strong> {displayName || "Not set"}
          </p>
        </div>

        <div className="profile-actions">
          <button onClick={() => navigate("/home")} className="profile-btn">
            Home
          </button>
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
