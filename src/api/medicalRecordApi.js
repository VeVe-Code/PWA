export async function fetchMedicalRecords(userId) {
  const res = await fetch("/api/medical-records", {
    headers: {
      "Content-Type": "application/json",
      "x-mock-user": userId,
    },
  });

  if (!res.ok) throw new Error("Failed to load medical records");
  return res.json();
}

export async function createMedicalRecord(userId, data) {
  const res = await fetch("/api/medical-records", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-mock-user": userId,
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("Failed to create record");
  return res.json();
}

export async function fetchMedicalRecordById(userId, id) {
  const res = await fetch(`/api/medical-records/items/${id}`, {
    headers: {
      "x-mock-user": userId,
    },
  });

  if (!res.ok) throw new Error("Record not found");
  return res.json();
}
