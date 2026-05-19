import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import io from "socket.io-client";
import { AiOutlineSend } from "react-icons/ai";

const API_BASE = "http://localhost:5000/api";
const socket = io("http://localhost:5000");

function Messages({ user, token }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    socket.emit("join", { user_id: user.id });
    console.log("📍 Joined room with user ID:", user.id);

    socket.on("private_message", (msg) => {
      console.log("📨 Received message:", msg);
      setNotifications((prev) => {
        const isIncoming = msg.recipient_id === user.id && msg.sender_id !== user.id;
        if (!isIncoming) return prev;

        const existing = prev.find((item) => item.sender_id === msg.sender_id);
        if (existing) {
          return prev.map((item) =>
            item.sender_id === msg.sender_id
              ? {
                  ...item,
                  unread: item.unread + 1,
                  lastMessage: msg.text,
                  timestamp: msg.timestamp,
                }
              : item
          );
        }
        console.log("✨ Adding new notification from:", msg.sender_name);
        return [
          ...prev,
          {
            sender_id: msg.sender_id,
            username: msg.sender_name || `User ${msg.sender_id}`,
            unread: 1,
            lastMessage: msg.text,
            timestamp: msg.timestamp,
          },
        ];
      });

      setMessages((prev) => [...prev, msg]);
    });

    return () => socket.off("private_message");
  }, [user]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const searchUsers = async (query) => {
    setSearchQuery(query);
    if (query.length < 2) {
      setUsers([]);
      return;
    }

    try {
      const response = await axios.get(`${API_BASE}/users/search?q=${query}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(response.data.users.filter((u) => u.id !== user.id));
    } catch (error) {
      console.error("Error searching users:", error);
    }
  };

  const selectUser = (selectedUser) => {
    setSelectedUser(selectedUser);
    setMessages([]);
    setSearchQuery("");
    setUsers([]);
    setNotifications((prev) => prev.filter((item) => item.sender_id !== selectedUser.id));
  };

  const sendMessage = (e) => {
    e.preventDefault();
    if (!message.trim() || !selectedUser) return;

    const msgData = {
      sender_id: user.id,
      recipient_id: selectedUser.id,
      text: message,
      sender_name: user.username,
      timestamp: new Date().toISOString(),
    };

    console.log("📤 Sending message:", msgData);
    socket.emit("private_message", msgData);
    setMessages([...messages, msgData]);
    setMessage("");
  };

  return (
    <div className="messages-container">
      <div className="chat-list">
        <div style={{ padding: "1rem", borderBottom: "1px solid #dbdbdb" }}>
          <h2 style={{ margin: "0 0 1rem 0", fontSize: "1.2rem" }}>💬 Messages</h2>
          <input
            type="text"
            placeholder="Search users..."
            value={searchQuery}
            onChange={(e) => searchUsers(e.target.value)}
            style={{
              width: "100%",
              padding: "0.75rem",
              border: "1px solid #dbdbdb",
              borderRadius: "20px",
              outline: "none",
              fontSize: "0.9rem",
            }}
          />
        </div>

        {notifications.length > 0 && (
          <div style={{ padding: "0.75rem 1rem", borderBottom: "1px solid #efefef" }}>
            <div style={{ fontWeight: 600, marginBottom: "0.5rem" }}>🔔 New messages</div>
            {notifications.map((item) => (
              <div
                key={item.sender_id}
                onClick={() => selectUser({ id: item.sender_id, username: item.username })}
                style={{
                  padding: "0.75rem",
                  border: "1px solid #e0e0e0",
                  borderRadius: "16px",
                  marginBottom: "0.5rem",
                  cursor: "pointer",
                  background: "#f8fbff",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem" }}>
                  <div>
                    <strong>{item.username}</strong>
                    <div style={{ fontSize: "0.85rem", color: "#555" }}>
                      {item.lastMessage || "New message"}
                    </div>
                  </div>
                  <div style={{ color: "#0a76ff", fontWeight: 700 }}>{item.unread}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {searchQuery && users.length > 0 && (
          <div>
            {users.map((u) => (
              <div
                key={u.id}
                onClick={() => selectUser(u)}
                style={{
                  padding: "0.75rem 1rem",
                  borderBottom: "1px solid #efefef",
                  cursor: "pointer",
                  hoverBackgroundColor: "#f5f5f5",
                  transition: "background-color 0.2s",
                }}
                onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#f5f5f5")}
                onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "white")}
              >
                <img
                  src={u.profile_pic || "https://via.placeholder.com/40"}
                  alt={u.username}
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    marginRight: "0.75rem",
                    objectFit: "cover",
                  }}
                />
                <div style={{ display: "inline-block" }}>
                  <div style={{ fontWeight: "600", color: "#262626" }}>{u.username}</div>
                  <div style={{ fontSize: "0.85rem", color: "#8a8a8a" }}>{u.full_name}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedUser ? (
        <div className="chat-main">
          <div className="chat-header" style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <img
              src={selectedUser.profile_pic || "https://via.placeholder.com/40"}
              alt={selectedUser.username}
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                objectFit: "cover",
              }}
            />
            <div>
              <div style={{ fontWeight: "600" }}>{selectedUser.username}</div>
              <div style={{ fontSize: "0.85rem", color: "#8a8a8a" }}>Active now</div>
            </div>
          </div>

          <div className="chat-messages">
            {messages.length === 0 ? (
              <div style={{ textAlign: "center", color: "#8a8a8a", margin: "auto" }}>
                <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>👋</div>
                <div>Start a conversation with {selectedUser.username}</div>
              </div>
            ) : (
              messages.map((msg, idx) => (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    justifyContent: msg.sender_id === user.id ? "flex-end" : "flex-start",
                    marginBottom: "0.5rem",
                  }}
                >
                  <div
                    className={
                      msg.sender_id === user.id ? "message-sent" : "message-received"
                    }
                  >
                    {msg.text}
                  </div>
                </div>
              ))
            )}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={sendMessage} className="chat-input-form">
            <input
              type="text"
              className="chat-input"
              placeholder="Type a message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <button
              type="submit"
              style={{
                background: "#0095f6",
                color: "white",
                border: "none",
                borderRadius: "50%",
                width: "40px",
                height: "40px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "background-color 0.2s",
              }}
              onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#0080d0")}
              onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#0095f6")}
            >
              <AiOutlineSend size={20} />
            </button>
          </form>
        </div>
      ) : (
        <div className="chat-main" style={{ justifyContent: "center", alignItems: "center" }}>
          <div style={{ color: "#8a8a8a", textAlign: "center" }}>
            <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>💭</div>
            <div style={{ fontSize: "1.1rem" }}>Select a user to start messaging</div>
            <div style={{ fontSize: "0.9rem", marginTop: "0.5rem" }}>Search users above to begin</div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Messages;
