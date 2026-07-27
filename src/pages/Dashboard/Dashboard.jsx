function Dashboard() {
  return (
    <div
      style={{
        minHeight: "80vh",
        padding: "40px",
        background: "#f1f5f9",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          color: "#2563eb",
        }}
      >
        🎓 Alumni Dashboard
      </h1>

      <p
        style={{
          textAlign: "center",
        }}
      >
        Welcome to the Alumni Management System
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "25px",
          marginTop: "40px",
        }}
      >
        <div style={cardStyle}>
          <h2>👤 Profile</h2>
          <p>Manage your alumni profile details</p>
        </div>

        <div style={cardStyle}>
          <h2>📅 Events</h2>
          <p>View upcoming alumni events</p>
        </div>

        <div style={cardStyle}>
          <h2>💼 Jobs</h2>
          <p>Explore career opportunities</p>
        </div>
      </div>
    </div>
  );
}

const cardStyle = {
  width: "220px",
  background: "white",
  padding: "25px",
  borderRadius: "10px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  textAlign: "center",
};

export default Dashboard;