import React from "react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";

function LandingPage() {
  return (
    <div>
      <Navbar />
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h1 style={{ fontSize: "3rem", color: "#ff6347" }}>Welcome to FoodExpress🍔</h1>
        <p style={{ fontSize: "1.2rem", marginTop: "20px" }}>Delicious food delivered fast to your doorstep!</p>
        <Link to="/menu">
          <button style={{ padding: "15px 30px", fontSize: "18px", marginTop: "30px", cursor: "pointer", background: "#ff6347", color: "#fff", border: "none", borderRadius: "8px" }}>
            Explore Menu
          </button>
        </Link>
      </div>
    </div>
  );
}

export default LandingPage;

