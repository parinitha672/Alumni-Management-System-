import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Register() {
  const navigate = useNavigate();

  const [role, setRole] = useState("");

  const roles = [
    "Student",
    "Alumni",
    "Faculty",
    "Parent",
  ];

  return (
    <div
      style={{
        minHeight: "80vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#dbeafe",
      }}
    >

      <div
        style={{
          width: "420px",
          background: "#bfdbfe",
          padding: "35px",
          borderRadius: "12px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
        }}
      >

        <h2
          style={{
            textAlign: "center",
            color: "#1d4ed8",
          }}
        >
          Create Account
        </h2>


        <p
          style={{
            textAlign: "center",
            color: "black",
            fontWeight: "bold",
          }}
        >
          Select your role
        </p>


        {/* Role Selection */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "15px",
            marginTop: "20px",
          }}
        >

          {roles.map((item) => (
            <button
              key={item}
              onClick={() => setRole(item)}
              style={{
                padding: "15px",
                borderRadius: "25px",
                border:
                  role === item
                    ? "2px solid #2563eb"
                    : "1px solid #64748b",

                background:
                  role === item
                    ? "#93c5fd"
                    : "white",

                color: "black",
                cursor: "pointer",
                fontWeight: "bold",
                fontSize: "15px",
              }}
            >
              {item}
            </button>
          ))}

        </div>


        {role && (
          <>

            <p
              style={{
                textAlign: "center",
                marginTop: "25px",
                color: "#1d4ed8",
                fontWeight: "bold",
              }}
            >
              Register as {role}
            </p>


            <input
              type="text"
              placeholder="Full Name"
              style={inputStyle}
            />


            <input
              type="email"
              placeholder="Email"
              style={inputStyle}
            />


            <input
              type="password"
              placeholder="Password"
              style={inputStyle}
            />


            <button
              onClick={() => navigate("/dashboard")}
              style={{
                width: "100%",
                marginTop: "20px",
                padding: "12px",
                background: "#2563eb",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Register
            </button>

          </>
        )}

      </div>

    </div>
  );
}


const inputStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "15px",
  borderRadius: "6px",
  border: "1px solid #64748b",
  background: "white",
  color: "black",
  fontSize: "15px",
};


export default Register;