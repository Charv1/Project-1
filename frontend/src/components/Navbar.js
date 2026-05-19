import React from "react";
import { Link } from "react-router-dom";
import { AiFillHome, AiOutlineCompass, AiOutlineSend } from "react-icons/ai";

function Navbar({ user, onLogout }) {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/feed" className="navbar-brand">
          📸 PixelPulse
        </Link>
        <div className="navbar-menu">
          <Link to="/feed">
            <AiFillHome size={24} />
          </Link>
          <Link to="/explore">
            <AiOutlineCompass size={24} />
          </Link>
          <Link to="/messages">
            <AiOutlineSend size={24} />
          </Link>
          <Link to={`/profile/${user.username}`} className="navbar-profile-link">
            <img
              src={user.profile_pic || "https://via.placeholder.com/32"}
              alt={user.username}
              className="navbar-user-avatar"
            />
          </Link>
          <button onClick={onLogout}>Logout</button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
