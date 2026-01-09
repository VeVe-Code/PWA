import { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { fetchMedicalRecords } from "../api/medicalRecordApi";
import { Link } from "react-router-dom";

export default function MedicalRecordList() {
  const { user } = useAuth();
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    fetchMedicalRecords(user.id)
      .then(setRecords)
      .finally(() => setLoading(false));
  }, [user]);

  if (!user) return <p>Please login</p>;
  if (loading) return <p>Loading...</p>;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">
        My Medical Records
      </h2>

      {(user.role === "teacher" || user.role === "admin") && (
        <Link
          to="/MedicalRecord/create"
          className="inline-block mb-4 text-blue-600 font-medium hover:underline"
        >
          ➕ Add Record
        </Link>
      )}

      <ul className="space-y-2">
        {records.map((r) => (
          <li
            key={r.id}
            className="border rounded-lg p-3 hover:bg-gray-50"
          >
            <Link to={`/medical-records/${r.id}`}>
              {r.type} | HN: {r.hn}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
