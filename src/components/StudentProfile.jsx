import React, { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";

export default function UserProfile() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!user?.id) {
      setLoading(false);
      return;
    }

    fetch("/api/profile", {
      headers: {
        "x-mock-user": user.id, // ✅ CORRECT
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(setProfile)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [user]);

  if (!user) return <div className="p-6 text-gray-600">Loading user info...</div>;
  if (loading) return <div className="p-6 text-gray-600">Loading profile...</div>;
  if (error) return <div className="p-6 text-red-600">{error}</div>;

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center pt-20 px-4">
      <div className="bg-white shadow-md p-8 rounded-lg max-w-md w-full">
        <h1 className="text-2xl font-bold mb-4 text-gray-800">My Profile</h1>

        <div className="space-y-3 text-gray-700">
          <p><b>Name:</b> {profile.preferredDisplayName || profile.name}</p>
          <p><b>Bio:</b> {profile.bio || "-"}</p>
          <p><b>User ID:</b> {profile.userId}</p>
        </div>
      </div>
    </div>
  );
}
