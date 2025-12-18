import { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { createLeave, fetchMyLeaves } from "../api/leaveApi";

export default function StudentLeave() {
  const { user } = useAuth();
  const [leaves, setLeaves] = useState([]);
  const [form, setForm] = useState({ from: "", to: "", reason: "" });

  useEffect(() => {
    fetchMyLeaves(user.id).then(setLeaves);
  }, [user.id]);

  const submit = async () => {
    await createLeave(form, user.id);
    setForm({ from: "", to: "", reason: "" });
    setLeaves(await fetchMyLeaves(user.id));
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Apply Leave</h2>

      <input type="date" value={form.from}
        onChange={e => setForm({ ...form, from: e.target.value })} />
      <input type="date" value={form.to}
        onChange={e => setForm({ ...form, to: e.target.value })} />
      <input placeholder="Reason" value={form.reason}
        onChange={e => setForm({ ...form, reason: e.target.value })} />

      <button onClick={submit}
        className="bg-blue-500 text-white px-4 py-2 ml-2">
        Submit
      </button>

      <h3 className="mt-6 font-semibold">My Leaves</h3>
      {leaves.map(l => (
        <div key={l.id} className="border p-2 mt-2">
          {l.from} → {l.to} | <b>{l.status}</b>
        </div>
      ))}
    </div>
  );
}
