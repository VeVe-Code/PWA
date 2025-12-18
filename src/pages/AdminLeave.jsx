import { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { fetchAllLeaves } from "../api/leaveApi";

export default function AdminLeave() {
  const { user } = useAuth();
  const [leaves, setLeaves] = useState([]);

  useEffect(() => {
    if (!user?.id) return;

    fetchAllLeaves(user.id).then(data => {
      // ✅ IMPORTANT FIX
      if (Array.isArray(data)) {
        setLeaves(data);
      } else if (data?.leaves) {
        setLeaves(data.leaves);
      } else {
        setLeaves([]);
      }
    });
  }, [user]);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold">All Leaves</h2>

      {leaves.length === 0 && <p>No leave records</p>}

      {leaves.map(l => (
        <div key={l.id} className="border p-2 mt-2">
          User: {l.userId} | {l.from} → {l.to} | <b>{l.status}</b>
        </div>
      ))}
    </div>
  );
}
