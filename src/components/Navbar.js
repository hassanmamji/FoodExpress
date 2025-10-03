import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ display: "flex", justifyContent: "space-around", padding: "10px", background: "#ff6347", color: "#fff" }}>
      <Link to="/" style={{ color: "#fff", textDecoration: "none" }}>Home</Link>
      <Link to="/menu" style={{ color: "#fff", textDecoration: "none" }}>Menu</Link>
    </nav>
  );
}

export default Navbar;
