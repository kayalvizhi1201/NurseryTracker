import { useState, useEffect } from "react";
import { FaUser, FaBuilding, FaMoon, FaBell, FaDatabase, FaCheck } from "react-icons/fa";
import Layout from "../components/Layout";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";
import "../styles/app-shell.css";

function Settings() {
  const { user } = useAuth();
  const [profile, setProfile] = useState({
    name: "Kayal Admin",
    email: "kayal@gmail.com",
    role: "System Administrator"
  });

  useEffect(() => {
    if (user) {
      setProfile({
        name: user.name || "Kayal Admin",
        email: user.email || "kayal@gmail.com",
        role: user.role === "admin" ? "System Administrator" : "Staff Member"
      });
    }
  }, [user]);

  const [company, setCompany] = useState({
    nurseryName: "Verdant Living Nursery Studio",
    address: "28 Orchard Lane, Greenfield Estate, India",
    phone: "+91 98765 43210",
    currency: "₹"
  });

  const [alerts, setAlerts] = useState({
    lowStockEmail: true,
    weeklyReport: false,
    whatsappAlerts: true
  });

  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const [savedStatus, setSavedStatus] = useState("");
  const [backupStatus, setBackupStatus] = useState("");

  // Sync theme
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const handleSave = (e) => {
    e.preventDefault();
    setSavedStatus("Saving preferences...");
    setTimeout(() => {
      setSavedStatus("✓ Settings saved successfully!");
      setTimeout(() => setSavedStatus(""), 3000);
    }, 800);
  };

  // Dynamic Database Backup Creator
  const handleBackup = async () => {
    setBackupStatus("Connecting to inventory data...");
    try {
      const [plants, suppliers, materials] = await Promise.all([
        API.get("/plants"),
        API.get("/suppliers"),
        API.get("/materials")
      ]);

      const backupPackage = {
        meta: {
          app: "Nursery Inventory & Growth Lifecycle Tracker",
          version: "1.0.0-commercial",
          timestamp: new Date().toISOString(),
          companyName: company.nurseryName
        },
        data: {
          plants: plants.data || [],
          suppliers: suppliers.data || [],
          materials: materials.data || []
        }
      };

      const jsonStr = JSON.stringify(backupPackage, null, 2);
      const dataUri = "data:application/json;charset=utf-8," + encodeURIComponent(jsonStr);
      
      const downloadAnchor = document.createElement("a");
      downloadAnchor.setAttribute("href", dataUri);
      downloadAnchor.setAttribute("download", `NurseryOS_Backup_${new Date().toISOString().split("T")[0]}.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      document.body.removeChild(downloadAnchor);

      setBackupStatus("✓ Backup JSON downloaded successfully!");
      setTimeout(() => setBackupStatus(""), 4000);
    } catch (error) {
      console.error("Backup failed", error);
      setBackupStatus("❌ Backup failed. Ensure API is active.");
      setTimeout(() => setBackupStatus(""), 4000);
    }
  };

  return (
    <Layout>
      <div className="page-title">
        <div>
          <h1 style={{ color: "var(--text-primary)" }}>Workspace Settings</h1>
          <p style={{ color: "var(--text-secondary)" }}>Configure administrative profiles, display theme controls, and trigger database backups.</p>
        </div>
      </div>

      {savedStatus && (
        <div style={{
          background: savedStatus.startsWith("✓") ? "#dcfce7" : "#f1f5f9",
          color: savedStatus.startsWith("✓") ? "#14532d" : "#475569",
          padding: "12px 16px",
          borderRadius: "8px",
          fontWeight: "600",
          fontSize: "0.9rem"
        }}>
          {savedStatus}
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }} className="grid-2">
        {/* Profile Card & Company details */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          
          {/* Profile Card */}
          <div className="panel-card" style={{ padding: "24px", background: "var(--bg-card)", border: "1px solid var(--border-color)" }}>
            <h3 style={{ fontSize: "1.1rem", color: "var(--primary)", marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" }}>
              <FaUser /> Staff Account Info
            </h3>
            <form onSubmit={handleSave} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <label style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                Display Name:
                <input 
                  type="text" 
                  value={profile.name} 
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  style={{ width: "100%", padding: "8px", marginTop: "4px", border: "1px solid var(--border-color)", borderRadius: "6px", background: "var(--bg-primary)", color: "var(--text-primary)" }}
                />
              </label>
              <label style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                Email Address:
                <input 
                  type="email" 
                  value={profile.email} 
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  style={{ width: "100%", padding: "8px", marginTop: "4px", border: "1px solid var(--border-color)", borderRadius: "6px", background: "var(--bg-primary)", color: "var(--text-primary)" }}
                />
              </label>
              <button type="submit" className="btn-secondary" style={{ alignSelf: "flex-start", padding: "8px 16px", fontSize: "0.85rem" }}>
                Update Profile
              </button>
            </form>
          </div>

          {/* Company Details */}
          <div className="panel-card" style={{ padding: "24px", background: "var(--bg-card)", border: "1px solid var(--border-color)" }}>
            <h3 style={{ fontSize: "1.1rem", color: "var(--primary)", marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" }}>
              <FaBuilding /> Company & Nursery Profile
            </h3>
            <form onSubmit={handleSave} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <label style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                Nursery Outlet Name:
                <input 
                  type="text" 
                  value={company.nurseryName} 
                  onChange={(e) => setCompany({ ...company, nurseryName: e.target.value })}
                  style={{ width: "100%", padding: "8px", marginTop: "4px", border: "1px solid var(--border-color)", borderRadius: "6px", background: "var(--bg-primary)", color: "var(--text-primary)" }}
                />
              </label>
              <label style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                HQ Contact Address:
                <input 
                  type="text" 
                  value={company.address} 
                  onChange={(e) => setCompany({ ...company, address: e.target.value })}
                  style={{ width: "100%", padding: "8px", marginTop: "4px", border: "1px solid var(--border-color)", borderRadius: "6px", background: "var(--bg-primary)", color: "var(--text-primary)" }}
                />
              </label>
              <button type="submit" className="btn-secondary" style={{ alignSelf: "flex-start", padding: "8px 16px", fontSize: "0.85rem" }}>
                Save Company Details
              </button>
            </form>
          </div>

        </div>

        {/* Display Settings, Toggles, Backups */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          
          {/* Theme Mode */}
          <div className="panel-card" style={{ padding: "24px", background: "var(--bg-card)", border: "1px solid var(--border-color)" }}>
            <h3 style={{ fontSize: "1.1rem", color: "var(--primary)", marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" }}>
              <FaMoon /> Workspace Theme Mode
            </h3>
            <div style={{ display: "flex", gap: "10px" }}>
              <button 
                onClick={() => setTheme("light")}
                style={{
                  flex: 1, padding: "12px", border: "1px solid var(--border-color)", borderRadius: "8px",
                  background: theme === "light" ? "var(--primary)" : "var(--bg-primary)",
                  color: theme === "light" ? "white" : "var(--text-primary)",
                  fontWeight: "600", cursor: "pointer", transition: "all 0.2s"
                }}
              >
                ☀️ Light Mode
              </button>
              <button 
                onClick={() => setTheme("dark")}
                style={{
                  flex: 1, padding: "12px", border: "1px solid var(--border-color)", borderRadius: "8px",
                  background: theme === "dark" ? "var(--primary)" : "var(--bg-primary)",
                  color: theme === "dark" ? "white" : "var(--text-primary)",
                  fontWeight: "600", cursor: "pointer", transition: "all 0.2s"
                }}
              >
                🌙 Dark Mode
              </button>
            </div>
          </div>

          {/* Notifications Toggles */}
          <div className="panel-card" style={{ padding: "24px", background: "var(--bg-card)", border: "1px solid var(--border-color)" }}>
            <h3 style={{ fontSize: "1.1rem", color: "var(--primary)", marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" }}>
              <FaBell /> Alert Settings
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <label style={{ display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" }}>
                <div>
                  <strong style={{ display: "block", fontSize: "0.9rem", color: "var(--text-primary)" }}>Low Stock Email Warnings</strong>
                  <span style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>Send email digest when materials drop below 50</span>
                </div>
                <input 
                  type="checkbox" 
                  checked={alerts.lowStockEmail} 
                  onChange={(e) => setAlerts({ ...alerts, lowStockEmail: e.target.checked })}
                  style={{ width: "20px", height: "20px", accentColor: "var(--primary)" }}
                />
              </label>

              <label style={{ display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" }}>
                <div>
                  <strong style={{ display: "block", fontSize: "0.9rem", color: "var(--text-primary)" }}>WhatsApp Growth Reminders</strong>
                  <span style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>Receive direct updates for sapling repotting dates</span>
                </div>
                <input 
                  type="checkbox" 
                  checked={alerts.whatsappAlerts} 
                  onChange={(e) => setAlerts({ ...alerts, whatsappAlerts: e.target.checked })}
                  style={{ width: "20px", height: "20px", accentColor: "var(--primary)" }}
                />
              </label>
            </div>
          </div>

          {/* Database Backup System */}
          <div className="panel-card" style={{ padding: "24px", background: "var(--bg-card)", border: "1px solid var(--border-color)" }}>
            <h3 style={{ fontSize: "1.1rem", color: "var(--primary)", marginBottom: "12px", display: "flex", alignItems: "center", gap: "8px" }}>
              <FaDatabase /> Backup & Disaster Recovery
            </h3>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.82rem", lineHeight: "1.5", marginBottom: "16px" }}>
              Download a complete offline copy of your plants inventory, materials status, and supplier vendor directories in JSON format.
            </p>
            {backupStatus && (
              <div style={{ color: "var(--primary)", fontSize: "0.85rem", fontWeight: "600", marginBottom: "12px" }}>
                {backupStatus}
              </div>
            )}
            <button 
              onClick={handleBackup}
              className="btn-primary" 
              style={{ display: "inline-flex", alignItems: "center", gap: "8px", width: "100%", justifyContent: "center", padding: "12px" }}
            >
              <FaDatabase /> Trigger Database Export
            </button>
          </div>

        </div>
      </div>
    </Layout>
  );
}

export default Settings;