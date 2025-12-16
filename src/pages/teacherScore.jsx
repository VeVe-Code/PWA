import { useEffect, useState } from "react";
import axios from "axios";

export default function TeacherScore() {
  const [students, setStudents] = useState([]);
  const [scores, setScores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    studentId: "",
    year: 2025,
    level: "3",
    teacherScore: ""
  });

  // ================================
  // Load students
  // ================================
  const fetchStudents = async () => {
    try {
      const res = await axios.get("/api/teacher/students", {
        headers: {
          "x-mock-user": "u2"
        }
      });

      setStudents(res.data.students || []);
    } catch (err) {
      setMessage("❌ Failed to load students");
    } finally {
      setLoading(false);
    }
  };

  // ================================
  // Load scores
  // ================================
const fetchScores = async () => {
  try {
    const res = await axios.get("/api/scores/my-students", {
      headers: {
        "x-mock-user": "u2"
      }
    });

    setScores(res.data.scores || []);
  } catch (err) {
    console.error("Failed to load scores", err);
  }
};

  // ================================
  // On page load
  // ================================
  useEffect(() => {
    fetchStudents();
    fetchScores();
  }, []);

  // ================================
  // Form change
  // ================================
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ================================
  // Submit score
  // ================================
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      await axios.post(
        "/api/scores/students",
        {
          studentId: form.studentId,
          year: Number(form.year),
          level: form.level,
          teacherScore: Number(form.teacherScore)
        },
        {
          headers: {
            "x-mock-user": "u2"
          }
        }
      );

      setMessage("✅ Score saved");
      setForm({ ...form, teacherScore: "" });
      fetchScores(); // refresh list
    } catch (err) {
      setMessage(err.response?.data?.error || "❌ Failed to save score");
    }
  };

  return (
    <div style={styles.container}>
      <h2>Teacher – Score Student</h2>

      {loading ? (
        <p>Loading students...</p>
      ) : (
        <form onSubmit={handleSubmit} style={styles.form}>
          <label>Student</label>
          <select
            name="studentId"
            value={form.studentId}
            onChange={handleChange}
            required
          >
            <option value="">-- Select Student --</option>
            {students.length === 0 ? (
              <option disabled>No students found</option>
            ) : (
              students.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.course})
                </option>
              ))
            )}
          </select>

          <label>Year</label>
          <input
            type="number"
            name="year"
            value={form.year}
            onChange={handleChange}
          />

          <label>Level</label>
          <select
            name="level"
            value={form.level}
            onChange={handleChange}
          >
            <option value="1">Level 1</option>
            <option value="2">Level 2</option>
            <option value="3">Level 3</option>
          </select>

          <label>Score (0–100)</label>
          <input
            type="number"
            name="teacherScore"
            value={form.teacherScore}
            onChange={handleChange}
            min="0"
            max="100"
            required
          />

          <button type="submit">Save Score</button>
        </form>
      )}

      {message && <p>{message}</p>}

      <hr />

      {/* ================================
          Score List
      ================================= */}
      <h3>Score List</h3>

      {scores.length === 0 ? (
        <p>No scores yet</p>
      ) : (
        <table style={styles.table}>
          <thead>
            <tr>
              <th>Student</th>
              <th>Year</th>
              <th>Level</th>
              <th>Score</th>
            </tr>
          </thead>
    <tbody>
  {scores.map((s) => (
    <tr key={s.id}>
      <td>
        {students.find(st => st.id === s.studentId)?.name || "Unknown"}
      </td>
      <td>{s.year}</td>
      <td>Level {s.level}</td>
      <td>{s.teacherScore}</td>
    </tr>
  ))}
</tbody>
        </table>
      )}
    </div>
  );
}

// ================================
// Styles
// ================================
const styles = {
  container: {
    maxWidth: "520px",
    margin: "40px auto",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "8px"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse"
  }
};
