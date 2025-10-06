import React from "react";
import NavBar from "../../component/NavBar";
 import { useNavigate } from "react-router-dom";

const Home = () => {
   const navigate = useNavigate();

  const containerStyle = {
    minHeight: "100vh",
    backgroundColor: "#f5f7fa",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px 20px",
    textAlign: "center",
  };

  const titleStyle = {
    fontSize: "48px",
    fontWeight: "bold",
    color: "#222",
    marginBottom: "16px",
  };

  const highlightStyle = {
    color: "#007bff",
  };

  const subtitleStyle = {
    fontSize: "18px",
    color: "#555",
    maxWidth: "600px",
    margin: "0 auto 40px",
  };

  const buttonContainerStyle = {
    display: "flex",
    flexWrap: "wrap",
    gap: "16px",
    justifyContent: "center",
    marginBottom: "50px",
  };

  const primaryButton = {
    backgroundColor: "#007bff",
    color: "#fff",
    padding: "12px 28px",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    cursor: "pointer",
    fontWeight: "600",
    transition: "background 0.3s",
  };

  const secondaryButton = {
    backgroundColor: "transparent",
    color: "#007bff",
    border: "2px solid #007bff",
    padding: "10px 26px",
    borderRadius: "8px",
    fontSize: "16px",
    cursor: "pointer",
    fontWeight: "600",
    transition: "all 0.3s",
  };

  const imageStyle = {
    width: "250px",
    maxWidth: "90%",
  };

  // Hover styles using inline trick
  const handleMouseEnter = (e, styleType) => {
    if (styleType === "primary") e.target.style.backgroundColor = "#0056b3";
    else if (styleType === "secondary") {
      e.target.style.backgroundColor = "#007bff";
      e.target.style.color = "#fff";
    }
  };

  const handleMouseLeave = (e, styleType) => {
    if (styleType === "primary") e.target.style.backgroundColor = "#007bff";
    else if (styleType === "secondary") {
      e.target.style.backgroundColor = "transparent";
      e.target.style.color = "#007bff";
    }
  };

  return (
<>
<NavBar/>
    <div style={containerStyle}>
        
      <h1 style={titleStyle}>
        Welcome to <span style={highlightStyle}>TaskBoard</span>
      </h1>
      <p style={subtitleStyle}>
        Manage your tasks efficiently, stay organized, and boost your
        productivity — all in one powerful TaskBoard.
      </p>

      <div style={buttonContainerStyle}>
        <button
          style={primaryButton}
         onClick={() => navigate("/login")}
          onMouseEnter={(e) => handleMouseEnter(e, "primary")}
          onMouseLeave={(e) => handleMouseLeave(e, "primary")}
        >
          Get Started
        </button>
        <button
          style={secondaryButton}
        //   onClick={() => navigate("/about")}
          onMouseEnter={(e) => handleMouseEnter(e, "secondary")}
          onMouseLeave={(e) => handleMouseLeave(e, "secondary")}
        >
          Learn More
        </button>
      </div>

      <img
        src="https://cdn-icons-png.flaticon.com/512/906/906334.png"
        alt="Task management illustration"
        style={imageStyle}
      />
    </div>
    </>
  );
};

export default Home;
