import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  ResponsiveContainer, AreaChart, Area, BarChart, Bar, 
  XAxis, YAxis, Tooltip, CartesianGrid 
} from "recharts";
import { 
  FaLeaf, FaBoxes, FaTruck, FaBell, FaCheckSquare, 
  FaTasks, FaListUl, FaDollarSign, FaExclamationTriangle 
} from "react-icons/fa";
import Layout from "../components/Layout";
import API from "../services/api";
import "../styles/Dashboard.css";
import "../styles/app-shell.css";
import "../styles/inventory.css";

// Dynamic activities mock logs
const initialActivities = [
  { id: 1, action: "Added new plant batch B-1001", time: "10 mins ago", type: "plant" },
  { id: 2, action: "Low stock alert: Organic Soil Mix", time: "4 hours ago", type: "alert" },
  { id: 3, action: "Supplier Bloom Co. delivery processed", time: "1 day ago", type: "supplier" },
  { id: 4, action: "NPK Fertilizer stock refilled (18 Bags)", time: "2 days ago", type: "material" },
];

const formatRelativeTime = (dateString) => {
  if (!dateString) return "just now";
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now - date;
  
  if (isNaN(diffMs) || diffMs < 0) return "just now";
  
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 1) return "just now";
  if (diffMins < 60) return `${diffMins} min${diffMins > 1 ? "s" : ""} ago`;
  
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`;
  
  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays} day${diffDays > 1 ? "s" : ""} ago`;
};

function Dashboard() {
  const [plants, setPlants] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [logs, setLogs] = useState([]);
  
  // Interactive checklist state
  const [tasks, setTasks] = useState([
    { id: 1, label: "Check soil pH levels in Balcony Garden batch B-1001", completed: false },
    { id: 2, label: "Irrigate vertical wall plants under sunlight schedule", completed: true },
    { id: 3, label: "Audit mealybug traps in south corridor", completed: false },
    { id: 4, label: "Approve pending purchase order with Evergreen Supplies", completed: false },
  ]);

  // Load backend stats
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [plantRes, supplierRes, materialRes] = await Promise.all([
          API.get("/plants"),
          API.get("/suppliers"),
          API.get("/materials"),
        ]);
        setPlants(plantRes.data || []);
        setSuppliers(supplierRes.data || []);
        setMaterials(materialRes.data || []);

        try {
          const logRes = await API.get("/logs");
          setLogs(logRes.data || []);
        } catch (logErr) {
          console.warn("Failed fetching logs, using defaults", logErr);
          setLogs(initialActivities);
        }
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      }
    };
    fetchData();
  }, []);

  // Compute metric numbers
  const dashboardStats = useMemo(() => {
    const totalPlantsCount = plants.reduce((acc, p) => acc + Number(p.quantity || 0), 0);
    const lowStockCount = materials.filter((item) => Number(item.quantity || 0) < 50).length;
    const totalRevenue = plants.reduce(
      (total, p) => total + Number(p.currentPrice || 0) * Number(p.quantity || 0), 
      0
    );

    return {
      totalPlantsCount,
      uniqueSpecies: plants.length,
      suppliersCount: suppliers.length,
      lowStockCount,
      revenue: totalRevenue
    };
  }, [plants, suppliers, materials]);

  const toggleTask = (id) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  // Recharts forecast data
  const forecastData = [
    { name: "Mon", revenue: 1500, forecast: 1600 },
    { name: "Tue", revenue: 2200, forecast: 2400 },
    { name: "Wed", revenue: 1800, forecast: 2100 },
    { name: "Thu", revenue: 2900, forecast: 3200 },
    { name: "Fri", revenue: 3400, forecast: 3800 },
    { name: "Sat", revenue: 4100, forecast: 4600 },
    { name: "Sun", revenue: 4800, forecast: 5200 },
  ];

  return (
    <Layout>
      {/* Banner Area */}
      <div className="hero-card" style={{ padding: "30px", border: "1px solid rgba(20, 83, 45, 0.1)", background: "linear-gradient(135deg, rgba(20, 83, 45, 0.02), rgba(34, 197, 94, 0.05))" }}>
        <div className="page-title">
          <div>
            <h1 style={{ fontSize: "2rem", color: "#14532d", fontWeight: "800" }}>Nursery Dashboard</h1>
            <p style={{ color: "#475569" }}>Monitor batch health, dynamic pricing levels, and supplier orders in a unified SaaS workspace.</p>
          </div>
          <div className="inline-actions">
            <Link to="/admin/add-plant" className="btn-primary">+ Add Plant Batch</Link>
            <Link to="/admin/materials" className="btn-secondary">Check Materials</Link>
          </div>
        </div>
      </div>

      {/* Grid statistics metrics */}
      <div className="grid-4" style={{ marginTop: "12px" }}>
        <motion.div whileHover={{ y: -3 }} className="stat-card" style={{ borderLeft: "4px solid #14532d" }}>
          <p style={{ display: "flex", alignItems: "center", gap: "8px" }}><FaLeaf color="#14532d" /> Live Inventory Plants</p>
          <h2>{dashboardStats.totalPlantsCount.toLocaleString()}</h2>
          <span style={{ color: "#22c55e", fontSize: "0.8rem", fontWeight: "600" }}>✓ {dashboardStats.uniqueSpecies} distinct species</span>
        </motion.div>

        <motion.div whileHover={{ y: -3 }} className="stat-card" style={{ borderLeft: "4px solid #22c55e" }}>
          <p style={{ display: "flex", alignItems: "center", gap: "8px" }}><FaTruck color="#22c55e" /> Active Suppliers</p>
          <h2>{dashboardStats.suppliersCount}</h2>
          <span style={{ color: "#64748b", fontSize: "0.8rem" }}>Vetted vendor connections</span>
        </motion.div>

        <motion.div whileHover={{ y: -3 }} className="stat-card" style={{ borderLeft: "4px solid #84cc16" }}>
          <p style={{ display: "flex", alignItems: "center", gap: "8px" }}><FaBoxes color="#84cc16" /> Low Stock Items</p>
          <h2 style={{ color: dashboardStats.lowStockCount > 0 ? "#ef4444" : "#14532d" }}>
            {dashboardStats.lowStockCount}
          </h2>
          <span style={{ color: dashboardStats.lowStockCount > 0 ? "#ef4444" : "#64748b", fontSize: "0.8rem", fontWeight: "600" }}>
            {dashboardStats.lowStockCount > 0 ? "⚠ Reorder immediate" : "✓ Stocks fully loaded"}
          </span>
        </motion.div>

        <motion.div whileHover={{ y: -3 }} className="stat-card" style={{ borderLeft: "4px solid #f59e0b" }}>
          <p style={{ display: "flex", alignItems: "center", gap: "8px" }}><FaDollarSign color="#f59e0b" /> Estimated Inventory Value</p>
          <h2>₹{dashboardStats.revenue.toLocaleString()}</h2>
          <span style={{ color: "#22c55e", fontSize: "0.8rem", fontWeight: "600" }}>Based on growth pricing</span>
        </motion.div>
      </div>

      {/* Main Charts & Timeline Area */}
      <div className="grid-2" style={{ gridTemplateColumns: "1.2fr 0.8fr" }}>
        
        {/* Analytics Revenue curves */}
        <div className="panel-card" style={{ padding: "24px" }}>
          <h3 style={{ fontSize: "1.2rem", color: "#14532d", marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" }}>
            <FaDollarSign /> Revenue Forecast & Activity Levels
          </h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={forecastData}>
              <defs>
                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="revenue" stroke="#22c55e" fillOpacity={1} fill="url(#colorRev)" strokeWidth={3} name="Current Week" />
              <Area type="monotone" dataKey="forecast" stroke="#94a3b8" fill="none" strokeDasharray="5 5" name="Forecast Target" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Action checklist */}
        <div className="panel-card" style={{ padding: "24px" }}>
          <h3 style={{ fontSize: "1.2rem", color: "#14532d", marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" }}>
            <FaTasks /> Daily Growth Checklist
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            {tasks.map((task) => (
              <div 
                key={task.id} 
                onClick={() => toggleTask(task.id)}
                style={{ 
                  display: "flex", 
                  alignItems: "center", 
                  gap: "12px", 
                  padding: "12px 16px", 
                  background: task.completed ? "#f8fafc" : "white",
                  border: "1px solid #e2e8f0", 
                  borderRadius: "8px", 
                  cursor: "pointer",
                  transition: "all 0.2s"
                }}
              >
                <input 
                  type="checkbox" 
                  checked={task.completed} 
                  readOnly 
                  style={{ width: "18px", height: "18px", accentColor: "#14532d" }}
                />
                <span style={{ 
                  fontSize: "0.9rem", 
                  color: task.completed ? "#94a3b8" : "#334155",
                  textDecoration: task.completed ? "line-through" : "none"
                }}>
                  {task.label}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Low stock alerts and recent activities lists */}
      <div className="grid-2">
        {/* Recent activities feed */}
        <div className="panel-card" style={{ padding: "24px" }}>
          <h3 style={{ fontSize: "1.2rem", color: "#14532d", marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" }}>
            <FaListUl /> Recent Audit Log
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {logs.length > 0 ? (
              logs.map((act) => (
                <div key={act._id || act.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #f1f5f9", paddingBottom: "12px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: act.type === "alert" ? "#ef4444" : "#22c55e" }} />
                    <span style={{ fontSize: "0.9rem", color: "#334155" }}>{act.action}</span>
                  </div>
                  <span style={{ fontSize: "0.8rem", color: "#94a3b8" }}>
                    {act.createdAt ? formatRelativeTime(act.createdAt) : (act.time || "just now")}
                  </span>
                </div>
              ))
            ) : (
              <div style={{ textAlign: "center", padding: "20px", color: "#64748b" }}>
                No recent activity logged.
              </div>
            )}
          </div>
        </div>

        {/* Low Stock Alerts */}
        <div className="panel-card" style={{ padding: "24px" }}>
          <h3 style={{ fontSize: "1.2rem", color: "#14532d", marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" }}>
            <FaExclamationTriangle color="#f59e0b" /> Critical Low Stock alerts
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {materials.filter((item) => Number(item.quantity || 0) < 50).length > 0 ? (
              materials.filter((item) => Number(item.quantity || 0) < 50).slice(0, 3).map((item) => (
                <div 
                  key={item._id} 
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "12px 16px",
                    background: "#fffbeb",
                    border: "1px solid #fef3c7",
                    borderRadius: "8px"
                  }}
                >
                  <div>
                    <strong style={{ display: "block", fontSize: "0.9rem", color: "#b45309" }}>{item.materialName}</strong>
                    <span style={{ fontSize: "0.8rem", color: "#d97706" }}>Remaining: {item.quantity} {item.unit}</span>
                  </div>
                  <Link to="/admin/materials" className="btn-ghost" style={{ fontSize: "0.8rem", color: "#b45309", border: "1px solid #f59e0b", borderRadius: "4px", padding: "4px 8px" }}>
                    Restock
                  </Link>
                </div>
              ))
            ) : (
              <div style={{ textAlign: "center", padding: "20px", color: "#64748b" }}>
                ✓ All soil amendments, composting boxes, and terracotta stocks are completely secure.
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Dashboard;