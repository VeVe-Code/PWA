import React, { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";

export default function UserProfile() {
  const [profile, setProfile] = useState(null);
  const { user } = useAuth();      

  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch("/api/profile", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(res => res.json())
      .then(data => setProfile(data))
      .catch(() => setProfile(null));
  }, []);

  if (!user) return <div className="p-6 text-gray-600">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center pt-20 px-4">
      <div className="bg-white shadow-md p-8 rounded-lg max-w-md w-full">
        <h1 className="text-2xl font-bold mb-4 text-gray-800">My Profile</h1>

        <div className="space-y-3 text-gray-700">
          <p><span className="font-semibold">Full Name:</span> {user.name}</p>
          <p><span className="font-semibold">Bio:</span> {user.bio}</p>
          <p><span className="font-semibold">User ID:</span> {user.userId}</p>
        </div>
      </div>
    </div>
  );
}
