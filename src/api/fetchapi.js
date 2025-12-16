export async function fetchProfile(currentUserId) {
  try {
    const res = await fetch("/api/profile", {
      headers: {
        "Content-Type": "application/json",
        "x-mock-user": currentUserId, // for MirageJS mock
      },
    });

    if (res.status === 401) throw new Error("You are not logged in.");
    if (res.status === 403) throw new Error("Only students can access this page.");
    if (res.status === 404) throw new Error("Profile not found.");

    return await res.json();
  } catch (err) {
    console.error("Failed to fetch profile:", err);
    throw err;
  }
}
