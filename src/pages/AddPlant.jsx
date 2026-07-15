import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import API from "../services/api";
import "../styles/app-shell.css";
import "../styles/inventory.css";

const initialState = {
  plantName: "",
  batchNumber: "",
  batchDate: "",
  stage: "Sapling",
  quantity: "",
  basePrice: "",
  currentPrice: "",
  health: "Healthy",
  floweringSeason: false,
  supplier: "",
  // New E-commerce attributes
  category: "Indoor",
  image: "",
  sunlight: "Indirect Light",
  water: "Moderate",
  humidity: "Medium",
  fertilizer: "Balanced Liquid Fertilizer",
  growthSpeed: "Medium",
  airPurification: true,
  petFriendly: false,
};

function AddPlant() {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialState);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      await API.post("/plants", {
        ...form,
        quantity: Number(form.quantity),
        basePrice: Number(form.basePrice),
        currentPrice: Number(form.currentPrice || form.basePrice),
        growthTimeline: [
          {
            stage: form.stage,
            notes: `Batch initiated under stage: ${form.stage}`,
            date: new Date().toISOString()
          }
        ]
      });
      navigate("/admin/plants");
    } catch (err) {
      console.error(err);
      setError("Failed to create plant batch. Ensure batch number is unique.");
    }
  };

  return (
    <Layout>
      <div className="page-title">
        <div>
          <h1 style={{ color: "var(--text-primary)" }}>Add Plant</h1>
          <p style={{ color: "var(--text-secondary)" }}>Create a new plant batch, define care parameters, and set pricing indexes.</p>
        </div>
      </div>

      {error && <div style={{ color: "#ef4444", background: "#fee2e2", padding: "12px", borderRadius: "8px", fontWeight: "600", fontSize: "0.9rem" }}>{error}</div>}

      <div className="form-card" style={{ padding: 24, background: "var(--bg-card)", border: "1px solid var(--border-color)" }}>
        <form className="form-grid" onSubmit={handleSubmit}>
          <label style={{ color: "var(--text-primary)" }}>
            Plant name
            <input name="plantName" value={form.plantName} onChange={handleChange} required style={{ background: "var(--bg-primary)", color: "var(--text-primary)", border: "1px solid var(--border-color)" }} />
          </label>
          <label style={{ color: "var(--text-primary)" }}>
            Batch number
            <input name="batchNumber" value={form.batchNumber} onChange={handleChange} required style={{ background: "var(--bg-primary)", color: "var(--text-primary)", border: "1px solid var(--border-color)" }} />
          </label>
          <label style={{ color: "var(--text-primary)" }}>
            Batch date
            <input name="batchDate" type="date" value={form.batchDate} onChange={handleChange} required style={{ background: "var(--bg-primary)", color: "var(--text-primary)", border: "1px solid var(--border-color)" }} />
          </label>
          <label style={{ color: "var(--text-primary)" }}>
            Growth stage
            <select name="stage" value={form.stage} onChange={handleChange} style={{ background: "var(--bg-primary)", color: "var(--text-primary)", border: "1px solid var(--border-color)" }}>
              <option value="Sapling">Sapling</option>
              <option value="Semi-Mature">Semi-Mature</option>
              <option value="Ready for Sale">Ready for Sale</option>
            </select>
          </label>
          <label style={{ color: "var(--text-primary)" }}>
            Quantity
            <input name="quantity" type="number" value={form.quantity} onChange={handleChange} required style={{ background: "var(--bg-primary)", color: "var(--text-primary)", border: "1px solid var(--border-color)" }} />
          </label>
          <label style={{ color: "var(--text-primary)" }}>
            Base price (₹)
            <input name="basePrice" type="number" value={form.basePrice} onChange={handleChange} required style={{ background: "var(--bg-primary)", color: "var(--text-primary)", border: "1px solid var(--border-color)" }} />
          </label>
          <label style={{ color: "var(--text-primary)" }}>
            Current price (₹)
            <input name="currentPrice" type="number" value={form.currentPrice} onChange={handleChange} placeholder="Optional (Leave blank to auto-calculate)" style={{ background: "var(--bg-primary)", color: "var(--text-primary)", border: "1px solid var(--border-color)" }} />
          </label>
          <label style={{ color: "var(--text-primary)" }}>
            Health
            <select name="health" value={form.health} onChange={handleChange} style={{ background: "var(--bg-primary)", color: "var(--text-primary)", border: "1px solid var(--border-color)" }}>
              <option value="Healthy">Healthy</option>
              <option value="Needs Care">Needs Care</option>
              <option value="Diseased">Diseased</option>
            </select>
          </label>
          <label style={{ color: "var(--text-primary)" }}>
            Supplier
            <input name="supplier" value={form.supplier} onChange={handleChange} required style={{ background: "var(--bg-primary)", color: "var(--text-primary)", border: "1px solid var(--border-color)" }} />
          </label>

          {/* New Fields */}
          <label style={{ color: "var(--text-primary)" }}>
            Category
            <select name="category" value={form.category} onChange={handleChange} style={{ background: "var(--bg-primary)", color: "var(--text-primary)", border: "1px solid var(--border-color)" }}>
              <option value="Indoor">Indoor</option>
              <option value="Outdoor">Outdoor</option>
              <option value="Flowering">Flowering</option>
              <option value="Trees">Trees</option>
            </select>
          </label>

          <label style={{ color: "var(--text-primary)" }}>
            Image URL
            <input name="image" value={form.image} onChange={handleChange} placeholder="https://..." style={{ background: "var(--bg-primary)", color: "var(--text-primary)", border: "1px solid var(--border-color)" }} />
          </label>

          <label style={{ color: "var(--text-primary)" }}>
            Sunlight
            <select name="sunlight" value={form.sunlight} onChange={handleChange} style={{ background: "var(--bg-primary)", color: "var(--text-primary)", border: "1px solid var(--border-color)" }}>
              <option value="Indirect Light">Indirect Light</option>
              <option value="Low Light">Low Light</option>
              <option value="Bright Light">Bright Light</option>
            </select>
          </label>

          <label style={{ color: "var(--text-primary)" }}>
            Water Required
            <select name="water" value={form.water} onChange={handleChange} style={{ background: "var(--bg-primary)", color: "var(--text-primary)", border: "1px solid var(--border-color)" }}>
              <option value="Low">Low</option>
              <option value="Moderate">Moderate</option>
              <option value="High">High</option>
            </select>
          </label>

          <label style={{ color: "var(--text-primary)" }}>
            Humidity
            <select name="humidity" value={form.humidity} onChange={handleChange} style={{ background: "var(--bg-primary)", color: "var(--text-primary)", border: "1px solid var(--border-color)" }}>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </label>

          <label style={{ color: "var(--text-primary)" }}>
            Growth Speed
            <select name="growthSpeed" value={form.growthSpeed} onChange={handleChange} style={{ background: "var(--bg-primary)", color: "var(--text-primary)", border: "1px solid var(--border-color)" }}>
              <option value="Slow">Slow</option>
              <option value="Medium">Medium</option>
              <option value="Fast">Fast</option>
            </select>
          </label>

          <div style={{ display: "flex", gap: "24px", gridColumn: "span 2", marginTop: "10px" }}>
            <label style={{ display: "flex", gap: 10, alignItems: "center", color: "var(--text-primary)" }}>
              <input name="floweringSeason" type="checkbox" checked={form.floweringSeason} onChange={handleChange} style={{ width: "18px", height: "18px", accentColor: "#14532d" }} />
              Flowering season premium (+25%)
            </label>
            <label style={{ display: "flex", gap: 10, alignItems: "center", color: "var(--text-primary)" }}>
              <input name="airPurification" type="checkbox" checked={form.airPurification} onChange={handleChange} style={{ width: "18px", height: "18px", accentColor: "#14532d" }} />
              Air Purifying
            </label>
            <label style={{ display: "flex", gap: 10, alignItems: "center", color: "var(--text-primary)" }}>
              <input name="petFriendly" type="checkbox" checked={form.petFriendly} onChange={handleChange} style={{ width: "18px", height: "18px", accentColor: "#14532d" }} />
              Pet Friendly
            </label>
          </div>

          <div className="full inline-actions" style={{ marginTop: "20px" }}>
            <button className="btn-primary" type="submit">Save Plant</button>
            <button className="btn-secondary" type="button" onClick={() => navigate("/admin/plants")}>Cancel</button>
          </div>
        </form>
      </div>
    </Layout>
  );
}

export default AddPlant;