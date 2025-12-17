import { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import axios from "axios";

/* =========================
   API FUNCTIONS
========================= */

// GET notifications
async function fetchNotifications(currentUserId) {
  const res = await fetch("/api/notifications", {
    headers: {
      "Content-Type": "application/json",
      "x-mock-user": currentUserId, // Mirage auth
    },
  });

  if (!res.ok) {
    throw new Error("Failed to load notifications");
  }

  return await res.json(); // { notifications, total, unreadCount }
}

// POST mark notification as read
async function markAsRead(notificationId, currentUserId) {
  await axios.post(
    "/api/notifications",
    {
      notificationIds: [notificationId], // IMPORTANT
    },
    {
      headers: {
        "Content-Type": "application/json",
        "x-mock-user": currentUserId,
      },
    }
  );
}

// POST mark ALL as read
async function markAllAsRead(currentUserId) {
  await axios.post(
    "/api/notifications",
    { markAll: true },
    {
      headers: {
        "Content-Type": "application/json",
        "x-mock-user": currentUserId,
      },
    }
  );
}

/* =========================
   UI COMPONENT
========================= */

export default function Notifications() {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load notifications
  useEffect(() => {
    if (!user?.id) return;

    fetchNotifications(user.id)
      .then(data => {
        setNotifications(data.notifications || []);
        setUnreadCount(data.unreadCount || 0);
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [user]);

  // Mark one as read
  const handleRead = async (id) => {
    try {
      await markAsRead(id, user.id);
      setNotifications(prev =>
        prev.map(n =>
          n.id === id ? { ...n, unread: false } : n
        )
      );
      setUnreadCount(c => Math.max(c - 1, 0));
    } catch (err) {
      alert(err.message);
    }
  };

  // Mark all as read
  const handleReadAll = async () => {
    try {
      await markAllAsRead(user.id);
      setNotifications(prev =>
        prev.map(n => ({ ...n, unread: false }))
      );
      setUnreadCount(0);
    } catch (err) {
      alert(err.message);
    }
  };

  if (!user) return <p>⚠ Please login first.</p>;
  if (loading) return <p>Loading notifications...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div style={{ padding: 24, maxWidth: 600 }}>
      <h2>🔔 Notifications ({unreadCount} unread)</h2>

      {notifications.length > 0 && unreadCount > 0 && (
        <button onClick={handleReadAll} style={{ marginBottom: 12 }}>
          Mark all as read
        </button>
      )}

      {notifications.length === 0 && (
        <p>No notifications yet.</p>
      )}

      {notifications.map(n => (
        <div
          key={n.id}
          style={{
            border: "1px solid #ddd",
            borderRadius: 6,
            padding: 12,
            marginBottom: 12,
            backgroundColor: n.unread ? "#fff9db" : "#f7f7f7",
          }}
        >
          <h4 style={{ margin: "0 0 6px 0" }}>{n.title}</h4>
          <p style={{ margin: "0 0 10px 0" }}>{n.message}</p>

          {n.unread && (
            <button onClick={() => handleRead(n.id)}>
              Mark as read
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
