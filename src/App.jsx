import { Routes, Route, useNavigate } from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";

import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";

import Events from "./pages/Events/Events";
import Jobs from "./pages/Jobs/Jobs";

import Dashboard from "./pages/Dashboard/Dashboard";


function Home() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <div
        style={{
          textAlign: "center",
          marginTop: "80px",
        }}
      >
        <h1>🎓 Alumni Management System</h1>

        <p>
          Digital Platform for Centralized Alumni Data Management &
          Engagement
        </p>

        <button
          onClick={() => navigate("/login")}
          style={{
            marginTop: "20px",
            padding: "12px 30px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Get Started
        </button>
      </div>
    </>
  );
}


function App() {
  return (
    <Routes>

      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route path="/events" element={<Events />} />

      <Route path="/jobs" element={<Jobs />} />

      <Route path="/dashboard" element={<Dashboard />} />

    </Routes>
  );
}

export default App;