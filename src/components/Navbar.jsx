import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaBell, FaMoon, FaSun, FaSearch, FaSignOutAlt, FaExclamationTriangle } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import "../styles/navbar.css";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const [showNotifications, setShowNotifications] = useState(false);

  // Initialize theme
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === "light" ? "dark" : "light");
  };

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // Mock urgent notifications
  const alerts = [
    { id: 1, message: "Critical low stock: Organic Soil Mix (250 Kg remaining)", type: "warning" },
    { id: 2, message: "New batch B-1003 (Snake Plant) created by Merlin", type: "info" },
    { id: 3, message: "Watering schedule due for Maple Saplings B-1001", type: "task" }
  ];

  return (
    <div className="navbar" style={{ position: "relative" }}>
      <div className="search-box">
        <FaSearch />
        <input type="text" placeholder="Search plants, materials, suppliers..." />
      </div>

      <div className="navbar-right">
        <div className="date-pill">{today}</div>
        
        {/* Working Theme Toggle */}
        <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle theme" title="Toggle theme">
          {theme === "light" ? <FaMoon /> : <FaSun style={{ color: "#eab308" }} />}
        </button>

        {/* Working Notifications Dropdown */}
        <button 
          className="icon-btn" 
          onClick={() => setShowNotifications(!showNotifications)}
          aria-label="Notifications"
          title="Notifications"
          style={{ position: "relative" }}
        >
          <FaBell />
          <span style={{
            position: "absolute",
            top: "2px",
            right: "2px",
            width: "8px",
            height: "8px",
            borderRadius: "50%",
            background: "#ef4444"
          }} />
        </button>

        {/* Notifications Dropdown Panel */}
        {showNotifications && (
          <div style={{
            position: "absolute",
            top: "70px",
            right: "80px",
            background: "var(--bg-card)",
            border: "1px solid var(--border-color)",
            borderRadius: "12px",
            width: "320px",
            boxShadow: "var(--shadow-xl)",
            zIndex: 999,
            padding: "16px"
          }}>
            <h4 style={{ margin: "0 0 12px", color: "var(--primary)", display: "flex", alignItems: "center", gap: "8px" }}>
              <FaBell /> Notifications
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {alerts.map((al) => (
                <div key={al.id} style={{ display: "flex", gap: "8px", borderBottom: "1px solid var(--border-color)", paddingBottom: "8px", fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                  <FaExclamationTriangle color={al.type === "warning" ? "#ef4444" : "#22c55e"} style={{ marginTop: "3px", minWidth: "14px" }} />
                  <span>{al.message}</span>
                </div>
              ))}
            </div>
            <button 
              onClick={() => setShowNotifications(false)}
              style={{
                width: "100%",
                background: "none",
                border: "none",
                color: "var(--primary)",
                fontSize: "0.8rem",
                fontWeight: "600",
                cursor: "pointer",
                marginTop: "10px",
                textAlign: "center"
              }}
            >
              Clear all notifications
            </button>
          </div>
        )}

        <div className="user">
          <div>
            <h4 style={{ color: "var(--text-primary)" }}>Admin</h4>
            <span style={{ color: "var(--text-secondary)" }}>{user?.email || "kayal@gmail.com"}</span>
          </div>
        </div>

        <button 
          className="icon-btn logout-btn"
          onClick={handleLogout}
          aria-label="Logout"
          title="Logout"
        >
          <FaSignOutAlt />
        </button>
      </div>
    </div>
  );
}

export default Navbar;