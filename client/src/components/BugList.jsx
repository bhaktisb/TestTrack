// src/components/BugList.jsx
import { useEffect, useState } from "react";
import axios from "axios";

export default function BugList({ refresh }) {
  const [bugs, setBugs] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/bugs", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((res) => setBugs(res.data))
      .catch((err) => console.error("Failed to fetch bugs", err));
  }, [refresh]);

  const handleStatusChange = async (id, newStatus) => {
    try {
      await axios.patch(
        `http://localhost:5000/api/bugs/${id}`,
        { status: newStatus },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      setBugs((prev) =>
        prev.map((bug) =>
          bug.id === id ? { ...bug, status: newStatus } : bug
        )
      );
    } catch (err) {
      console.error("Failed to update status", err);
    }
  };

  return (
    <div>
      <h3>Bug List</h3>
      <table border="1">
        <thead>
          <tr>
            <th>Title</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Created</th>
            <th>Change Status</th>
          </tr>
        </thead>
        <tbody>
          {bugs.map((bug) => (
            <tr key={bug.id}>
              <td>{bug.title}</td>
              <td>{bug.priority}</td>
              <td>{bug.status}</td>
              <td>{new Date(bug.created_at).toLocaleString()}</td>
              <td>
                <select
                  value={bug.status}
                  onChange={(e) => handleStatusChange(bug.id, e.target.value)}
                >
                  <option value="Open">Open</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
