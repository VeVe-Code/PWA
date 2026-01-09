import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { createMedicalRecord } from "../api/medicalRecordApi";
import { useNavigate } from "react-router-dom";

export default function MedicalRecordCreate() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [type, setType] = useState("");
  const [hn, setHn] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    await createMedicalRecord(user.id, {
      type,
      hn,
      issueDate: new Date().toISOString().split("T")[0],
    });
    navigate("/MedicalRecord");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <form
        onSubmit={submit}
        className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 space-y-5"
      >
        <h2 className="text-2xl font-semibold text-gray-800 text-center">
          Create Medical Record
        </h2>

        {/* Record Type */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Record Type
          </label>
          <input
            placeholder="admission-note"
            value={type}
            onChange={(e) => setType(e.target.value)}
            required
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        {/* HN */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Hospital Number (HN)
          </label>
          <input
            placeholder="HN"
            value={hn}
            onChange={(e) => setHn(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition"
          >
            Save Record
          </button>

          <button
            type="button"
            onClick={() => navigate("/medical-records")}
            className="flex-1 border border-gray-300 py-2 rounded-lg font-medium hover:bg-gray-100 transition"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
