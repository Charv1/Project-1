import React, { useState, useContext } from "react";
import { AiOutlineHeart, AiFillHeart, AiOutlineComment, AiOutlineDelete } from "react-icons/ai";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { NotificationContext } from "../contexts/NotificationContext";

const API_BASE = "http://localhost:5000/api";
const EMOJIS = ['😊','🔥','❤️','😂','😍','🎉','💬','✨','🤩','😎'];

function PostCard({ post, user, onDelete, token }) {
  const [liked, setLiked] = useState(post.user_liked);
  const [likesCount, setLikesCount] = useState(post.likes_count);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);
  const [showComments, setShowComments] = useState(false);
  const [loadingComments, setLoadingComments] = useState(false);
  const navigate = useNavigate();

  const { notify } = useContext(NotificationContext);

  const handleLike = async () => {
    try {
      const response = await axios.post(
        `${API_BASE}/posts/${post.id}/like`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setLiked(!liked);
      setLikesCount(response.data.likes_count);
      notify(`Post ${liked ? "unliked" : "liked"}!`, "success");
    } catch (error) {
      console.error("Error liking post:", error);
      notify("Unable to update like. Please try again.", "error");
    }
  };

  const handleLoadComments = async () => {
    if (showComments) {
      setShowComments(false);
      return;
    }

    setLoadingComments(true);
    try {
      const response = await axios.get(
        `${API_BASE}/posts/${post.id}/comments`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setComments(response.data);
      setShowComments(true);
    } catch (error) {
      console.error("Error loading comments:", error);
      notify("Unable to load comments right now.", "error");
    } finally {
      setLoadingComments(false);
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;

    try {
      const response = await axios.post(
        `${API_BASE}/posts/${post.id}/comments`,
        { text: comment },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setComments([...comments, response.data]);
      setComment("");
    } catch (error) {
      console.error("Error adding comment:", error);
      notify("Comment failed, please try again.", "error");
    }
  };

  const handleDelete = async () => {
    if (post.user.id === user.id) {
      if (window.confirm("Delete this post?")) {
        try {
          await axios.delete(`${API_BASE}/posts/${post.id}`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          onDelete(post.id);
          notify("Post deleted.", "info");
        } catch (error) {
          console.error("Error deleting post:", error);
          notify("Error deleting post.", "error");
        }
      }
    }
  };

  return (
    <div className="post">
      <div className="post-header">
        <div
          className="post-author"
          onClick={() => navigate(`/profile/${post.user.username}`)}
        >
          <img
            src={post.user.profile_pic || "https://via.placeholder.com/40"}
            alt={post.user.username}
            className="post-author-avatar"
          />
          <div className="post-author-info">
            <h3>{post.user.username}</h3>
            <div className="post-author-meta">
              <span>ID {post.user.id}</span>
              <span>· {new Date(post.created_at).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
        {post.user.id === user.id && (
          <button onClick={handleDelete} className="post-action-btn">
            <AiOutlineDelete />
          </button>
        )}
      </div>

      <img src={post.image} alt="Post" className="post-image" />

      <div className="post-actions">
        <button
          onClick={handleLike}
          className={`post-action-btn ${liked ? "liked" : ""}`}
        >
          {liked ? <AiFillHeart /> : <AiOutlineHeart />}
        </button>
        <button onClick={handleLoadComments} className="post-action-btn">
          <AiOutlineComment />
        </button>
      </div>

      <div className="post-stats">{likesCount} {likesCount === 1 ? "like" : "likes"}</div>

      {post.caption && (
        <div className="post-caption">
          <strong>{post.user.username}</strong>
          {post.caption}
        </div>
      )}

      {showComments && (
        <div className="post-comments">
          {comments.length === 0 ? (
            <div style={{ textAlign: "center", color: "#8a8a8a", padding: "1rem 0" }}>
              No comments yet
            </div>
          ) : (
            comments.map((c) => (
              <div key={c.id} className="comment">
                <span
                  className="comment-author"
                  onClick={() => navigate(`/profile/${c.user.username}`)}
                >
                  {c.user.username}
                </span>
                <span className="comment-text">{c.text}</span>
              </div>
            ))
          )}
        </div>
      )}

      <form onSubmit={handleAddComment} className="comment-form">
        <input
          type="text"
          placeholder="Add a comment..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="comment-input"
        />
        <button type="submit" className="comment-submit">
          Post
        </button>
      </form>
      <div className="emoji-row comment-emoji-row">
        {EMOJIS.map((emoji) => (
          <button
            key={emoji}
            type="button"
            className="emoji-button"
            onClick={() => setComment((prev) => prev + emoji)}
          >
            {emoji}
          </button>
        ))}
      </div>
    </div>
  );
}

export default PostCard;
