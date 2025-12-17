import { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";

/* =========================
   API FUNCTIONS
========================= */

// Get all chat rooms
async function fetchChatRooms(userId) {
  const res = await fetch("/api/chats/rooms", {
    headers: {
      "Content-Type": "application/json",
      "x-mock-user": userId,
    },
  });
  return await res.json();
}

// Get messages in a room
async function fetchMessages(roomId, userId) {
  const res = await fetch(`/api/chats/${roomId}/messages`, {
    headers: {
      "Content-Type": "application/json",
      "x-mock-user": userId,
    },
  });
  return await res.json();
}

// Send message
async function sendMessage(roomId, text, userId) {
  const res = await fetch(`/api/chats/${roomId}/messages`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-mock-user": userId,
    },
    body: JSON.stringify({
      senderId: userId,
      content: text, // ✅ FIX HERE
    }),
  });

  return await res.json();
}
/* =========================
   UI COMPONENT
========================= */

export default function ChatPage() {
  const { user } = useAuth();

  const [rooms, setRooms] = useState([]);
  const [activeRoom, setActiveRoom] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  // Load chat rooms
  useEffect(() => {
    if (!user?.id) return;

    fetchChatRooms(user.id).then(data => {
      setRooms(data.models || data);
    });
  }, [user]);

  // Load messages when room changes
  useEffect(() => {
    if (!activeRoom || !user?.id) return;

    fetchMessages(activeRoom.id, user.id).then(setMessages);
  }, [activeRoom, user]);

  // Send message
  const handleSend = async () => {
    if (!text.trim()) return;

    const msg = await sendMessage(activeRoom.id, text, user.id);
    setMessages(prev => [...prev, msg]);
    setText("");
  };

  if (!user) return <p>⚠ Please login first</p>;

  return (
    <div style={{ display: "flex", height: "80vh" }}>
      {/* LEFT: ROOMS */}
      <div style={{ width: 250, borderRight: "1px solid #ddd", padding: 12 }}>
        <h3>💬 Chats</h3>

        {Array.isArray(rooms) && rooms.map(r => (
          <div
            key={r.id}
            onClick={() => setActiveRoom(r)}
            style={{
              padding: 10,
              marginBottom: 6,
              cursor: "pointer",
              background:
                activeRoom?.id === r.id ? "#eef" : "#f9f9f9",
              borderRadius: 4,
            }}
          >
            {r.name || "Chat Room"}
          </div>
        ))}
      </div>

      {/* RIGHT: MESSAGES */}
      <div style={{ flex: 1, padding: 12, display: "flex", flexDirection: "column" }}>
        {!activeRoom ? (
          <p>Select a chat room</p>
        ) : (
          <>
            <h3>{activeRoom.name || "Conversation"}</h3>

            {/* MESSAGE LIST */}
            <div style={{ flex: 1, overflowY: "auto", marginBottom: 10 }}>
              {messages.map(m => (
                <div
                  key={m.id}
                  style={{
                    textAlign:
                      m.senderId === user.id ? "right" : "left",
                    marginBottom: 6,
                  }}
                >
                  <span
                    style={{
                      display: "inline-block",
                      padding: "6px 10px",
                      borderRadius: 12,
                      background:
                        m.senderId === user.id ? "#cce5ff" : "#eee",
                    }}
                  >
                    {m.content}
                  </span>
                </div>
              ))}
            </div>

            {/* INPUT */}
            <div style={{ display: "flex", gap: 6 }}>
              <input
                value={text}
                onChange={e => setText(e.target.value)}
                style={{ flex: 1, padding: 8 }}
                placeholder="Type a message..."
              />
              <button onClick={handleSend}>Send</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
