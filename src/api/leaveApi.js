// ---------- LEAVE API ----------

export async function createLeave(data, userId) {
  const res = await fetch("/api/leave", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-mock-user": userId,
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("Failed to create leave");
  return res.json();
}

export async function fetchMyLeaves(userId) {
  const res = await fetch("/api/leave/my-leaves", {
    headers: { "x-mock-user": userId },
  });

  if (!res.ok) throw new Error("Failed to fetch my leaves");
  return res.json();
}

export async function fetchPendingLeaves(userId) {
  const res = await fetch("/api/leave/pending-approvals", {
    headers: { "x-mock-user": userId },
  });

  if (!res.ok) throw new Error("Failed to fetch pending approvals");
  return res.json();
}

export async function approveLeave(data, userId) {
  const res = await fetch("/api/leave/approve", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-mock-user": userId,
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("Approve failed");
  return res.json();
}

export async function fetchAllLeaves(userId) {
  const res = await fetch("/api/leave", {
    headers: { "x-mock-user": userId },
  });

  if (!res.ok) throw new Error("Admin fetch failed");
  return res.json();
}
