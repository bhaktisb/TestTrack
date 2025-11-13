🪲 TestTrack: Smart Bug & Test Case Management System

TestTrack is a full-stack web-based platform designed to help QA engineers, developers, and project managers efficiently track, manage, and visualize software bugs throughout the development cycle.  
Built with React (Vite + Bun) for the frontend and Flask + MySQL for the backend, the project also features JWT authentication**, role-based access, and data visualization dashboards.

---

## 🚀 Features
✅ Bug Tracking Module
- Add new bugs or test cases with title, description, priority, and status.
- View all reported bugs in a sortable and filterable table.
- Update bug status dynamically (e.g., Open → In Progress → Resolved).

✅ User Authentication
- Secure login and registration using JWT.
- Passwords stored securely using bcrypt hashing.
- Role-based access (Tester / Developer / Admin).

✅ Dashboard & Visualization
- Interactive charts using Chart.js.
- Visual insights into bug distribution by status and priority.

✅ Automation Integration (Future Enhancement)
- Integration-ready for Selenium or PyTest to automate test execution and reporting.

🧱 Tech Stack

 🖥️ Frontend
- React + Vite + Bun
- Axios (for API calls)
- Chart.js & react-chartjs-2 (for visualization)
- Tailwind CSS (for styling, optional)

⚙️ Backend
- Flask (Python)
- Flask-JWT-Extended (for authentication)
- Flask-Bcrypt (for password hashing)
- MySQL (for database storage)
- Flask-CORS (for cross-origin support)

---
🗂️ Project Structure
testtrack/
├── client/ # React frontend
│ ├── src/
│ │ ├── components/ # BugForm, BugList, Dashboard, LoginForm, RegisterForm
│ │ └── App.jsx
│ └── package.json
│
├── server/ # Flask backend
│ ├── app.py # Main API file
│ ├── requirements.txt
│ └── ...
│
├── tests/ # For PyTest/Selenium automation
├── .github/workflows/ # CI/CD workflows (optional)
├── README.md
└── .gitignore

// Setup Backend
cd server
pip install -r requirements.txt
python app.py

//Setup Frontend
cd client
bun install
bun run dev