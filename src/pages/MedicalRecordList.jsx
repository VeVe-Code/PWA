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
    <div>
      <h2>My Medical Records</h2>

      <Link to="/medical-records/new">➕ Add Record</Link>

      <ul>
        {records.map(r => (
          <li key={r.id}>
            <Link to={`/medical-records/${r.id}`}>
              {r.type} | HN: {r.hn}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
