import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { fetchMedicalRecordById } from "../api/medicalRecordApi";

export default function MedicalRecordDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [record, setRecord] = useState(null);

  useEffect(() => {
    fetchMedicalRecordById(user.id, id).then(setRecord);
  }, [id, user]);

  if (!record) return <p>Loading...</p>;

  return (
    <div>
      <h2>Medical Record Detail</h2>
      <p>Type: {record.type}</p>
      <p>HN: {record.hn}</p>
      <p>Date: {record.issueDate}</p>
      <p>Status: {record.sealed ? "Sealed" : "Editable"}</p>
    </div>
  );
}
