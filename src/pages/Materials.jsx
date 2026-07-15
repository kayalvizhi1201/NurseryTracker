import { useEffect, useMemo, useState } from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, ReferenceLine, CartesianGrid } from "recharts";
import { FaBoxes, FaExclamationTriangle, FaPlus, FaMinus, FaTimes, FaSearch } from "react-icons/fa";
import Layout from "../components/Layout";
import API from "../services/api";
import "../styles/app-shell.css";
import "../styles/inventory.css";

const fallbackMaterials = [
  { _id: "m-1", materialName: "Organic Soil Mix", quantity: 250, unit: "Kg", category: "Soil", price: 45, supplier: "Green Valley Nursery" },
  { _id: "m-2", materialName: "NPK Fertilizer", quantity: 18, unit: "Bags", category: "Nutrition", price: 120, supplier: "Bloom Supply Co." },
  { _id: "m-3", materialName: "Terracotta Pots", quantity: 34, unit: "Units", category: "Containers", price: 80, supplier: "Evergreen Supplies" },
  { _id: "m-4", materialName: "Organic Compost", quantity: 320, unit: "Kg", category: "Organic Matter", price: 35, supplier: "Green Valley Nursery" }
];

function Materials() {
  const [materials, setMaterials] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // Modal State
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newMaterial, setNewMaterial] = useState({
    materialName: "",
    quantity: "",
    unit: "Kg",
    category: "Soil",
    price: "",
    supplier: ""
  });

  const loadMaterials = async () => {
    try {
      const response = await API.get("/materials");
      if (response.data && response.data.length > 0) {
        setMaterials(response.data);
      } else {
        setMaterials(fallbackMaterials);
      }
    } catch (error) {
      console.warn("Using offline materials inventory fallback.", error);
      setMaterials(fallbackMaterials);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMaterials();
  }, []);

  const filteredMaterials = useMemo(() => {
    return materials.filter((material) => 
      `${material.materialName} ${material.category || ""}`.toLowerCase().includes(search.toLowerCase())
    );
  }, [materials, search]);

  // Recharts Chart Data
  const chartData = useMemo(() => {
    return filteredMaterials.map(m => ({
      name: m.materialName.slice(0, 12) + (m.materialName.length > 12 ? ".." : ""),
      Stock: Number(m.quantity || 0)
    }));
  }, [filteredMaterials]);

  // Quick quantity adjustment handler
  const handleAdjustQuantity = async (id, currentQty, amount) => {
    const nextQty = Math.max(0, Number(currentQty) + amount);
    const targetMaterial = materials.find(m => m._id === id);
    if (!targetMaterial) return;

    try {
      const response = await API.put(`/materials/${id}`, {
        ...targetMaterial,
        quantity: nextQty
      });
      if (response.data) {
        setMaterials(prev => prev.map(m => m._id === id ? response.data : m));
      }
    } catch (error) {
      // Fallback update in state
      setMaterials(prev => prev.map(m => m._id === id ? { ...m, quantity: nextQty } : m));
    }
  };

  // Add material handler
  const handleAddMaterial = async (e) => {
    e.preventDefault();
    const payload = {
      ...newMaterial,
      quantity: Number(newMaterial.quantity || 0),
      price: Number(newMaterial.price || 0)
    };

    try {
      const response = await API.post("/materials", payload);
      if (response.data) {
        setMaterials(prev => [response.data, ...prev]);
      }
    } catch (error) {
      // Offline fallback state push
      const mockNew = {
        _id: "m-" + Date.now(),
        ...payload
      };
      setMaterials(prev => [mockNew, ...prev]);
    } finally {
      setIsAddOpen(false);
      setNewMaterial({
        materialName: "",
        quantity: "",
        unit: "Kg",
        category: "Soil",
        price: "",
        supplier: ""
      });
    }
  };

  return (
    <Layout>
      <div className="page-title">
        <div>
          <h1 style={{ color: "var(--text-primary)" }}>Materials Inventory</h1>
          <p style={{ color: "var(--text-secondary)" }}>Track compost volumes, fertilizers, pots, and soil amendment stocks.</p>
        </div>
        <div className="inline-actions">
          <button onClick={() => setIsAddOpen(true)} className="btn-primary">+ Add New Material</button>
        </div>
      </div>

      {/* Analytics Chart */}
      <div className="panel-card" style={{ padding: "24px", background: "var(--bg-card)", border: "1px solid var(--border-color)" }}>
        <h3 style={{ fontSize: "1.1rem", color: "var(--primary)", marginBottom: "16px" }}>Stock Level Overview</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
            <XAxis dataKey="name" stroke="var(--text-secondary)" />
            <YAxis stroke="var(--text-secondary)" />
            <Tooltip />
            <ReferenceLine y={50} stroke="#ef4444" strokeDasharray="3 3" label={{ value: "Alert Limit (50)", position: "top", fill: "#ef4444", fontSize: 10 }} />
            <Bar dataKey="Stock" fill="#22c55e" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Search toolbar */}
      <div className="inventory-toolbar" style={{ background: "var(--bg-card)", border: "1px solid var(--border-color)", padding: "16px", borderRadius: "12px" }}>
        <div style={{ position: "relative", width: "100%" }}>
          <FaSearch style={{ position: "absolute", left: "12px", top: "14px", color: "var(--text-muted)" }} />
          <input 
            value={search} 
            onChange={(e) => setSearch(e.target.value)} 
            placeholder="Search materials by name or category..." 
            style={{ width: "100%", padding: "10px 12px 10px 36px", border: "1px solid var(--border-color)", borderRadius: "8px", background: "var(--bg-primary)" }}
          />
        </div>
      </div>

      {/* Materials Grid */}
      {loading ? (
        <div className="grid-3">
          {[1, 2, 3].map(i => (
            <div key={i} className="panel-card" style={{ height: "200px" }}>
              <div className="skeleton" style={{ height: "20px", marginBottom: "16px" }} />
              <div className="skeleton" style={{ height: "16px", width: "60%", marginBottom: "16px" }} />
              <div className="skeleton" style={{ height: "8px", borderRadius: "4px" }} />
            </div>
          ))}
        </div>
      ) : (
        <div className="inventory-grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))" }}>
          {filteredMaterials.map((material) => {
            const maxQuantity = 500;
            const percent = Math.min(100, Math.round((Number(material.quantity || 0) / maxQuantity) * 100));
            const isLow = Number(material.quantity || 0) < 50;
            return (
              <div 
                className="inventory-card" 
                key={material._id} 
                style={{ 
                  padding: "24px", 
                  borderRadius: "16px", 
                  background: "var(--bg-card)", 
                  border: isLow ? "1px solid rgba(239, 68, 68, 0.2)" : "1px solid var(--border-color)"
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "14px" }}>
                  <div>
                    <h3 style={{ fontSize: "1.15rem", color: "var(--text-primary)", margin: "0 0 4px" }}>{material.materialName}</h3>
                    <span style={{ fontSize: "0.75rem", background: "var(--bg-secondary)", color: "var(--text-secondary)", padding: "2px 8px", borderRadius: "4px" }}>
                      {material.category || "General"}
                    </span>
                  </div>
                  <span className="badge-pill" style={{ background: isLow ? "#fee2e2" : "#dcfce7", color: isLow ? "#ef4444" : "#14532d", fontWeight: "700" }}>
                    {isLow ? "⚠ Low" : "✓ OK"}
                  </span>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "10px", margin: "16px 0", fontSize: "0.9rem", color: "var(--text-secondary)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span>Available Stock:</span>
                    <strong style={{ color: "var(--text-primary)" }}>{material.quantity} {material.unit}</strong>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span>Estimated Cost:</span>
                    <strong style={{ color: "var(--text-primary)" }}>₹{material.price || 0} / {material.unit.slice(0, -1)}</strong>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span>Associated Supplier:</span>
                    <strong style={{ color: "var(--text-primary)" }}>{material.supplier || "Not assigned"}</strong>
                  </div>
                </div>

                {/* Progress bar */}
                <div style={{ margin: "14px 0" }}>
                  <div style={{ width: "100%", height: "8px", background: "var(--bg-secondary)", borderRadius: "999px", overflow: "hidden" }}>
                    <div 
                      style={{ 
                        width: `${percent}%`, 
                        height: "100%", 
                        background: isLow ? "linear-gradient(90deg, #ef4444, #f87171)" : "linear-gradient(90deg, #14532d, #22c55e)",
                        transition: "width 0.3s"
                      }} 
                    />
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "6px" }}>
                    <span>Capacity Metric</span>
                    <span>{percent}% ({material.quantity} of 500)</span>
                  </div>
                </div>

                {/* Quick actions triggers */}
                <div style={{ display: "flex", gap: "10px", marginTop: "16px", borderTop: "1px solid var(--border-color)", paddingTop: "14px" }}>
                  <button 
                    onClick={() => handleAdjustQuantity(material._id, material.quantity, 10)}
                    className="btn-secondary" 
                    style={{ flex: 1, display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "4px", padding: "8px 12px", fontSize: "0.85rem", background: "rgba(34, 197, 94, 0.08)", color: "#14532d" }}
                  >
                    <FaPlus size={10} /> Refill (+10)
                  </button>
                  <button 
                    disabled={material.quantity <= 0}
                    onClick={() => handleAdjustQuantity(material._id, material.quantity, -10)}
                    className="btn-secondary" 
                    style={{ flex: 1, display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "4px", padding: "8px 12px", fontSize: "0.85rem", background: "rgba(239, 68, 68, 0.08)", color: "#ef4444", opacity: material.quantity <= 0 ? 0.5 : 1 }}
                  >
                    <FaMinus size={10} /> Deduct (-10)
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add Material Modal */}
      {isAddOpen && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(15, 23, 42, 0.4)",
          backdropFilter: "blur(2px)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 1100
        }}>
          <div style={{
            background: "var(--bg-card)",
            borderRadius: "20px",
            width: "100%",
            maxWidth: "460px",
            padding: "24px",
            boxShadow: "var(--shadow-xl)",
            border: "1px solid var(--border-color)",
            position: "relative"
          }}>
            <button 
              onClick={() => setIsAddOpen(false)}
              style={{ position: "absolute", top: "16px", right: "16px", background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer" }}
            >
              <FaTimes size={18} />
            </button>

            <h3 style={{ color: "var(--primary)", fontSize: "1.3rem", marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" }}>
              <FaBoxes /> Add New Material
            </h3>

            <form onSubmit={handleAddMaterial} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <label style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                Material Name:
                <input 
                  type="text" 
                  required
                  value={newMaterial.materialName}
                  onChange={(e) => setNewMaterial(prev => ({ ...prev, materialName: e.target.value }))}
                  placeholder="e.g. Perlite Soil Amendment"
                  style={{ width: "100%", padding: "10px", marginTop: "4px", border: "1px solid var(--border-color)", borderRadius: "6px", background: "var(--bg-primary)", color: "var(--text-primary)" }}
                />
              </label>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: "12px" }}>
                <label style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                  Initial Stock:
                  <input 
                    type="number" 
                    required
                    value={newMaterial.quantity}
                    onChange={(e) => setNewMaterial(prev => ({ ...prev, quantity: e.target.value }))}
                    placeholder="e.g. 100"
                    style={{ width: "100%", padding: "10px", marginTop: "4px", border: "1px solid var(--border-color)", borderRadius: "6px", background: "var(--bg-primary)", color: "var(--text-primary)" }}
                  />
                </label>

                <label style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                  Measurement Unit:
                  <select 
                    value={newMaterial.unit}
                    onChange={(e) => setNewMaterial(prev => ({ ...prev, unit: e.target.value }))}
                    style={{ width: "100%", padding: "10px", marginTop: "4px", border: "1px solid var(--border-color)", borderRadius: "6px", background: "var(--bg-primary)", color: "var(--text-primary)" }}
                  >
                    <option value="Kg">Kg (Kilograms)</option>
                    <option value="Bags">Bags</option>
                    <option value="Units">Units</option>
                    <option value="Liters">Liters</option>
                  </select>
                </label>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <label style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                  Category:
                  <select 
                    value={newMaterial.category}
                    onChange={(e) => setNewMaterial(prev => ({ ...prev, category: e.target.value }))}
                    style={{ width: "100%", padding: "10px", marginTop: "4px", border: "1px solid var(--border-color)", borderRadius: "6px", background: "var(--bg-primary)", color: "var(--text-primary)" }}
                  >
                    <option value="Soil">Soil</option>
                    <option value="Soil Amendments">Soil Amendments</option>
                    <option value="Fertilizers">Fertilizers</option>
                    <option value="Pest Control">Pest Control</option>
                    <option value="Containers">Containers</option>
                  </select>
                </label>

                <label style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                  Unit Price (₹):
                  <input 
                    type="number" 
                    required
                    value={newMaterial.price}
                    onChange={(e) => setNewMaterial(prev => ({ ...prev, price: e.target.value }))}
                    placeholder="e.g. 50"
                    style={{ width: "100%", padding: "10px", marginTop: "4px", border: "1px solid var(--border-color)", borderRadius: "6px", background: "var(--bg-primary)", color: "var(--text-primary)" }}
                  />
                </label>
              </div>

              <label style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                Supplier Name:
                <input 
                  type="text" 
                  value={newMaterial.supplier}
                  onChange={(e) => setNewMaterial(prev => ({ ...prev, supplier: e.target.value }))}
                  placeholder="e.g. Green Valley Nursery"
                  style={{ width: "100%", padding: "10px", marginTop: "4px", border: "1px solid var(--border-color)", borderRadius: "6px", background: "var(--bg-primary)", color: "var(--text-primary)" }}
                />
              </label>

              <button type="submit" className="btn-primary" style={{ marginTop: "10px", padding: "12px", width: "100%" }}>
                Add Material to Stock
              </button>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
}

export default Materials;