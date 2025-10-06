import React from "react";
 import { useNavigate } from "react-router-dom";

const NavBar = () => {
   const navigate = useNavigate();

  const navStyle = {
    width: "97%",
    backgroundColor: "#ffffff",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 40px",
    position: "sticky",
    top: 0,
    zIndex: 100,
  };

  const logoStyle = {
    fontSize: "24px",
    fontWeight: "bold",
    color: "#007bff",
    cursor: "pointer",
    letterSpacing: "0.5px",
  };

  const navLinksContainer = {
    display: "flex",
    gap: "24px",
  };

  const linkStyle = {
    color: "#333",
    fontSize: "16px",
    fontWeight: "500",
    textDecoration: "none",
    cursor: "pointer",
    transition: "color 0.3s",
  };

  const buttonStyle = {
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    padding: "8px 16px",
    fontSize: "15px",
    cursor: "pointer",
    fontWeight: "600",
    transition: "background 0.3s",
  };

  // hover handling for inline styles
  const handleHover = (e, type) => {
    if (type === "linkEnter") e.target.style.color = "#007bff";
    else if (type === "linkLeave") e.target.style.color = "#333";

    if (type === "btnEnter") e.target.style.backgroundColor = "#0056b3";
    else if (type === "btnLeave") e.target.style.backgroundColor = "#007bff";
  };

  return (
    <div style={navStyle}>
      {/* Logo */}
      <div style={logoStyle} onClick={() => navigate("/")}>
        TaskBoard
      </div>

      {/* Navigation Links */}
      <div style={navLinksContainer}>
        {["Home", "Dashboard", "About", "Contact"].map((item) => (
          <span
            key={item}
            style={linkStyle}
            onMouseEnter={(e) => handleHover(e, "linkEnter")}
            onMouseLeave={(e) => handleHover(e, "linkLeave")}
            onClick={() => navigate(`/${item.toLowerCase()}`)}
          >
            {item}
          </span>
        ))}
      </div>

      {/* Login Button */}
      <button
        style={buttonStyle}
        onMouseEnter={(e) => handleHover(e, "btnEnter")}
        onMouseLeave={(e) => handleHover(e, "btnLeave")}
        onClick={() => navigate("/login")}
      >
        Login
      </button>
    </div>
  );
};

export default NavBar;
