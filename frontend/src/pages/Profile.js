import React, { useState, useEffect, useContext } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { NotificationContext } from "../contexts/NotificationContext";

const API_BASE = "http://localhost:5000/api";

function Profile({ user, onUserUpdate, token }) {
  const { username } = useParams();
  const [profile, setProfile] = useState(null);
  const [isFollowing, setIsFollowing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [newProfilePic, setNewProfilePic] = useState("");
  const [fullNameInput, setFullNameInput] = useState("");
  const [bioInput, setBioInput] = useState("");
  const [updateError, setUpdateError] = useState("");
  const [updateLoading, setUpdateLoading] = useState(false);
  const { notify } = useContext(NotificationContext);

  useEffect(() => {
    fetchProfile();
  }, [username]);

  useEffect(() => {
    if (profile) {
      setNewProfilePic(profile.user.profile_pic || "");
      setFullNameInput(profile.user.full_name || "");
      setBioInput(profile.user.bio || "");
    }
  }, [profile]);

  const fetchProfile = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_BASE}/users/${username}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProfile(response.data);
      setIsFollowing(response.data.is_following || false);
    } catch (error) {
      console.error("Error fetching profile:", error);
      notify("Unable to load profile. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleFollow = async () => {
    if (!profile) return;
    try {
      const response = await axios.post(
        `${API_BASE}/users/${profile.user.id}/follow`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setIsFollowing(response.data.following);
      notify(
        response.data.following ? "You are now following this user." : "You unfollowed this user.",
        response.data.following ? "success" : "info"
      );
    } catch (error) {
      console.error("Error following user:", error);
      notify(
        error.response?.data?.error || "Failed to follow",
        "error"
      );
    }
  };

  if (loading) {
    return (
      <div className="profile-container" style={{ textAlign: "center", padding: "4rem 2rem" }}>
        <div style={{ fontSize: "1.2rem", color: "#8a8a8a" }}>Loading profile...</div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="profile-container" style={{ textAlign: "center", padding: "4rem 2rem" }}>
        <div style={{ fontSize: "1.2rem", color: "#8a8a8a" }}>User not found</div>
      </div>
    );
  }

  const isOwnProfile = user.username === profile.user.username;

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setUpdateError("");
    setUpdateLoading(true);
    try {
      const response = await axios.put(
        `${API_BASE}/users/me`,
        {
          profile_pic: newProfilePic,
          full_name: fullNameInput,
          bio: bioInput,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setIsEditing(false);
      setProfile((prev) => ({
        ...prev,
        user: response.data,
      }));
      if (onUserUpdate) {
        onUserUpdate(response.data);
      }
      notify("Profile updated successfully.", "success");
    } catch (error) {
      const message =
        error.response?.data?.error ||
        error.response?.data?.msg ||
        "Failed to update profile";
      setUpdateError(message);
      notify(message, "error");
    } finally {
      setUpdateLoading(false);
    }
  };

  return (
    <div className="profile-container">
      <div className="profile-header">
        <div className="profile-avatar">
          <img
            src={profile.user.profile_pic || "https://via.placeholder.com/150"}
            alt={profile.user.username}
          />
        </div>

        <div className="profile-info">
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem", flexWrap: "wrap" }}>
            <h1 style={{ margin: 0 }}>{profile.user.username}</h1>
            <span className="profile-user-id">ID {profile.user.id}</span>
            {!isOwnProfile ? (
              <button
                onClick={handleFollow}
                className={isFollowing ? "btn-unfollow" : "btn-follow"}
              >
                {isFollowing ? "Following" : "Follow"}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setIsEditing((value) => !value)}
                className="btn-follow"
              >
                {isEditing ? "Cancel" : "Edit Profile"}
              </button>
            )}
          </div>

          <div className="profile-stats">
            <div className="profile-stat">
              <div className="profile-stat-number">{profile.posts.length}</div>
              <div className="profile-stat-label">Posts</div>
            </div>
            <div className="profile-stat">
              <div className="profile-stat-number">{profile.followers_count}</div>
              <div className="profile-stat-label">Followers</div>
            </div>
            <div className="profile-stat">
              <div className="profile-stat-number">{profile.following_count}</div>
              <div className="profile-stat-label">Following</div>
            </div>
          </div>

          {profile.user.full_name && <div className="profile-bio"><strong>{profile.user.full_name}</strong></div>}
          {profile.user.bio && <div className="profile-bio">{profile.user.bio}</div>}

          {isEditing && (
            <form onSubmit={handleUpdateProfile} className="profile-edit-form">
              <div className="form-group">
                <label htmlFor="newProfilePic">Profile Picture</label>
                <input
                  id="newProfilePic"
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (!file) return;
                    const reader = new FileReader();
                    reader.onloadend = () => {
                      setNewProfilePic(reader.result);
                    };
                    reader.readAsDataURL(file);
                  }}
                />
              </div>
              {newProfilePic && (
                <div className="form-group" style={{ textAlign: 'center' }}>
                  <img
                    src={newProfilePic}
                    alt="New profile"
                    style={{ width: '96px', height: '96px', borderRadius: '50%', objectFit: 'cover', margin: '0 auto' }}
                  />
                </div>
              )}
              <div className="form-group">
                <label htmlFor="fullNameInput">Full Name</label>
                <input
                  id="fullNameInput"
                  type="text"
                  value={fullNameInput}
                  onChange={(e) => setFullNameInput(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label htmlFor="bioInput">Bio</label>
                <textarea
                  id="bioInput"
                  value={bioInput}
                  onChange={(e) => setBioInput(e.target.value)}
                />
              </div>
              {updateError && <div style={{ color: 'red', marginBottom: '1rem' }}>{updateError}</div>}
              <button type="submit" className="btn-submit" disabled={updateLoading}>
                {updateLoading ? 'Saving...' : 'Save Profile'}
              </button>
            </form>
          )}
        </div>
      </div>

      <div style={{ marginTop: "2rem", borderTop: "1px solid #dbdbdb", paddingTop: "2rem" }}>
        <h2 style={{ marginBottom: "1.5rem", fontSize: "1rem", fontWeight: "600", color: "#262626" }}>
          📸 POSTS
        </h2>

        {profile.posts.length === 0 ? (
          <div style={{ textAlign: "center", padding: "2rem", color: "#8a8a8a" }}>
            No posts yet
          </div>
        ) : (
          <div className="gallery">
            {profile.posts.map((post) => (
              <div key={post.id} className="gallery-item">
                <img src={post.image} alt={post.caption} />
                <div style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: "rgba(0,0,0,0.5)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  opacity: 0,
                  transition: "opacity 0.2s",
                }}>
                  <div style={{ color: "white", textAlign: "center" }}>
                    <div style={{ fontSize: "1.5rem", fontWeight: "600" }}>❤️ {post.likes_count}</div>
                    <div style={{ fontSize: "0.9rem", marginTop: "0.5rem" }}>💬 {post.comments_count}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Profile;
