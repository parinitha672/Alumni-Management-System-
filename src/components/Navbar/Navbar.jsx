import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        background: "#2563eb",
        color: "white",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 40px",
      }}
    >
      <h2>🎓 Alumni Portal</h2>

      <div style={{ display: "flex", gap: "25px" }}>
        <Link to="/" style={{ color: "white", textDecoration: "none" }}>
          Home
        </Link>

        <Link to="/login" style={{ color: "white", textDecoration: "none" }}>
          Login
        </Link>

        <Link to="/events" style={{ color: "white", textDecoration: "none" }}>
          Events
        </Link>

        <Link to="/jobs" style={{ color: "white", textDecoration: "none" }}>
          Jobs
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;