import { useEffect, useMemo, useState } from "react";
import { FaTruck, FaStar, FaEnvelope, FaPhone, FaMapMarkerAlt, FaHistory, FaCalendarAlt, FaTimes, FaPlus } from "react-icons/fa";
import Layout from "../components/Layout";
import API from "../services/api";
import "../styles/app-shell.css";
import "../styles/inventory.css";

const fallbackSuppliers = [
  {
    _id: "s-green-valley",
    supplierName: "Green Valley Nursery",
    phone: "+91 98765 43210",
    address: "Haryana, India",
    email: "contact@greenvalley.com",
    rating: 4.8,
    orders: [
      { orderId: "ORD-9921", date: "2025-04-10", amount: 4800, status: "Delivered" },
      { orderId: "ORD-9988", date: "2025-06-01", amount: 6200, status: "Delivered" }
    ],
    purchaseHistory: [
      { itemName: "Monstera plugs", quantity: 50, cost: 3500, date: "2025-04-10" },
      { itemName: "Organic Compost", quantity: 30, cost: 1300, date: "2025-04-10" }
    ]
  },
  {
    _id: "s-bloom-supply",
    supplierName: "Bloom Supply Co.",
    phone: "+91 99876 54321",
    address: "Pune, India",
    email: "sales@bloomsupply.co",
    rating: 4.9,
    orders: [
      { orderId: "ORD-8812", date: "2025-05-01", amount: 3200, status: "Delivered" }
    ],
    purchaseHistory: [
      { itemName: "Peace Lily plugs", quantity: 30, cost: 2400, date: "2025-05-01" }
    ]
  },
  {
    _id: "s-evergreen",
    supplierName: "Evergreen Supplies",
    phone: "+91 88776 65544",
    address: "Kerala, India",
    email: "wholesale@evergreens.in",
    rating: 4.7,
    orders: [
      { orderId: "ORD-7162", date: "2025-03-25", amount: 1500, status: "Delivered" }
    ],
    purchaseHistory: [
      { itemName: "Snake Plant cuttings", quantity: 20, cost: 1200, date: "2025-03-25" }
    ]
  }
];

function Suppliers() {
  const [suppliers, setSuppliers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // Modal / Drawer state
  const [selectedSupplier, setSelectedSupplier] = useState(null);
  const [isAddOpen, setIsAddOpen] = useState(false);

  // New Supplier form state
  const [newSupplier, setNewSupplier] = useState({
    supplierName: "",
    phone: "",
    address: "",
    email: "",
    rating: 4.5
  });

  const loadSuppliers = async () => {
    try {
      const response = await API.get("/suppliers");
      if (response.data && response.data.length > 0) {
        setSuppliers(response.data);
      } else {
        setSuppliers(fallbackSuppliers);
      }
    } catch (error) {
      console.warn("Using offline suppliers fallback.", error);
      setSuppliers(fallbackSuppliers);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSuppliers();
  }, []);

  const filteredSuppliers = useMemo(() => {
    return suppliers.filter((supplier) => 
      `${supplier.supplierName} ${supplier.phone} ${supplier.address}`.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, suppliers]);

  const handleAddSupplier = async (e) => {
    e.preventDefault();
    const payload = {
      ...newSupplier,
      rating: Number(newSupplier.rating || 4.5),
      orders: [],
      purchaseHistory: []
    };

    try {
      const response = await API.post("/suppliers", payload);
      if (response.data) {
        setSuppliers(prev => [response.data, ...prev]);
      }
    } catch (error) {
      const mockNew = {
        _id: "s-" + Date.now(),
        ...payload
      };
      setSuppliers(prev => [mockNew, ...prev]);
    } finally {
      setIsAddOpen(false);
      setNewSupplier({
        supplierName: "",
        phone: "",
        address: "",
        email: "",
        rating: 4.5
      });
    }
  };

  return (
    <Layout>
      <div className="page-title">
        <div>
          <h1 style={{ color: "var(--text-primary)" }}>Supplier Network</h1>
          <p style={{ color: "var(--text-secondary)" }}>Manage wholesale greenhouse nurseries, raw plant material suppliers, and active contracts.</p>
        </div>
        <div className="inline-actions">
          <button onClick={() => setIsAddOpen(true)} className="btn-primary">+ Add New Supplier</button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="inventory-toolbar" style={{ background: "var(--bg-card)", border: "1px solid var(--border-color)", padding: "16px", borderRadius: "12px" }}>
        <input 
          value={search} 
          onChange={(event) => setSearch(event.target.value)} 
          placeholder="Search suppliers by name, phone, or location..." 
          style={{ width: "100%", padding: "10px 12px", border: "1px solid var(--border-color)", borderRadius: "8px", background: "var(--bg-primary)", color: "var(--text-primary)" }}
        />
      </div>

      {/* Cards List */}
      {loading ? (
        <div className="grid-3">
          {[1, 2, 3].map(i => (
            <div key={i} className="panel-card" style={{ height: "220px" }}>
              <div className="skeleton" style={{ height: "24px", marginBottom: "16px" }} />
              <div className="skeleton" style={{ height: "16px", width: "40%", marginBottom: "12px" }} />
              <div className="skeleton" style={{ height: "16px", width: "60%" }} />
            </div>
          ))}
        </div>
      ) : (
        <div className="inventory-grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))" }}>
          {filteredSuppliers.map((supplier) => (
            <div 
              className="inventory-card" 
              key={supplier._id} 
              onClick={() => setSelectedSupplier(supplier)}
              style={{ 
                padding: "24px", 
                borderRadius: "16px", 
                background: "var(--bg-card)", 
                border: "1px solid var(--border-color)",
                cursor: "pointer",
                transition: "transform 0.2s, box-shadow 0.2s"
              }}
            >
              <div className="inventory-card__head" style={{ marginBottom: "16px" }}>
                <strong style={{ fontSize: "1.2rem", color: "var(--primary)" }}>{supplier.supplierName}</strong>
                <span className="badge-pill good" style={{ background: "rgba(132, 204, 22, 0.12)", color: "#14532d", fontWeight: "700" }}>
                  ★ {supplier.rating || "4.5"}
                </span>
              </div>

              <div className="inventory-meta" style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "0.9rem", color: "var(--text-secondary)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <FaPhone color="var(--text-muted)" style={{ minWidth: "16px" }} />
                  <span>{supplier.phone}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <FaEnvelope color="var(--text-muted)" style={{ minWidth: "16px" }} />
                  <span>{supplier.email || "contact@nurseryvendor.com"}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <FaMapMarkerAlt color="var(--text-muted)" style={{ minWidth: "16px" }} />
                  <span>{supplier.address}</span>
                </div>
              </div>

              <div style={{ marginTop: "16px", borderTop: "1px solid var(--border-color)", paddingTop: "12px", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.82rem", color: "var(--text-secondary)" }}>
                <span>Orders Logged: <strong>{supplier.orders ? supplier.orders.length : 0}</strong></span>
                <span style={{ color: "var(--secondary)", fontWeight: "600" }}>View Purchase History →</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Supplier Timeline Details Modal */}
      {selectedSupplier && (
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
            maxWidth: "600px",
            maxHeight: "90vh",
            overflowY: "auto",
            padding: "30px",
            boxShadow: "var(--shadow-xl)",
            border: "1px solid var(--border-color)",
            position: "relative"
          }}>
            <button 
              onClick={() => setSelectedSupplier(null)}
              style={{ position: "absolute", top: "18px", right: "18px", background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer" }}
            >
              <FaTimes size={20} />
            </button>

            <h3 style={{ color: "var(--primary)", fontSize: "1.4rem", marginBottom: "4px" }}>{selectedSupplier.supplierName}</h3>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem", marginBottom: "20px" }}>Vetted Vendor Details & Order Timelines</p>

            {/* Contact details */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", background: "var(--bg-secondary)", borderRadius: "10px", padding: "16px", marginBottom: "24px", fontSize: "0.9rem" }}>
              <div>
                <span style={{ display: "block", fontSize: "0.75rem", color: "var(--text-muted)" }}>Phone Connection</span>
                <strong style={{ color: "var(--text-primary)" }}>{selectedSupplier.phone}</strong>
              </div>
              <div>
                <span style={{ display: "block", fontSize: "0.75rem", color: "var(--text-muted)" }}>Email Inbox</span>
                <strong style={{ color: "var(--text-primary)" }}>{selectedSupplier.email || "contact@vendor.co"}</strong>
              </div>
              <div style={{ gridColumn: "span 2" }}>
                <span style={{ display: "block", fontSize: "0.75rem", color: "var(--text-muted)" }}>Nursery Base Location</span>
                <strong style={{ color: "var(--text-primary)" }}>{selectedSupplier.address}</strong>
              </div>
            </div>

            {/* Purchase History log */}
            <div style={{ marginBottom: "24px" }}>
              <h4 style={{ fontSize: "1rem", color: "var(--primary)", marginBottom: "12px", display: "flex", alignItems: "center", gap: "8px" }}>
                <FaHistory /> Supplied Material Batches
              </h4>
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.85rem" }}>
                  <thead>
                    <tr style={{ borderBottom: "2px solid var(--border-color)", textAlign: "left", color: "var(--text-secondary)" }}>
                      <th style={{ padding: "6px" }}>Item Name</th>
                      <th style={{ padding: "6px", textAlign: "right" }}>Qty</th>
                      <th style={{ padding: "6px", textAlign: "right" }}>Cost</th>
                      <th style={{ padding: "6px" }}>Ref. Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedSupplier.purchaseHistory && selectedSupplier.purchaseHistory.length > 0 ? (
                      selectedSupplier.purchaseHistory.map((item, idx) => (
                        <tr key={idx} style={{ borderBottom: "1px solid var(--border-color)", color: "var(--text-primary)" }}>
                          <td style={{ padding: "8px 6px" }}>{item.itemName}</td>
                          <td style={{ padding: "8px 6px", textAlign: "right" }}>{item.quantity}</td>
                          <td style={{ padding: "8px 6px", textAlign: "right", fontWeight: "600" }}>₹{item.cost}</td>
                          <td style={{ padding: "8px 6px" }}>{item.date ? item.date.split("T")[0] : ""}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="4" style={{ padding: "10px", textAlign: "center", color: "var(--text-muted)" }}>No purchase histories recorded.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Active Orders timeline logs */}
            <div>
              <h4 style={{ fontSize: "1rem", color: "var(--primary)", marginBottom: "12px", display: "flex", alignItems: "center", gap: "8px" }}>
                <FaCalendarAlt /> Transactional Purchase Orders
              </h4>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {selectedSupplier.orders && selectedSupplier.orders.length > 0 ? (
                  selectedSupplier.orders.map((ord) => (
                    <div 
                      key={ord.orderId}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "10px 14px",
                        border: "1px solid var(--border-color)",
                        borderRadius: "8px",
                        fontSize: "0.85rem"
                      }}
                    >
                      <div>
                        <strong style={{ color: "var(--text-primary)" }}>{ord.orderId}</strong>
                        <span style={{ color: "var(--text-secondary)", marginLeft: "10px" }}>{ord.date ? ord.date.split("T")[0] : ""}</span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <strong style={{ color: "var(--text-primary)" }}>₹{ord.amount}</strong>
                        <span className="badge-pill good" style={{ background: ord.status === "Delivered" ? "#dcfce7" : "#fffbeb", color: ord.status === "Delivered" ? "#14532d" : "#d97706", fontSize: "0.75rem", padding: "2px 8px" }}>
                          {ord.status}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div style={{ color: "var(--text-muted)", fontSize: "0.85rem", padding: "10px 0" }}>No purchase orders currently pending.</div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Supplier Modal */}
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
            maxWidth: "440px",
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
              <FaTruck /> Add Supplier Vendor
            </h3>

            <form onSubmit={handleAddSupplier} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <label style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                Supplier/Nursery Name:
                <input 
                  type="text" 
                  required
                  value={newSupplier.supplierName}
                  onChange={(e) => setNewSupplier(prev => ({ ...prev, supplierName: e.target.value }))}
                  placeholder="e.g. Flora Farms Ltd"
                  style={{ width: "100%", padding: "10px", marginTop: "4px", border: "1px solid var(--border-color)", borderRadius: "6px", background: "var(--bg-primary)", color: "var(--text-primary)" }}
                />
              </label>

              <label style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                Phone Number:
                <input 
                  type="text" 
                  required
                  value={newSupplier.phone}
                  onChange={(e) => setNewSupplier(prev => ({ ...prev, phone: e.target.value }))}
                  placeholder="e.g. +91 99988 88877"
                  style={{ width: "100%", padding: "10px", marginTop: "4px", border: "1px solid var(--border-color)", borderRadius: "6px", background: "var(--bg-primary)", color: "var(--text-primary)" }}
                />
              </label>

              <label style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                Email Address:
                <input 
                  type="email" 
                  required
                  value={newSupplier.email}
                  onChange={(e) => setNewSupplier(prev => ({ ...prev, email: e.target.value }))}
                  placeholder="name@domain.com"
                  style={{ width: "100%", padding: "10px", marginTop: "4px", border: "1px solid var(--border-color)", borderRadius: "6px", background: "var(--bg-primary)", color: "var(--text-primary)" }}
                />
              </label>

              <label style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                Nursery Base Address:
                <input 
                  type="text" 
                  required
                  value={newSupplier.address}
                  onChange={(e) => setNewSupplier(prev => ({ ...prev, address: e.target.value }))}
                  placeholder="e.g. Delhi, India"
                  style={{ width: "100%", padding: "10px", marginTop: "4px", border: "1px solid var(--border-color)", borderRadius: "6px", background: "var(--bg-primary)", color: "var(--text-primary)" }}
                />
              </label>

              <label style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                Initial Rating Star (1-5):
                <input 
                  type="number" 
                  min="1" 
                  max="5" 
                  step="0.1"
                  required
                  value={newSupplier.rating}
                  onChange={(e) => setNewSupplier(prev => ({ ...prev, rating: e.target.value }))}
                  placeholder="e.g. 4.8"
                  style={{ width: "100%", padding: "10px", marginTop: "4px", border: "1px solid var(--border-color)", borderRadius: "6px", background: "var(--bg-primary)", color: "var(--text-primary)" }}
                />
              </label>

              <button type="submit" className="btn-primary" style={{ marginTop: "10px", padding: "12px", width: "100%" }}>
                Register Supplier Profile
              </button>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
}

export default Suppliers;