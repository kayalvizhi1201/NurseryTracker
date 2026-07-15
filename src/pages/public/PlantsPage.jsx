import { useState, useEffect, useMemo } from "react";
import { FaSearch, FaLeaf, FaTimes, FaSun, FaTint, FaWind, FaPaw, FaAward, FaHeart } from "react-icons/fa";
import ConsultationForm from "../../components/ConsultationForm";
import API from "../../services/api";
import "../../styles/public-site.css";

const fallbackPlants = [
  {
    plantName: "Monstera Deliciosa",
    batchNumber: "B-1001",
    batchDate: new Date("2025-04-12"),
    stage: "Semi-Mature",
    quantity: 48,
    basePrice: 180,
    currentPrice: 216,
    health: "Healthy",
    floweringSeason: false,
    supplier: "Green Valley Nursery",
    category: "Indoor",
    image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=600&h=600&fit=crop",
    sunlight: "Indirect Light",
    water: "Moderate",
    humidity: "High",
    fertilizer: "Liquid Organic",
    growthSpeed: "Fast",
    airPurification: true,
    petFriendly: false,
    benefits: ["Air Purifying", "Stress Relief", "Aesthetic Value"],
    careInstructions: [
      "Water thoroughly when topsoil is dry",
      "Wipe broad leaves to maximize light absorption",
      "Avoid direct direct hot sun rays"
    ],
    growthTimeline: [
      { stage: "Sapling", notes: "Arrived as a fresh plug batch", date: new Date("2025-04-12") },
      { stage: "Semi-Mature", notes: "Developed splits in main leaves", date: new Date("2025-05-15") }
    ]
  },
  {
    plantName: "Peace Lily",
    batchNumber: "B-1002",
    batchDate: new Date("2025-05-03"),
    stage: "Ready for Sale",
    quantity: 24,
    basePrice: 260,
    currentPrice: 390,
    health: "Needs Care",
    floweringSeason: true,
    supplier: "Bloom Supply Co.",
    category: "Flowering",
    image: "https://images.unsplash.com/photo-1695556557825-97adbe470fd6?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    sunlight: "Low Light",
    water: "High",
    humidity: "Medium",
    fertilizer: "Bloom Boost Liquid",
    growthSpeed: "Medium",
    airPurification: true,
    petFriendly: false,
    benefits: ["Cleans Benzene", "Adds Humidity", "Beautiful Blooms"],
    careInstructions: [
      "Keep soil moist but not soggy",
      "Provide shade or north-facing window light",
      "Watch for drooping leaves as a watering cue"
    ],
    growthTimeline: [
      { stage: "Sapling", notes: "Seedlings planted", date: new Date("2025-05-03") },
      { stage: "Ready for Sale", notes: "Multiple active white flowers showing", date: new Date("2025-06-20") }
    ]
  },
  {
    plantName: "Snake Plant",
    batchNumber: "B-1003",
    batchDate: new Date("2025-03-28"),
    stage: "Sapling",
    quantity: 15,
    basePrice: 120,
    currentPrice: 120,
    health: "Healthy",
    floweringSeason: false,
    supplier: "Evergreen Supplies",
    category: "Indoor",
    image: "https://images.unsplash.com/photo-1618220179428-22790b461013?w=600&h=600&fit=crop",
    sunlight: "Low Light",
    water: "Low",
    humidity: "Low",
    fertilizer: "Slow Release Granules",
    growthSpeed: "Slow",
    airPurification: true,
    petFriendly: true,
    benefits: ["Oxygen at Night", "Tolerates Neglect", "Fits narrow spaces"],
    careInstructions: [
      "Allow soil to dry out completely between waterings",
      "Avoid getting water in the leaf rosettes",
      "Thrives in almost any light conditions"
    ],
    growthTimeline: [
      { stage: "Sapling", notes: "Rhizome offsets separated and potted", date: new Date("2025-03-28") }
    ]
  },
  {
    plantName: "Marigold",
    batchNumber: "B-1004",
    batchDate: new Date("2025-05-10"),
    stage: "Ready for Sale",
    quantity: 60,
    basePrice: 60,
    currentPrice: 90,
    health: "Healthy",
    floweringSeason: true,
    supplier: "Green Valley Nursery",
    category: "Flowering",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0-iS-j3lwOE2EuYzTuKvzlC9p9RhPDdulq899Je1hBQ&s=10",
    sunlight: "Direct Sunlight",
    water: "Moderate",
    humidity: "Medium",
    fertilizer: "Organic Potash",
    growthSpeed: "Fast",
    airPurification: false,
    petFriendly: true,
    benefits: ["Repels mosquitoes", "Bright golden blooms", "Vibrant festive value"],
    careInstructions: [
      "Place in full bright daily sun rays",
      "Water soil directly; avoid wetting foliage",
      "Pinch back active shoots to encourage branching"
    ],
    growthTimeline: [
      { stage: "Sapling", notes: "Seeds germinated under nursery shade", date: new Date("2025-05-10") }
    ]
  },
  {
    plantName: "Daisy",
    batchNumber: "B-1005",
    batchDate: new Date("2025-05-12"),
    stage: "Ready for Sale",
    quantity: 40,
    basePrice: 80,
    currentPrice: 120,
    health: "Healthy",
    floweringSeason: true,
    supplier: "Bloom Supply Co.",
    category: "Flowering",
    image: "https://images.unsplash.com/photo-1560717789-0ac7c58ac90a?w=600&h=600&fit=crop",
    sunlight: "Direct Sunlight",
    water: "Moderate",
    humidity: "Medium",
    fertilizer: "Balanced NPK liquid",
    growthSpeed: "Medium",
    airPurification: false,
    petFriendly: true,
    benefits: ["Pollinator Magnet", "Low maintenance", "Delightful accents"],
    careInstructions: [
      "Ensure well-draining garden soil",
      "Water whenever top 1 inch is dry",
      "Remove spent flower heads (deadhead) regularly"
    ],
    growthTimeline: [
      { stage: "Sapling", notes: "Plugs potted in nursery rows", date: new Date("2025-05-12") }
    ]
  },
  {
    plantName: "Jasmine",
    batchNumber: "B-1006",
    batchDate: new Date("2025-04-18"),
    stage: "Semi-Mature",
    quantity: 30,
    basePrice: 130,
    currentPrice: 156,
    health: "Healthy",
    floweringSeason: true,
    supplier: "Evergreen Supplies",
    category: "Flowering",
    image: "https://images.unsplash.com/photo-1508784411316-02b8cd4d3a3a?w=600&h=600&fit=crop",
    sunlight: "Direct Sunlight",
    water: "High",
    humidity: "High",
    fertilizer: "Slow-release Organic Pellets",
    growthSpeed: "Fast",
    airPurification: true,
    petFriendly: false,
    benefits: ["Exotic fragrance", "Natural stress reliever", "Climbing climber design"],
    careInstructions: [
      "Provide a trellis or stake support structure",
      "Keep soil moist; mist leaves on dry days",
      "Prune immediately after flowering season ends"
    ],
    growthTimeline: [
      { stage: "Sapling", notes: "Vine cuttings rooted in coco-peat", date: new Date("2025-04-18") }
    ]
  },
  {
    plantName: "Tulip",
    batchNumber: "B-1007",
    batchDate: new Date("2025-03-10"),
    stage: "Ready for Sale",
    quantity: 20,
    basePrice: 200,
    currentPrice: 300,
    health: "Healthy",
    floweringSeason: true,
    supplier: "Bloom Supply Co.",
    category: "Flowering",
    image: "https://images.unsplash.com/photo-1520763185298-1b434c919102?w=600&h=600&fit=crop",
    sunlight: "Indirect Light",
    water: "Moderate",
    humidity: "Low",
    fertilizer: "Bulb Starter Feed",
    growthSpeed: "Medium",
    airPurification: false,
    petFriendly: false,
    benefits: ["Striking cup-shape bloom", "Premium spring aesthetic", "Gift favourite"],
    careInstructions: [
      "Plant in cool potting soil locations",
      "Do not water logs; roots are prone to bulb rot",
      "Provide afternoon shade to prolong blossom duration"
    ],
    growthTimeline: [
      { stage: "Sapling", notes: "Bulbs sprouted in cold-frames", date: new Date("2025-03-10") }
    ]
  },
  {
    plantName: "Sunflower",
    batchNumber: "B-1008",
    batchDate: new Date("2025-05-01"),
    stage: "Ready for Sale",
    quantity: 35,
    basePrice: 80,
    currentPrice: 120,
    health: "Healthy",
    floweringSeason: true,
    supplier: "Green Valley Nursery",
    category: "Flowering",
    image: "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=600&h=600&fit=crop",
    sunlight: "Direct Sunlight",
    water: "High",
    humidity: "Medium",
    fertilizer: "High-Nitrogen Composts",
    growthSpeed: "Fast",
    airPurification: false,
    petFriendly: true,
    benefits: ["Helps bees populate", "Giant cheerful blooms", "Edible seeds yield"],
    careInstructions: [
      "Requires minimum 6-8 hours of direct hot sun",
      "Stake tall stems in windy areas to avoid snapping",
      "Water deeply around root zone weekly"
    ],
    growthTimeline: [
      { stage: "Sapling", notes: "Quick germinating seeds potted", date: new Date("2025-05-01") }
    ]
  },
  {
    plantName: "Tulsi (Holy Basil)",
    batchNumber: "B-1009",
    batchDate: new Date("2025-04-05"),
    stage: "Ready for Sale",
    quantity: 50,
    basePrice: 50,
    currentPrice: 75,
    health: "Healthy",
    floweringSeason: false,
    supplier: "Evergreen Supplies",
    category: "Indoor",
    image: "https://images.unsplash.com/photo-1665479754958-1a8bdc47cc0d?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    sunlight: "Direct Sunlight",
    water: "Moderate",
    humidity: "High",
    fertilizer: "Neem Cake Organic",
    growthSpeed: "Fast",
    airPurification: true,
    petFriendly: true,
    benefits: ["Medicinal leaves", "Purifies surrounding air", "Aromatic environment"],
    careInstructions: [
      "Place in bright sunny balconies or windows",
      "Pinch off leaf node tips to increase bushiness",
      "Protect from freezing cold winter drafts"
    ],
    growthTimeline: [
      { stage: "Sapling", notes: "Seedlings separated into 4-inch clay pots", date: new Date("2025-04-05") }
    ]
  },
  {
    plantName: "Aloe Vera",
    batchNumber: "B-1010",
    batchDate: new Date("2025-03-15"),
    stage: "Ready for Sale",
    quantity: 45,
    basePrice: 100,
    currentPrice: 150,
    health: "Healthy",
    floweringSeason: false,
    supplier: "Green Valley Nursery",
    category: "Indoor",
    image: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?w=600&h=600&fit=crop",
    sunlight: "Indirect Light",
    water: "Low",
    humidity: "Low",
    fertilizer: "Succulent Organic Feed",
    growthSpeed: "Slow",
    airPurification: true,
    petFriendly: false,
    benefits: ["Medicinal soothing gel", "Highly drought resistant", "Oxygenates bedroom air"],
    careInstructions: [
      "Only water when potting mix is completely bone dry",
      "Provide bright indirect filtered sunlight",
      "Ensure container has large bottom drain outlets"
    ],
    growthTimeline: [
      { stage: "Sapling", notes: "Offsets divided from mother plant", date: new Date("2025-03-15") }
    ]
  },
  {
    plantName: "Golden Pothos",
    batchNumber: "B-1011",
    batchDate: new Date("2025-05-02"),
    stage: "Sapling",
    quantity: 60,
    basePrice: 90,
    currentPrice: 90,
    health: "Healthy",
    floweringSeason: false,
    supplier: "Evergreen Supplies",
    category: "Indoor",
    image: "https://images.unsplash.com/photo-1596547610122-e42426f5d8d7?w=600&h=600&fit=crop",
    sunlight: "Low Light",
    water: "Moderate",
    humidity: "Medium",
    fertilizer: "Compost tea spray",
    growthSpeed: "Fast",
    airPurification: true,
    petFriendly: false,
    benefits: ["Cleans formaldehyde", "Vining hanging baskets look", "Hard to kill"],
    careInstructions: [
      "Thrives in almost any indoor room location",
      "Let soil dry slightly before next watering",
      "Trim trails to maintain compact bushy form"
    ],
    growthTimeline: [
      { stage: "Sapling", notes: "Node cuttings rooted in fresh peat", date: new Date("2025-05-02") }
    ]
  }
];

function PlantsPage() {
  const [plants, setPlants] = useState([]);

  const handleImageError = (e) => {
    e.target.src = "https://images.unsplash.com/photo-1545241047-6083a3684587?w=500&h=500&fit=crop";
  };

  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [selectedPlant, setSelectedPlant] = useState(null);
  
  // Specific Filters
  const [onlyPetFriendly, setOnlyPetFriendly] = useState(false);
  const [onlyAirPurifying, setOnlyAirPurifying] = useState(false);
  const [sunlightFilter, setSunlightFilter] = useState("All");

  useEffect(() => {
    const fetchPlants = async () => {
      try {
        const response = await API.get("/plants");
        if (response.data && response.data.length > 0) {
          // Filter to show only items that are either ready for sale or have quantities
          setPlants(response.data);
        } else {
          setPlants(fallbackPlants);
        }
      } catch (error) {
        console.warn("Using offline plant catalog fallback.", error);
        setPlants(fallbackPlants);
      } finally {
        setLoading(false);
      }
    };
    fetchPlants();
  }, []);

  const categories = useMemo(() => {
    const list = new Set(plants.map(p => p.category).filter(Boolean));
    return ["All", ...Array.from(list)];
  }, [plants]);

  const filteredPlants = useMemo(() => {
    return plants.filter((plant) => {
      const matchesSearch = plant.plantName.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = categoryFilter === "All" || plant.category === categoryFilter;
      const matchesPet = !onlyPetFriendly || plant.petFriendly;
      const matchesAir = !onlyAirPurifying || plant.airPurification;
      const matchesSun = sunlightFilter === "All" || 
        (plant.sunlight && plant.sunlight.toLowerCase().includes(sunlightFilter.toLowerCase()));

      return matchesSearch && matchesCategory && matchesPet && matchesAir && matchesSun;
    });
  }, [plants, search, categoryFilter, onlyPetFriendly, onlyAirPurifying, sunlightFilter]);

  return (
    <main className="public-site">
      {/* Catalog Hero */}
      <section className="section-block" style={{ paddingTop: "120px", paddingBottom: "30px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "20px" }}>
          <div>
            <p className="eyebrow">Online Greenhouse</p>
            <h1 style={{ fontSize: "2.8rem", color: "#14532d", margin: 0 }}>Botanical Boutique</h1>
            <p style={{ color: "#475569", marginTop: "8px", fontSize: "1.05rem" }}>
              Explore certified premium nursery stock, hand-nurtured by master horticulturists.
            </p>
          </div>
          <button 
            className="btn btn-primary"
            onClick={() => {
              document.getElementById("consultation")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Request Custom Consultation
          </button>
        </div>
      </section>

      {/* Main Catalog Workspace */}
      <section className="section-block" style={{ paddingTop: "0px" }}>
        {/* Filters Header */}
        <div style={{
          background: "white",
          borderRadius: "16px",
          padding: "20px",
          boxShadow: "0 4px 20px rgba(15,23,42,0.04)",
          border: "1px solid #e2e8f0",
          marginBottom: "30px"
        }}>
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" }}>
            {/* Search */}
            <div style={{ position: "relative", flex: 1, minWidth: "260px" }}>
              <FaSearch style={{ position: "absolute", left: "14px", top: "15px", color: "#94a3b8" }} />
              <input 
                type="text" 
                placeholder="Search premium plants..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px 16px 10px 42px",
                  border: "1px solid #e2e8f0",
                  borderRadius: "8px",
                  outline: "none",
                  fontSize: "0.95rem"
                }}
              />
            </div>

            {/* Sunlight Selector */}
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "0.85rem", fontWeight: "600", color: "#14532d" }}>Sunlight:</span>
              <select 
                value={sunlightFilter} 
                onChange={(e) => setSunlightFilter(e.target.value)}
                style={{ padding: "8px 12px", border: "1px solid #e2e8f0", borderRadius: "8px", outline: "none", background: "white", fontSize: "0.9rem" }}
              >
                <option value="All">All Levels</option>
                <option value="Indirect">Indirect Light</option>
                <option value="Low">Low Light</option>
                <option value="Bright">Bright Sun</option>
              </select>
            </div>

            {/* Checkbox Filters */}
            <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
              <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", fontSize: "0.9rem", fontWeight: "600", color: "#475569" }}>
                <input 
                  type="checkbox" 
                  checked={onlyPetFriendly} 
                  onChange={(e) => setOnlyPetFriendly(e.target.checked)}
                  style={{ width: "16px", height: "16px", accentColor: "#14532d" }}
                />
                🐶 Pet Friendly
              </label>

              <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", fontSize: "0.9rem", fontWeight: "600", color: "#475569" }}>
                <input 
                  type="checkbox" 
                  checked={onlyAirPurifying} 
                  onChange={(e) => setOnlyAirPurifying(e.target.checked)}
                  style={{ width: "16px", height: "16px", accentColor: "#14532d" }}
                />
                🍃 Air Purifying
              </label>
            </div>
          </div>

          {/* Category Tabs */}
          <div style={{ display: "flex", gap: "10px", marginTop: "20px", flexWrap: "wrap", borderTop: "1px solid #f1f5f9", paddingTop: "16px" }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                style={{
                  padding: "8px 16px",
                  borderRadius: "999px",
                  border: "none",
                  fontWeight: "600",
                  fontSize: "0.85rem",
                  cursor: "pointer",
                  background: categoryFilter === cat ? "#14532d" : "#f1f5f9",
                  color: categoryFilter === cat ? "white" : "#475569",
                  transition: "all 0.2s"
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* E-Commerce Cards Grid */}
        {loading ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "30px" }}>
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="plant-card" style={{ height: "360px", padding: "16px" }}>
                <div className="skeleton" style={{ height: "200px", borderRadius: "12px", marginBottom: "16px" }} />
                <div className="skeleton" style={{ width: "60%", height: "20px", marginBottom: "12px" }} />
                <div className="skeleton" style={{ width: "80%", height: "16px", marginBottom: "8px" }} />
                <div className="skeleton" style={{ width: "40%", height: "24px" }} />
              </div>
            ))}
          </div>
        ) : (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "30px" }}>
              {filteredPlants.map((plant) => (
                <div 
                  key={plant._id} 
                  className="plant-card"
                  onClick={() => setSelectedPlant(plant)}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    padding: "16px",
                    borderRadius: "20px",
                    border: "1px solid #e2e8f0",
                    background: "white",
                    cursor: "pointer",
                    overflow: "hidden"
                  }}
                >
                  <div>
                    {/* Thumbnail Image */}
                    <div style={{
                      width: "100%",
                      height: "220px",
                      borderRadius: "14px",
                      overflow: "hidden",
                      background: "#e8f5e9",
                      position: "relative",
                      marginBottom: "16px"
                    }}>
                      <img 
                        src={plant.image || "https://images.unsplash.com/photo-1545815534-ddfb5b486a7b?w=400&h=400&fit=crop"} 
                        alt={plant.plantName}
                        onError={handleImageError}
                        style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.3s ease" }}
                        className="plant-card-img"
                      />
                      {plant.airPurification && (
                        <span style={{ position: "absolute", top: "12px", left: "12px", background: "#dcfce7", color: "#14532d", padding: "4px 10px", borderRadius: "999px", fontSize: "0.75rem", fontWeight: "700" }}>
                          🍃 Clean Air
                        </span>
                      )}
                    </div>

                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
                      <span style={{ fontSize: "0.75rem", color: "#64748b", textTransform: "uppercase", letterSpacing: "1px", fontWeight: "700" }}>
                        {plant.category || "Indoor"}
                      </span>
                      <span style={{ fontSize: "0.75rem", background: "#f1f5f9", color: "#475569", padding: "2px 8px", borderRadius: "4px", fontWeight: "600" }}>
                        {plant.sunlight || "Indirect Light"}
                      </span>
                    </div>

                    <h3 style={{ fontSize: "1.2rem", color: "#14532d", margin: "0 0 8px" }}>{plant.plantName}</h3>
                    <p style={{ color: "#64748b", fontSize: "0.88rem", margin: "0 0 12px", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden", height: "36px" }}>
                      {plant.careInstructions ? plant.careInstructions[0] : "Easy care houseplant suited for workspaces."}
                    </p>
                  </div>

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #f1f5f9", paddingTop: "12px", marginTop: "12px" }}>
                    <span style={{ fontSize: "1.3rem", fontWeight: "700", color: "#14532d" }}>₹{plant.currentPrice}</span>
                    <span style={{ fontSize: "0.85rem", color: "#22c55e", fontWeight: "700", display: "flex", alignItems: "center", gap: "4px" }}>
                      View Details →
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {filteredPlants.length === 0 && (
              <div style={{ textAlign: "center", padding: "60px 0", color: "#64748b" }}>
                <FaLeaf size={48} style={{ opacity: 0.3, marginBottom: "16px" }} />
                <h3>No Plants Found</h3>
                <p>Try refining your filters or search keywords.</p>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Consultation Section */}
      <section id="consultation" style={{ background: "#f8fafc", borderTop: "1px solid #e2e8f0" }}>
        <ConsultationForm />
      </section>

      {/* Plant Details Modal */}
      {selectedPlant && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(15, 23, 42, 0.4)",
          backdropFilter: "blur(4px)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 1000,
          padding: "20px"
        }}>
          <div style={{
            background: "white",
            borderRadius: "24px",
            width: "100%",
            maxWidth: "800px",
            maxHeight: "90vh",
            overflowY: "auto",
            position: "relative",
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
            border: "1px solid #e2e8f0"
          }}>
            {/* Close Button */}
            <button 
              onClick={() => setSelectedPlant(null)}
              style={{
                position: "absolute",
                top: "20px",
                right: "20px",
                background: "white",
                border: "none",
                borderRadius: "50%",
                padding: "8px",
                cursor: "pointer",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                color: "#1f2937",
                zIndex: 10
              }}
            >
              <FaTimes size={18} />
            </button>

            {/* Modal Body */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "30px" }} className="modal-grid">
              
              {/* Image side */}
              <div style={{ height: "100%", minHeight: "350px", position: "relative" }}>
                <img 
                  src={selectedPlant.image || "https://images.unsplash.com/photo-1545815534-ddfb5b486a7b?w=500&h=500&fit=crop"} 
                  alt={selectedPlant.plantName}
                  onError={handleImageError}
                  style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "24px 0 0 24px" }}
                  className="modal-image"
                />
              </div>

              {/* Details side */}
              <div style={{ padding: "40px 30px 40px 10px" }} className="modal-details">
                <span style={{ fontSize: "0.8rem", color: "#22c55e", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1.5px" }}>
                  {selectedPlant.category || "Indoor Collection"}
                </span>
                <h2 style={{ fontSize: "2rem", color: "#14532d", margin: "6px 0 16px" }}>{selectedPlant.plantName}</h2>

                {/* Price block */}
                <div style={{ display: "flex", gap: "10px", alignItems: "baseline", marginBottom: "20px" }}>
                  <span style={{ fontSize: "1.8rem", fontWeight: "800", color: "#14532d" }}>₹{selectedPlant.currentPrice}</span>
                  <span style={{ fontSize: "0.85rem", color: "#64748b" }}>Live Stock Price</span>
                </div>

                {/* Quick Attributes Meters */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "24px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "8px 12px", background: "#f8fafc", borderRadius: "8px" }}>
                    <FaSun color="#f59e0b" />
                    <div>
                      <span style={{ display: "block", fontSize: "0.75rem", color: "#64748b" }}>Sunlight</span>
                      <strong style={{ fontSize: "0.85rem", color: "#1e293b" }}>{selectedPlant.sunlight || "Indirect"}</strong>
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "8px 12px", background: "#f8fafc", borderRadius: "8px" }}>
                    <FaTint color="#3b82f6" />
                    <div>
                      <span style={{ display: "block", fontSize: "0.75rem", color: "#64748b" }}>Water Level</span>
                      <strong style={{ fontSize: "0.85rem", color: "#1e293b" }}>{selectedPlant.water || "Moderate"}</strong>
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "8px 12px", background: "#f8fafc", borderRadius: "8px" }}>
                    <FaWind color="#84cc16" />
                    <div>
                      <span style={{ display: "block", fontSize: "0.75rem", color: "#64748b" }}>Humidity</span>
                      <strong style={{ fontSize: "0.85rem", color: "#1e293b" }}>{selectedPlant.humidity || "Medium"}</strong>
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "8px 12px", background: "#f8fafc", borderRadius: "8px" }}>
                    <FaPaw color={selectedPlant.petFriendly ? "#22c55e" : "#ef4444"} />
                    <div>
                      <span style={{ display: "block", fontSize: "0.75rem", color: "#64748b" }}>Pet Friendly</span>
                      <strong style={{ fontSize: "0.85rem", color: "#1e293b" }}>{selectedPlant.petFriendly ? "Yes" : "No"}</strong>
                    </div>
                  </div>
                </div>

                {/* Benefits */}
                <div style={{ marginBottom: "20px" }}>
                  <h4 style={{ fontSize: "0.95rem", color: "#14532d", marginBottom: "8px", fontWeight: "600" }}>Key Benefits</h4>
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                    {selectedPlant.benefits ? selectedPlant.benefits.map((b) => (
                      <span key={b} style={{ background: "#ecfdf3", color: "#14532d", padding: "4px 10px", borderRadius: "999px", fontSize: "0.8rem", fontWeight: "600" }}>
                        ✓ {b}
                      </span>
                    )) : (
                      <>
                        <span style={{ background: "#ecfdf3", color: "#14532d", padding: "4px 10px", borderRadius: "999px", fontSize: "0.8rem", fontWeight: "600" }}>✓ Purifies Air</span>
                        <span style={{ background: "#ecfdf3", color: "#14532d", padding: "4px 10px", borderRadius: "999px", fontSize: "0.8rem", fontWeight: "600" }}>✓ Low Maintenance</span>
                      </>
                    )}
                  </div>
                </div>

                {/* Care Guidelines */}
                <div style={{ marginBottom: "24px" }}>
                  <h4 style={{ fontSize: "0.95rem", color: "#14532d", marginBottom: "8px", fontWeight: "600" }}>Care Guidelines</h4>
                  <ul style={{ paddingLeft: "18px", color: "#475569", fontSize: "0.88rem", lineHeight: "1.6" }}>
                    {selectedPlant.careInstructions ? selectedPlant.careInstructions.map((ins, idx) => (
                      <li key={idx} style={{ marginBottom: "4px" }}>{ins}</li>
                    )) : (
                      <>
                        <li style={{ marginBottom: "4px" }}>Water when the top 2 inches of soil feel dry.</li>
                        <li style={{ marginBottom: "4px" }}>Provide bright, indirect filtered sunlight.</li>
                      </>
                    )}
                  </ul>
                </div>

                {/* Purchase CTA */}
                <button 
                  onClick={() => {
                    setSelectedPlant(null);
                    setTimeout(() => {
                      document.getElementById("consultation")?.scrollIntoView({ behavior: "smooth" });
                    }, 200);
                  }}
                  style={{
                    width: "100%",
                    background: "#14532d",
                    color: "white",
                    padding: "14px",
                    border: "none",
                    borderRadius: "12px",
                    fontWeight: "600",
                    cursor: "pointer",
                    textAlign: "center"
                  }}
                >
                  Book Planting & Consultation Services
                </button>
              </div>

            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default PlantsPage;