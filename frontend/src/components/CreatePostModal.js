import React, { useState, useContext } from "react";
import { AiOutlineClose } from "react-icons/ai";
import axios from "axios";
import { NotificationContext } from "../contexts/NotificationContext";

const API_BASE = "http://localhost:5000/api";
const EMOJIS = ['😊','🔥','❤️','😂','😍','🎉','💬','✨','🤩','😎'];

function CreatePostModal({ isOpen, onClose, onPostCreated, token }) {
  const [caption, setCaption] = useState("");
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const { notify } = useContext(NotificationContext);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!token) {
      notify("You must be logged in to create a post.", "error");
      return;
    }

    if (!image) {
      notify("Please select an image.", "error");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(
        `${API_BASE}/posts`,
        { caption: caption.trim(), image },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      onPostCreated(response.data);
      setCaption("");
      setImage("");
      onClose();
      notify("Post created successfully!", "success");
    } catch (error) {
      console.error("Error creating post:", error);
      const errorMessage =
        error.response?.data?.error ||
        error.response?.data?.msg ||
        "Error creating post.";
      notify(errorMessage, "error");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h2>Create Post</h2>
          <button onClick={onClose} className="modal-close-btn">
            <AiOutlineClose />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="image">Select Image</label>
            <input
              type="file"
              id="image"
              accept="image/*"
              onChange={handleImageChange}
              required
            />
          </div>

          {image && (
            <div className="form-group">
              <img
                src={image}
                alt="Preview"
                style={{ maxWidth: "100%", maxHeight: "300px", marginBottom: "1rem" }}
              />
            </div>
          )}

          <div className="form-group">
            <label htmlFor="caption">Caption</label>
            <textarea
              id="caption"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Write a caption..."
            />
            <div className="emoji-row">
              {EMOJIS.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  className="emoji-button"
                  onClick={() => setCaption((prev) => prev + emoji)}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>

          <button type="submit" className="btn-submit" disabled={loading}>
            {loading ? "Creating..." : "Create Post"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreatePostModal;
