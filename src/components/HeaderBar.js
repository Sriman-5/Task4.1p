import React from "react";
import "./HeaderBar.css";

export default function HeaderBar() {
  return (
    <header className="header-container">
      {/* Logo */}
      <div className="logo">DEV@Deakin</div>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search..."
        className="search-bar"
      />

      {/* Post / Login */}
      <div className="header-buttons">
        <button className="post-btn">Post</button>
        <button className="login-btn">Login</button>
      </div>
    </header>
  );
}

