import { useEffect, useMemo, useState } from "react";
import { 
  ResponsiveContainer, AreaChart, Area, BarChart, Bar, 
  CartesianGrid, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, 
  Legend, LineChart, Line 
} from "recharts";
import { FaChartBar, FaChartLine, FaChartPie, FaLeaf, FaDatabase } from "react-icons/fa";
import Layout from "../components/Layout";
import API from "../services/api";
import "../styles/app-shell.css";
import "../styles/inventory.css";

const COLORS = ["#14532d", "#22c55e", "#84cc16", "#10b981", "#3b82f6", "#f59e0b"];

function Analytics() {
  const [plants, setPlants] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [plantRes, materialRes, supplierRes] = await Promise.all([
          API.get("/plants"),
          API.get("/materials"),
          API.get("/suppliers"),
        ]);
        setPlants(plantRes.data || []);
        setMaterials(materialRes.data || []);
        setSuppliers(supplierRes.data || []);
      } catch (error) {
        console.error("Error loading analytics data:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Compute Stage Distribution Data (Bar Chart)
  const stageData = useMemo(() => {
    const stageCounts = plants.reduce((acc, plant) => {
      acc[plant.stage] = (acc[plant.stage] || 0) + Number(plant.quantity || 0);
      return acc;
    }, {});
    return Object.entries(stageCounts).map(([name, value]) => ({ name, value }));
  }, [plants]);

  // Compute Category Allocation Data (Pie Chart)
  const categoryData = useMemo(() => {
    const categoryCounts = plants.reduce((acc, plant) => {
      const cat = plant.category || "Indoor";
      acc[cat] = (acc[cat] || 0) + Number(plant.quantity || 0);
      return acc;
    }, {});
    return Object.entries(categoryCounts).map(([name, value]) => ({ name, value }));
  }, [plants]);

  // Compute Material Stock Allocation (Bar Chart)
  const materialData = useMemo(() => {
    return materials.map(m => ({
      name: m.materialName.slice(0, 10),
      Stock: Number(m.quantity || 0)
    }));
  }, [materials]);

  // Forecast Curve data matching future sales (Line Chart)
  const revenueForecastData = useMemo(() => {
    // Generate simple cumulative data points based on actual plants
    const baseRevenue = plants.reduce((acc, p) => acc + (Number(p.basePrice) * Number(p.quantity)), 0);
    const currentRevenue = plants.reduce((acc, p) => acc + (Number(p.currentPrice) * Number(p.quantity)), 0);

    return [
      { month: "Jan", Sales: baseRevenue * 0.4, Forecast: baseRevenue * 0.45 },
      { month: "Feb", Sales: baseRevenue * 0.6, Forecast: baseRevenue * 0.65 },
      { month: "Mar", Sales: baseRevenue * 0.8, Forecast: baseRevenue * 0.82 },
      { month: "Apr", Sales: currentRevenue * 0.9, Forecast: currentRevenue * 0.95 },
      { month: "May", Sales: currentRevenue, Forecast: currentRevenue * 1.05 },
      { month: "Jun", Sales: currentRevenue * 1.15, Forecast: currentRevenue * 1.25 },
      { month: "Jul", Sales: currentRevenue * 1.3, Forecast: currentRevenue * 1.45 }
    ];
  }, [plants]);

  const summaryCards = [
    { label: "Total Batches", value: plants.length, tone: "#14532d" },
    { label: "Material Stock Items", value: materials.length, tone: "#22c55e" },
    { label: "Vendor Outlets", value: suppliers.length, tone: "#84cc16" },
    { label: "Critical Warnings", value: materials.filter((item) => Number(item.quantity || 0) < 50).length, tone: "#ef4444" },
  ];

  return (
    <Layout>
      <div className="page-title">
        <div>
          <h1 style={{ color: "var(--text-primary)" }}>Analytics & Reporting</h1>
          <p style={{ color: "var(--text-secondary)" }}>Track growth statistics, inventory trends, and commercial value forecasts.</p>
        </div>
      </div>

      {/* Metric summary counters */}
      <div className="grid-4">
        {summaryCards.map((card) => (
          <div className="stat-card" key={card.label} style={{ borderLeft: `4px solid ${card.tone}`, background: "var(--bg-card)", borderTop: "1px solid var(--border-color)", borderRight: "1px solid var(--border-color)", borderBottom: "1px solid var(--border-color)" }}>
            <span style={{ color: "var(--text-secondary)", fontSize: "0.85rem", fontWeight: "600" }}>{card.label}</span>
            <h2 style={{ color: "var(--text-primary)", fontSize: "1.8rem", margin: "6px 0 0" }}>{card.value}</h2>
          </div>
        ))}
      </div>

      {/* Forecast Line Area Chart */}
      <div className="panel-card" style={{ padding: "24px", background: "var(--bg-card)", border: "1px solid var(--border-color)" }}>
        <h3 style={{ fontSize: "1.1rem", color: "var(--primary)", marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" }}>
          <FaChartLine /> Estimated Revenue Curve & Sales Forecast
        </h3>
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={revenueForecastData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
            <XAxis dataKey="month" stroke="var(--text-secondary)" />
            <YAxis stroke="var(--text-secondary)" />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="Sales" stroke="#14532d" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 8 }} />
            <Line type="monotone" dataKey="Forecast" stroke="#84cc16" strokeWidth={2} strokeDasharray="4 4" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Split Charts */}
      <div className="grid-2">
        {/* Stage distribution bar chart */}
        <div className="panel-card" style={{ padding: "24px", background: "var(--bg-card)", border: "1px solid var(--border-color)" }}>
          <h3 style={{ fontSize: "1.1rem", color: "var(--primary)", marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" }}>
            <FaChartBar /> Plant Stock by Growth Stage
          </h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={stageData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
              <XAxis dataKey="name" stroke="var(--text-secondary)" />
              <YAxis stroke="var(--text-secondary)" />
              <Tooltip />
              <Bar dataKey="value" fill="#22c55e" radius={[4, 4, 0, 0]} name="Total Qty" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Category distribution pie chart */}
        <div className="panel-card" style={{ padding: "24px", background: "var(--bg-card)", border: "1px solid var(--border-color)" }}>
          <h3 style={{ fontSize: "1.1rem", color: "var(--primary)", marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" }}>
            <FaChartPie /> Category Distribution
          </h3>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={4}
                dataKey="value"
                nameKey="name"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend verticalAlign="bottom" height={36} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Materials Stock level bar chart */}
      <div className="panel-card" style={{ padding: "24px", background: "var(--bg-card)", border: "1px solid var(--border-color)", marginBottom: "20px" }}>
        <h3 style={{ fontSize: "1.1rem", color: "var(--primary)", marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" }}>
          <FaDatabase /> Materials Inventory Distribution
        </h3>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={materialData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
            <XAxis dataKey="name" stroke="var(--text-secondary)" />
            <YAxis stroke="var(--text-secondary)" />
            <Tooltip />
            <Bar dataKey="Stock" fill="#84cc16" radius={[4, 4, 0, 0]} name="Units/Kg in Stock" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Layout>
  );
}

export default Analytics;