import { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { fetchPendingLeaves, approveLeave } from "../api/leaveApi";

export default function TeacherLeave() {
  const { user } = useAuth();
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    load();
  }, [user]);

  async function load() {
    setLoading(true);
    const data = await fetchPendingLeaves(user.id);
    setLeaves(data);
    setLoading(false);
  }

  async function action(id, type) {
    await approveLeave(
      {
        leaveRequestId: id,
        action: type,
        comment: "Reviewed",
      },
      user.id
    );
    load();
  }

  if (loading) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Pending Leave Requests</h2>

      {leaves.length === 0 && <p>No pending requests</p>}

      {leaves.map(l => (
        <div key={l.id} className="border p-3 mb-3 rounded">
          <p>
            <b>Date:</b> {l.from} → {l.to}
          </p>
          <p>
            <b>Status:</b> {l.status}
          </p>

          <button
            onClick={() => action(l.id, "approve")}
            className="bg-green-500 text-white px-3 py-1 mr-2 rounded">
            Approve
          </button>

          <button
            onClick={() => action(l.id, "reject")}
            className="bg-red-500 text-white px-3 py-1 rounded">
            Reject
          </button>
        </div>
      ))}
    </div>
  );
}
