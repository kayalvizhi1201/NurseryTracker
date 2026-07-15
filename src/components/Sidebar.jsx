import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FaTachometerAlt,
  FaLeaf,
  FaTruck,
  FaBoxes,
  FaChartPie,
  FaCog,
  FaSignOutAlt,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import "../styles/sidebar.css";

function Sidebar() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const menuItems = [
    { name: "Dashboard", path: "/admin", icon: <FaTachometerAlt /> },
    { name: "Plants", path: "/admin/plants", icon: <FaLeaf /> },
    { name: "Suppliers", path: "/admin/suppliers", icon: <FaTruck /> },
    { name: "Materials", path: "/admin/materials", icon: <FaBoxes /> },
    { name: "Analytics", path: "/admin/analytics", icon: <FaChartPie /> },
    { name: "Settings", path: "/admin/settings", icon: <FaCog /> },
  ];

  return (
    <>
      {/* Mobile Sidebar Toggle Button */}
      <button 
        className="sidebar-toggle" 
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: "fixed",
          bottom: "20px",
          left: "20px",
          zIndex: 1001,
          background: "#14532d",
          color: "white",
          border: "none",
          borderRadius: "50%",
          width: "48px",
          height: "48px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          cursor: "pointer",
        }}
      >
        {isOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
      </button>

      {/* Main Sidebar Element */}
      <aside className={`sidebar ${isOpen ? "open" : ""}`} style={{ zIndex: 1000 }}>
        <div>
          <div className="logo-section">
            <div className="logo-circle">🌱</div>
            <div>
              <h2 style={{ fontSize: "1.1rem", fontWeight: "700" }}>Nursery OS</h2>
              <p style={{ fontSize: "0.75rem", opacity: 0.8 }}>Lifecycle Manager</p>
            </div>
          </div>

          <div className="menu">
            {menuItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) => (isActive ? "menu-item active" : "menu-item")}
              >
                <span>{item.icon}</span>
                <span>{item.name}</span>
              </NavLink>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <a 
            href="/" 
            style={{ 
              display: "flex", 
              alignItems: "center", 
              justifyContent: "center", 
              gap: 8, 
              border: "none", 
              background: "rgba(255,255,255,0.1)", 
              color: "white", 
              padding: "10px 12px", 
              borderRadius: "10px", 
              cursor: "pointer", 
              textDecoration: "none", 
              fontSize: "0.9rem",
              fontWeight: "600"
            }}
          >
            <FaLeaf /> View Storefront
          </a>

          <button className="logout-btn" onClick={handleLogout} style={{ width: "100%", borderRadius: "10px" }}>
            <FaSignOutAlt />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;