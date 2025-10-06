import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const SignUp = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    userName: "", // matches backend
    email: "",
    pass: "", // matches backend
    role: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { userName, email, pass, role } = formData;

    if (!userName || !email || !pass || !role) {
      setMessage("Please fill all fields!");
      return;
    }

    try {
      const response = await fetch("http://localhost:3000/userApi/signUp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        navigate("/login"); // redirect after successful signup
      } else {
        setMessage(data.message || "SignUp failed!");
      }
    } catch (error) {
      setMessage("Server error. Please try again later.");
      console.error(error);
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", backgroundColor: "#f5f5f5" }}>
      <div style={{ backgroundColor: "#fff", padding: "40px", borderRadius: "10px", boxShadow: "0 4px 10px rgba(0,0,0,0.1)", width: "350px", textAlign: "center" }}>
        <h2 style={{ fontSize: "24px", marginBottom: "20px", color: "#333" }}>Create an Account</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="userName" // matches schema
            placeholder="Full Name"
            style={{ width: "100%", padding: "10px", margin: "10px 0", borderRadius: "5px", border: "1px solid #ccc" }}
            value={formData.userName}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            style={{ width: "100%", padding: "10px", margin: "10px 0", borderRadius: "5px", border: "1px solid #ccc" }}
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="pass" // matches schema
            placeholder="Password"
            style={{ width: "100%", padding: "10px", margin: "10px 0", borderRadius: "5px", border: "1px solid #ccc" }}
            value={formData.pass}
            onChange={handleChange}
            required
          />
          <select
            name="role"
            style={{ width: "100%", padding: "10px", margin: "10px 0", borderRadius: "5px", border: "1px solid #ccc" }}
            value={formData.role}
            onChange={handleChange}
            required
          >
            <option value="">Select Role</option>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
          <button type="submit" style={{ width: "100%", padding: "10px", backgroundColor: "#0088cc", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer", marginTop: "10px" }}>
            Sign Up
          </button>
        </form>
        {message && <p style={{ color: "red", marginTop: "10px" }}>{message}</p>}
        <Link to="/login" style={{ display: "block", marginTop: "15px", color: "#0088cc", textDecoration: "none" }}>
          Already have an account? Login
        </Link>
      </div>
    </div>
  );
};

export default SignUp;
