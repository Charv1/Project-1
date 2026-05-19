import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API_BASE = "http://localhost:5000/api";

function Explore({ token }) {
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchAllPosts();
  }, []);

  useEffect(() => {
    if (searchQuery.length > 1) {
      searchUsers();
    } else {
      setUsers([]);
    }
  }, [searchQuery]);

  const fetchAllPosts = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_BASE}/posts?page=1`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPosts(response.data.posts);
    } catch (error) {
      console.error("Error fetching posts:", error);
    } finally {
      setLoading(false);
    }
  };

  const searchUsers = async () => {
    try {
      const response = await axios.get(
        `${API_BASE}/users/search?q=${searchQuery}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setUsers(response.data.users);
    } catch (error) {
      console.error("Error searching users:", error);
    }
  };

  return (
    <div className="explore-container">
      <div className="explore-search">
        <input
          type="text"
          placeholder="🔍 Search for users..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {searchQuery && users.length > 0 ? (
        <div>
          <h2 style={{ marginBottom: "1.5rem", fontSize: "1rem", fontWeight: "600" }}>
            👥 Search Results
          </h2>
          <div className="explore-grid">
            {users.map((user) => (
              <div
                key={user.id}
                className="explore-card"
                onClick={() => navigate(`/profile/${user.username}`)}
              >
                <img
                  src={user.profile_pic || "https://via.placeholder.com/250"}
                  alt={user.username}
                  className="explore-card-image"
                />
                <div className="explore-card-info">
                  <div className="explore-card-user">
                    <img
                      src={user.profile_pic || "https://via.placeholder.com/40"}
                      alt={user.username}
                      className="explore-card-avatar"
                    />
                    <div>
                      <div style={{ fontWeight: "600" }}>{user.username}</div>
                      <div style={{ fontSize: "0.85rem", color: "#8a8a8a" }}>
                        {user.full_name}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : !searchQuery ? (
        <div>
          <h2 style={{ marginBottom: "1.5rem", fontSize: "1rem", fontWeight: "600" }}>
            🔥 Discover Posts
          </h2>
          {loading ? (
            <div style={{ textAlign: "center", padding: "2rem", color: "#8a8a8a" }}>
              Loading amazing posts...
            </div>
          ) : posts.length === 0 ? (
            <div style={{ textAlign: "center", padding: "4rem 2rem", color: "#8a8a8a" }}>
              <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>📭</div>
              <div>No posts to discover yet</div>
            </div>
          ) : (
            <div className="explore-grid">
              {posts.map((post) => (
                <div
                  key={post.id}
                  className="explore-card"
                  onClick={() => navigate(`/profile/${post.user.username}`)}
                >
                  <img src={post.image} alt={post.caption} className="explore-card-image" />
                  <div className="explore-card-info">
                    <div className="explore-card-user">
                      <img
                        src={post.user.profile_pic || "https://via.placeholder.com/40"}
                        alt={post.user.username}
                        className="explore-card-avatar"
                      />
                      <div>
                        <div style={{ fontWeight: "600" }}>{post.user.username}</div>
                        <div style={{ fontSize: "0.85rem", color: "#8a8a8a" }}>
                          ❤️ {post.likes_count} 💬 {post.comments_count}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div style={{ textAlign: "center", padding: "4rem 2rem", color: "#8a8a8a" }}>
          <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>🔎</div>
          <div>No users found</div>
          <div style={{ fontSize: "0.9rem", marginTop: "0.5rem" }}>Try searching for another username</div>
        </div>
      )}
    </div>
  );
}

export default Explore;
