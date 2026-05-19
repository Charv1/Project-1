import React, { useState, useEffect, useContext } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import axios from "axios";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Feed from "./pages/Feed";
import Profile from "./pages/Profile";
import Explore from "./pages/Explore";
import Messages from "./pages/Messages";
import Navbar from "./components/Navbar";
import { NotificationContext } from "./contexts/NotificationContext";
import "./App.css";

const API_BASE = "http://localhost:5000/api";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem("token"));

  useEffect(() => {
    if (token) {
      fetchUser();
    } else {
      setLoading(false);
    }
  }, [token]);

  const { notify } = useContext(NotificationContext);

  const fetchUser = async () => {
    try {
      const response = await axios.get(`${API_BASE}/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUser(response.data);
    } catch (error) {
      console.error("Error fetching user:", error);
      localStorage.removeItem("token");
      notify("Session expired. Please login again.", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (tokenValue, userData) => {
    localStorage.setItem("token", tokenValue);
    setToken(tokenValue);
    setUser(userData);
    notify("Welcome back! Logged in successfully.", "success");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
    notify("You have been logged out.", "info");
  };

  if (loading) {
    return <div className="flex items-center justify-center h-screen bg-white">Loading...</div>;
  }

  return (
    <Router>
      {user ? (
        <div className="min-h-screen bg-white">
          <Navbar user={user} onLogout={handleLogout} />
          <Routes>
            <Route path="/feed" element={<Feed user={user} token={token} />} />
          <Route path="/profile" element={<Navigate to={`/profile/${user.username}`} replace />} />
          <Route
            path="/profile/:username"
            element={<Profile user={user} onUserUpdate={setUser} token={token} />}
          />
          <Route path="/explore" element={<Explore user={user} token={token} />} />
          <Route path="/messages" element={<Messages user={user} token={token} />} />
          <Route path="*" element={<Navigate to="/feed" />} />
          </Routes>
        </div>
      ) : (
        <Routes>
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/register" element={<Register onLogin={handleLogin} />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      )}
    </Router>
  );
}

export default App;