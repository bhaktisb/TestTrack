// src/components/Dashboard.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import { Pie, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
} from "chart.js";

// Register Chart.js components
ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
);

export default function Dashboard() {
  const [bugs, setBugs] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/bugs", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((res) => setBugs(res.data))
      .catch((err) => console.error("Error fetching bugs:", err));
  }, []);

  // Count by priority
  const priorities = { Low: 0, Medium: 0, High: 0 };
  const statuses = { Open: 0, "In Progress": 0, Resolved: 0 };

  bugs.forEach((bug) => {
    priorities[bug.priority]++;
    statuses[bug.status]++;
  });

  const pieData = {
    labels: ["Low", "Medium", "High"],
    datasets: [
      {
        label: "Bug Priority",
        data: [priorities.Low, priorities.Medium, priorities.High],
        backgroundColor: ["#36A2EB", "#FFCE56", "#FF6384"],
      },
    ],
  };

  const barData = {
    labels: ["Open", "In Progress", "Resolved"],
    datasets: [
      {
        label: "Bug Status Count",
        data: [statuses.Open, statuses["In Progress"], statuses.Resolved],
        backgroundColor: ["#FF6384", "#36A2EB", "#4BC0C0"],
      },
    ],
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>📊 Bug Dashboard</h3>

      <div style={{ display: "flex", gap: "40px", flexWrap: "wrap" }}>
        <div style={{ width: "300px" }}>
          <Pie data={pieData} />
        </div>
        <div style={{ width: "400px" }}>
          <Bar data={barData} />
        </div>
      </div>
    </div>
  );
}
