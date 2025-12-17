import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { createMedicalRecord } from "../api/medicalRecordApi";
import { useNavigate } from "react-router-dom";

export default function MedicalRecordCreate() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [type, setType] = useState("");
  const [hn, setHn] = useState("");

  const submit = async e => {
    e.preventDefault();
    await createMedicalRecord(user.id, {
      type,
      hn,
      issueDate: new Date().toISOString().split("T")[0],
    });
    navigate("/medical-records");
  };

  return (
    <form onSubmit={submit}>
      <h2>Create Medical Record</h2>

      <input
        placeholder="Record type (admission-note)"
        value={type}
        onChange={e => setType(e.target.value)}
        required
      />

      <input
        placeholder="HN"
        value={hn}
        onChange={e => setHn(e.target.value)}
      />

      <button type="submit">Save</button>
    </form>
  );
}
