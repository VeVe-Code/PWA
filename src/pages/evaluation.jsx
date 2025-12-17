import React, { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext"; 
import { fetchProfile } from "../api/fetchapi";

// API function
async function getEvaluationForms() {
  const res = await fetch("/api/evaluation-forms");
  if (!res.ok) throw new Error("Failed to fetch evaluation forms");
  return await res.json();
}

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [profile, setProfile] = useState(null);
  const [forms, setForms] = useState([]);
  const [loadingProfile, setLoadingProfile] = useState(false);
  const [loadingForms, setLoadingForms] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) return;

    setLoadingProfile(true);
    fetchProfile(user.id)
      .then(setProfile)
      .catch(err => setError(err.message))
      .finally(() => setLoadingProfile(false));

    setLoadingForms(true);
    getEvaluationForms()
      .then(data => setForms(data.evaluationForms || []))
      .catch(err => setError(err.message))
      .finally(() => setLoadingForms(false));
  }, [user]);

  if (!user) return <p className="text-center mt-10 text-red-500">Please log in first.</p>;

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Welcome, {user.id}</h1>
        <button
          onClick={logout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>

      {/* Profile Card */}
      <div className="bg-white p-6 rounded shadow mb-8">
        <h2 className="text-xl font-semibold mb-4">Profile</h2>
        {loadingProfile ? (
          <p>Loading profile...</p>
        ) : profile ? (
          <pre className="bg-gray-100 p-4 rounded">{JSON.stringify(profile, null, 2)}</pre>
        ) : (
          <p>No profile found</p>
        )}
      </div>

      {/* Evaluation Forms */}
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-xl font-semibold mb-4">Evaluation Forms</h2>
        {loadingForms ? (
          <p>Loading forms...</p>
        ) : forms.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {forms.map(f => (
              <div key={f.id} className="border p-4 rounded hover:shadow-lg transition bg-gray-50">
                <h3 className="font-bold text-gray-700">{f.title}</h3>
                <p className="text-sm text-gray-500">{f.type}</p>
              </div>
            ))}
          </div>
        ) : (
          <p>No forms found</p>
        )}
      </div>

      {error && <p className="text-red-500 mt-4">{error}</p>}
    </div>
  );
}
