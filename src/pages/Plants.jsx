import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FaSearch, FaFileCsv, FaFilePdf, FaLeaf, FaTimes, FaPlus, FaCalendarAlt, FaSort } from "react-icons/fa";
import Layout from "../components/Layout";
import StatusBadge from "../components/StatusBadge";
import API from "../services/api";
import "../styles/app-shell.css";
import "../styles/inventory.css";

function Plants() {
  const [plants, setPlants] = useState([]);
  const [search, setSearch] = useState("");
  const [stageFilter, setStageFilter] = useState("All");
  
  // Sort State
  const [sortField, setSortField] = useState("plantName");
  const [sortOrder, setSortOrder] = useState("asc");

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Selected Plant for Lifecycle Timeline Drawer
  const [timelinePlant, setTimelinePlant] = useState(null);
  const [newTimelineStage, setNewTimelineStage] = useState("Sapling");
  const [newTimelineNotes, setNewTimelineNotes] = useState("");

  // Fetch plant inventory
  const fetchPlants = async () => {
    try {
      const response = await API.get("/plants");
      setPlants(response.data || []);
    } catch (error) {
      console.error("Error loading plants:", error);
    }
  };

  useEffect(() => {
    fetchPlants();
  }, []);

  // Filter & Search Logic
  const filteredPlants = useMemo(() => {
    let result = plants.filter((plant) => {
      const nameMatch = plant.plantName.toLowerCase().includes(search.toLowerCase());
      const batchMatch = plant.batchNumber.toLowerCase().includes(search.toLowerCase());
      const supplierMatch = (plant.supplier || "").toLowerCase().includes(search.toLowerCase());
      
      const matchesSearch = nameMatch || batchMatch || supplierMatch;
      const matchesStage = stageFilter === "All" || plant.stage === stageFilter;
      
      return matchesSearch && matchesStage;
    });

    // Sorting Logic
    result.sort((a, b) => {
      let valA = a[sortField];
      let valB = b[sortField];

      // Convert to numbers if applicable
      if (sortField === "quantity" || sortField === "currentPrice" || sortField === "basePrice") {
        valA = Number(valA || 0);
        valB = Number(valB || 0);
      } else {
        valA = String(valA || "").toLowerCase();
        valB = String(valB || "").toLowerCase();
      }

      if (valA < valB) return sortOrder === "asc" ? -1 : 1;
      if (valA > valB) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });

    return result;
  }, [plants, search, stageFilter, sortField, sortOrder]);

  // Pagination Logic
  const totalPages = Math.ceil(filteredPlants.length / itemsPerPage);
  const paginatedPlants = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredPlants.slice(start, start + itemsPerPage);
  }, [filteredPlants, currentPage]);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(prev => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
    setCurrentPage(1);
  };

  // CSV Export Utility
  const handleExportCSV = () => {
    const headers = ["Plant Name", "Batch Number", "Date", "Stage", "Quantity", "Base Price", "Current Price", "Health", "Supplier"];
    const csvRows = [headers.join(",")];

    filteredPlants.forEach((plant) => {
      const row = [
        `"${plant.plantName}"`,
        `"${plant.batchNumber}"`,
        `"${plant.batchDate ? plant.batchDate.split("T")[0] : ""}"`,
        `"${plant.stage}"`,
        plant.quantity,
        plant.basePrice,
        plant.currentPrice,
        `"${plant.health}"`,
        `"${plant.supplier}"`
      ];
      csvRows.push(row.join(","));
    });

    const csvContent = "data:text/csv;charset=utf-8," + csvRows.join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Nursery_Plants_Inventory_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // PDF Export Utility (Print Report)
  const handleExportPDF = () => {
    const printWindow = window.open("", "_blank");
    printWindow.document.write(`
      <html>
        <head>
          <title>Nursery Plant Inventory Report</title>
          <style>
            body { font-family: sans-serif; padding: 20px; }
            h1 { color: #14532d; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background-color: #f2f2f2; }
          </style>
        </head>
        <body>
          <h1>Nursery Tracker - Plants Inventory Audit</h1>
          <p>Generated on: ${new Date().toLocaleString()}</p>
          <table>
            <thead>
              <tr>
                <th>Plant Name</th>
                <th>Batch</th>
                <th>Stage</th>
                <th>Qty</th>
                <th>Current Price</th>
                <th>Health</th>
                <th>Supplier</th>
              </tr>
            </thead>
            <tbody>
              ${filteredPlants.map(p => `
                <tr>
                  <td>${p.plantName}</td>
                  <td>${p.batchNumber}</td>
                  <td>${p.stage}</td>
                  <td>${p.quantity}</td>
                  <td>₹${p.currentPrice}</td>
                  <td>${p.health}</td>
                  <td>${p.supplier}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this plant batch?")) {
      try {
        await API.delete(`/plants/${id}`);
        setPlants((current) => current.filter((plant) => plant._id !== id));
      } catch (error) {
        console.error("Error deleting plant:", error);
      }
    }
  };

  // Add Dynamic Timeline event handler
  const handleAddTimelineEvent = async (e) => {
    e.preventDefault();
    if (!timelinePlant) return;

    const newEvent = {
      date: new Date().toISOString(),
      stage: newTimelineStage,
      notes: newTimelineNotes || "Growth stage update logged."
    };

    const updatedTimeline = [...(timelinePlant.growthTimeline || []), newEvent];
    
    try {
      // API call to update plant details
      const response = await API.put(`/plants/${timelinePlant._id}`, {
        ...timelinePlant,
        stage: newTimelineStage, // update current stage
        growthTimeline: updatedTimeline
      });

      if (response.data) {
        setTimelinePlant(response.data);
        // Refresh plants list
        fetchPlants();
        setNewTimelineNotes("");
      }
    } catch (error) {
      console.error("Error adding timeline event:", error);
    }
  };

  return (
    <Layout>
      <div className="page-title">
        <div>
          <h1 style={{ fontSize: "1.8rem", color: "var(--text-primary)" }}>Plant Inventory</h1>
          <p style={{ color: "var(--text-secondary)" }}>Track individual growth stages, pricing multipliers, and root care histories.</p>
        </div>
        <div className="inline-actions">
          <button onClick={handleExportCSV} className="btn-secondary" style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
            <FaFileCsv /> Export CSV
          </button>
          <button onClick={handleExportPDF} className="btn-secondary" style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
            <FaFilePdf /> Export PDF
          </button>
          <Link to="/admin/add-plant" className="btn-primary">+ Add Plant</Link>
        </div>
      </div>

      {/* Toolbar */}
      <div className="inventory-toolbar" style={{ display: "flex", gap: "16px", background: "var(--bg-card)", border: "1px solid var(--border-color)", borderRadius: "12px", padding: "16px" }}>
        <div style={{ position: "relative", flex: 1 }}>
          <FaSearch style={{ position: "absolute", left: "12px", top: "14px", color: "var(--text-muted)" }} />
          <input 
            value={search} 
            onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }} 
            placeholder="Search plant name, batch, or supplier..." 
            style={{ width: "100%", padding: "10px 12px 10px 36px", border: "1px solid var(--border-color)", borderRadius: "8px", background: "var(--bg-primary)" }}
          />
        </div>
        <select 
          value={stageFilter} 
          onChange={(e) => { setStageFilter(e.target.value); setCurrentPage(1); }}
          style={{ padding: "10px 14px", border: "1px solid var(--border-color)", borderRadius: "8px", background: "var(--bg-card)", color: "var(--text-primary)" }}
        >
          <option value="All">All Growth Stages</option>
          <option value="Sapling">Sapling</option>
          <option value="Semi-Mature">Semi-Mature</option>
          <option value="Ready for Sale">Ready for Sale</option>
        </select>
      </div>

      {/* Data Table */}
      <div className="table-shell" style={{ background: "var(--bg-card)", border: "1px solid var(--border-color)", borderRadius: "16px" }}>
        <table className="data-table">
          <thead>
            <tr>
              <th onClick={() => handleSort("plantName")} style={{ cursor: "pointer" }}>
                Plant Name <FaSort size={12} style={{ marginLeft: "4px" }} />
              </th>
              <th onClick={() => handleSort("batchNumber")} style={{ cursor: "pointer" }}>
                Batch <FaSort size={12} style={{ marginLeft: "4px" }} />
              </th>
              <th onClick={() => handleSort("stage")} style={{ cursor: "pointer" }}>
                Growth <FaSort size={12} style={{ marginLeft: "4px" }} />
              </th>
              <th onClick={() => handleSort("quantity")} style={{ cursor: "pointer", textAlign: "right" }}>
                Quantity <FaSort size={12} style={{ marginLeft: "4px" }} />
              </th>
              <th onClick={() => handleSort("currentPrice")} style={{ cursor: "pointer", textAlign: "right" }}>
                Price <FaSort size={12} style={{ marginLeft: "4px" }} />
              </th>
              <th>Health</th>
              <th>Supplier</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedPlants.map((plant) => (
              <tr key={plant._id}>
                <td>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <img 
                      src={plant.image || "https://images.unsplash.com/photo-1545815534-ddfb5b486a7b?w=80&h=80&fit=crop"} 
                      alt={plant.plantName}
                      style={{ width: "36px", height: "36px", borderRadius: "6px", objectFit: "cover", border: "1px solid var(--border-color)" }}
                    />
                    <strong style={{ color: "var(--text-primary)" }}>{plant.plantName}</strong>
                  </div>
                </td>
                <td style={{ color: "var(--text-secondary)" }}>{plant.batchNumber}</td>
                <td>
                  <span className="badge-pill good" style={{ background: plant.stage === "Ready for Sale" ? "#dcfce7" : "#f1f5f9", color: plant.stage === "Ready for Sale" ? "#14532d" : "#475569" }}>
                    {plant.stage}
                  </span>
                </td>
                <td style={{ textAlign: "right", color: "var(--text-primary)" }}>{plant.quantity}</td>
                <td style={{ textAlign: "right", color: "var(--text-primary)", fontWeight: "600" }}>
                  ₹{plant.currentPrice} 
                  <span style={{ display: "block", fontSize: "0.75rem", color: "var(--text-secondary)", fontWeight: "400" }}>
                    Base: ₹{plant.basePrice}
                  </span>
                </td>
                <td><StatusBadge status={plant.health} /></td>
                <td style={{ color: "var(--text-secondary)" }}>{plant.supplier}</td>
                <td>
                  <div className="action-group">
                    <button 
                      onClick={() => setTimelinePlant(plant)}
                      className="btn-secondary" 
                      style={{ padding: "6px 12px", fontSize: "0.8rem", display: "inline-flex", alignItems: "center", gap: "4px" }}
                    >
                      <FaCalendarAlt /> Timeline
                    </button>
                    <Link to={`/admin/edit-plant/${plant._id}`} className="btn-secondary" style={{ padding: "6px 12px", fontSize: "0.8rem" }}>
                      Edit
                    </Link>
                    <button onClick={() => handleDelete(plant._id)} className="btn-danger" style={{ padding: "6px 12px", fontSize: "0.8rem" }}>
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredPlants.length === 0 && <div className="empty-state">No plants match your search.</div>}
      </div>

      {/* Pagination Bar */}
      {totalPages > 1 && (
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "16px" }}>
          <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
            Showing page <strong>{currentPage}</strong> of <strong>{totalPages}</strong> ({filteredPlants.length} items total)
          </span>
          <div style={{ display: "flex", gap: "8px" }}>
            <button 
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              className="btn-secondary"
              style={{ opacity: currentPage === 1 ? 0.5 : 1, cursor: currentPage === 1 ? "not-allowed" : "pointer" }}
            >
              Previous
            </button>
            <button 
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              className="btn-secondary"
              style={{ opacity: currentPage === totalPages ? 0.5 : 1, cursor: currentPage === totalPages ? "not-allowed" : "pointer" }}
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Growth Timeline / Lifecycle Drawer */}
      {timelinePlant && (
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
            maxWidth: "500px",
            padding: "24px",
            boxShadow: "var(--shadow-xl)",
            border: "1px solid var(--border-color)",
            position: "relative"
          }}>
            <button 
              onClick={() => { setTimelinePlant(null); setNewTimelineNotes(""); }}
              style={{ position: "absolute", top: "16px", right: "16px", background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer" }}
            >
              <FaTimes size={18} />
            </button>

            <h3 style={{ color: "var(--primary)", fontSize: "1.3rem", marginBottom: "8px" }}>Growth Timeline</h3>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem", marginBottom: "20px" }}>
              Batch: <strong>{timelinePlant.batchNumber}</strong> | Current Stage: <strong>{timelinePlant.stage}</strong>
            </p>

            {/* Timeline Vertical Stack */}
            <div style={{
              maxHeight: "220px",
              overflowY: "auto",
              paddingLeft: "10px",
              borderLeft: "2px solid var(--border-color)",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              marginBottom: "24px"
            }}>
              {timelinePlant.growthTimeline && timelinePlant.growthTimeline.length > 0 ? (
                timelinePlant.growthTimeline.map((evt, idx) => (
                  <div key={idx} style={{ position: "relative" }}>
                    {/* Dot */}
                    <div style={{
                      position: "absolute",
                      left: "-16px",
                      top: "4px",
                      width: "10px",
                      height: "10px",
                      borderRadius: "50%",
                      background: "var(--primary)"
                    }} />
                    <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block" }}>
                      {evt.date ? evt.date.split("T")[0] : ""}
                    </span>
                    <strong style={{ fontSize: "0.9rem", color: "var(--text-primary)" }}>{evt.stage}</strong>
                    <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", margin: "4px 0 0" }}>{evt.notes}</p>
                  </div>
                ))
              ) : (
                <div style={{ padding: "10px 0", color: "var(--text-muted)", fontSize: "0.85rem" }}>
                  No historical growth events logged. Add the initial setup event below.
                </div>
              )}
            </div>

            {/* Log New Stage Form */}
            <form onSubmit={handleAddTimelineEvent} style={{ borderTop: "1px solid var(--border-color)", paddingTop: "16px" }}>
              <h4 style={{ fontSize: "0.95rem", color: "var(--text-primary)", marginBottom: "12px" }}>Update Growth Stage</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <label style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                  Select Growth Stage:
                  <select 
                    value={newTimelineStage} 
                    onChange={(e) => setNewTimelineStage(e.target.value)}
                    style={{ width: "100%", padding: "8px", marginTop: "4px", border: "1px solid var(--border-color)", borderRadius: "6px", background: "var(--bg-card)", color: "var(--text-primary)" }}
                  >
                    <option value="Sapling">Sapling</option>
                    <option value="Semi-Mature">Semi-Mature</option>
                    <option value="Ready for Sale">Ready for Sale</option>
                  </select>
                </label>
                <label style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                  Timeline Notes:
                  <input 
                    type="text" 
                    value={newTimelineNotes} 
                    onChange={(e) => setNewTimelineNotes(e.target.value)}
                    placeholder="e.g. Added root boosters. Repotted."
                    style={{ width: "100%", padding: "8px", marginTop: "4px", border: "1px solid var(--border-color)", borderRadius: "6px", background: "var(--bg-primary)" }}
                    required
                  />
                </label>
                <button type="submit" className="btn-primary" style={{ marginTop: "8px", padding: "10px", width: "100%", fontSize: "0.9rem", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "6px" }}>
                  <FaPlus /> Log Lifecycle Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
}

export default Plants;