import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavBar from "./component/NavBar";
import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import SignUp from "./pages/signUp/SignUp";
import AdminDashboard from "./pages/dashboard/adminDashboard";
import Dashboard from "./pages/dashboard/dashboard";

function App() {
  return (
    <Router>
     {/* optional: show NavBar on all pages */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard/>}/>
      </Routes>
    </Router>
  );
}

export default App;
