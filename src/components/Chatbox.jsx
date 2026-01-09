import { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";

/* ================= API (UNCHANGED) ================= */

async function fetchChatRooms(userId) {
  const res = await fetch("/api/chats/rooms", {
    headers: { "x-mock-user": userId },
  });
  return res.json();
}

async function fetchMessages(roomId, userId) {
  const res = await fetch(`/api/chats/${roomId}/messages`, {
    headers: { "x-mock-user": userId },
  });
  return res.json();
}

async function sendMessage(roomId, text, userId) {
  const res = await fetch(`/api/chats/${roomId}/messages`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-mock-user": userId },
    body: JSON.stringify({ senderId: userId, content: text }),
  });
  return res.json();
}

/* ================= UI ================= */

export default function ChatPage() {
  const { user } = useAuth();
  const [rooms, setRooms] = useState([]);
  const [activeRoom, setActiveRoom] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    if (user?.id)
      fetchChatRooms(user.id).then(d => setRooms(d.models || d));
  }, [user]);

  useEffect(() => {
    if (activeRoom && user?.id)
      fetchMessages(activeRoom.id, user.id).then(setMessages);
  }, [activeRoom, user]);

  const handleSend = async () => {
    if (!text.trim()) return;
    const msg = await sendMessage(activeRoom.id, text, user.id);
    setMessages(m => [...m, msg]);
    setText("");
  };

  if (!user)
    return (
      <div className="h-screen flex items-center justify-center text-gray-400">
        Please login first
      </div>
    );

  return (
    <div className="h-[90vh] max-w-6xl mx-auto grid grid-cols-[280px_1fr] bg-white rounded-3xl shadow border overflow-hidden">
      
      {/* ROOMS */}
      <aside className="bg-gray-50 border-r">
        <div className="px-6 py-4 text-lg font-semibold">Chats</div>
        <div className="px-3 space-y-1 overflow-y-auto">
          {rooms.map(r => (
            <div
              key={r.id}
              onClick={() => setActiveRoom(r)}
              className={`px-4 py-3 rounded-xl cursor-pointer transition
                ${activeRoom?.id === r.id
                  ? "bg-black text-white"
                  : "hover:bg-gray-100 text-gray-700"}
              `}
            >
              {r.name || "Chat Room"}
            </div>
          ))}
        </div>
      </aside>

      {/* CHAT */}
      <section className="flex flex-col bg-gray-50">
        {!activeRoom ? (
          <div className="flex-1 flex items-center justify-center text-gray-400">
            Select a conversation
          </div>
        ) : (
          <>
            {/* HEADER */}
            <div className="px-6 py-4 bg-white border-b text-lg font-medium">
              {activeRoom.name || "Conversation"}
            </div>

            {/* MESSAGES */}
            <div className="flex-1 px-6 py-4 space-y-3 overflow-y-auto">
              {messages.map(m => {
                const me = m.senderId === user.id;
                return (
                  <div key={m.id} className={`flex ${me ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`px-4 py-2 max-w-sm rounded-2xl text-sm
                        ${me
                          ? "bg-black text-white rounded-br-md"
                          : "bg-white border text-gray-800 rounded-bl-md"}
                      `}
                    >
                      {m.content}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* INPUT */}
            <div className="p-4 bg-white border-t flex gap-3">
              <input
                value={text}
                onChange={e => setText(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleSend()}
                placeholder="Message..."
                className="flex-1 px-4 py-2 rounded-full border focus:outline-none focus:ring-2 focus:ring-black"
              />
              <button
                onClick={handleSend}
                className="px-5 py-2 rounded-full bg-black text-white hover:opacity-90"
              >
                Send
              </button>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
