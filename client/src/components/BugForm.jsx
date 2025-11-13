// src/components/BugForm.jsx
import { useState } from "react";
import axios from "axios";

export default function BugForm({ onBugAdded }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "Low",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError(""); // Clear error when user types
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  if (!form.title || !form.description) {
    setError("All fields are required!");
    return;
  }

  try {
    await axios.post("http://localhost:5000/api/bugs", {
      title: form.title,
      description: form.description,
      priority: form.priority,
      status: "Open"
    }, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      }
    });

    onBugAdded(); // refresh bug list
    setForm({ title: "", description: "", priority: "Low" });
    setError("");
  } catch (err) {
    console.error("Error submitting bug:", err);
    setError("Failed to submit bug.");
  }
};


  return (
    <form onSubmit={handleSubmit}>
      <h3>Submit Bug/Test Case</h3>
      <input
        type="text"
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Bug Title"
        required
      />
      <br />
      <textarea
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="Bug Description"
        required
      />
      <br />
      <select name="priority" value={form.priority} onChange={handleChange}>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>
      <br />
      <button type="submit">Submit</button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}
