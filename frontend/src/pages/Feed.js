import React, { useState, useEffect } from "react";
import { AiOutlinePlus } from "react-icons/ai";
import axios from "axios";
import PostCard from "../components/PostCard";
import CreatePostModal from "../components/CreatePostModal";

const API_BASE = "http://localhost:5000/api";

function Feed({ user, token }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchPosts();
  }, [page, token]);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_BASE}/posts?page=${page}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPosts((prevPosts) =>
        page === 1 ? response.data.posts : [...prevPosts, ...response.data.posts]
      );
    } catch (error) {
      console.error("Error fetching posts:", error);
    } finally {
      setLoading(false);
    }
  };

  const handlePostCreated = (newPost) => {
    setPosts((prevPosts) => [newPost, ...prevPosts]);
  };

  const handlePostDeleted = (postId) => {
    setPosts(posts.filter((p) => p.id !== postId));
  };

  return (
    <div className="feed-container">
      <div style={{ marginBottom: "2rem", display: "flex", justifyContent: "center" }}>
        <button
          onClick={() => setIsModalOpen(true)}
          style={{
            padding: "0.75rem 2rem",
            background: "linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)",
            color: "white",
            border: "none",
            borderRadius: "24px",
            cursor: "pointer",
            fontWeight: "600",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            fontSize: "1rem",
            boxShadow: "0 4px 15px rgba(0, 0, 0, 0.2)",
            transition: "transform 0.2s, box-shadow 0.2s",
          }}
          onMouseOver={(e) => {
            e.target.style.transform = "translateY(-2px)";
            e.target.style.boxShadow = "0 6px 20px rgba(0, 0, 0, 0.3)";
          }}
          onMouseOut={(e) => {
            e.target.style.transform = "translateY(0)";
            e.target.style.boxShadow = "0 4px 15px rgba(0, 0, 0, 0.2)";
          }}
        >
          <AiOutlinePlus size={20} /> Create Post
        </button>
      </div>

      <CreatePostModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onPostCreated={handlePostCreated}
        token={token}
      />

      {loading && page === 1 ? (
        <div style={{ textAlign: "center", padding: "2rem", color: "#8a8a8a" }}>
          <div style={{ fontSize: "1.2rem", marginBottom: "1rem" }}>📸 Loading posts...</div>
        </div>
      ) : posts.length === 0 ? (
        <div style={{ textAlign: "center", padding: "4rem 2rem", color: "#8a8a8a" }}>
          <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>📭</div>
          <div style={{ fontSize: "1.1rem" }}>No posts yet</div>
          <div style={{ marginTop: "0.5rem", fontSize: "0.95rem" }}>Start by creating one!</div>
        </div>
      ) : (
        <>
          {posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              user={user}
              onDelete={handlePostDeleted}
              token={token}
            />
          ))}
          {posts.length >= 10 && (
            <div style={{ textAlign: "center", margin: "2rem 0" }}>
              <button
                onClick={() => setPage(page + 1)}
                style={{
                  padding: "0.75rem 2rem",
                  background: "#f0f0f0",
                  color: "#262626",
                  border: "1px solid #dbdbdb",
                  borderRadius: "24px",
                  cursor: "pointer",
                  fontWeight: "600",
                }}
              >
                Load More
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Feed;
