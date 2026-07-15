import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaSeedling, FaTree, FaWater, FaChartLine, FaTrashAlt, 
  FaBug, FaCalendarAlt, FaCloudSun, FaTools, FaHome, 
  FaCompass, FaCheckDouble, FaDollarSign, FaLeaf, FaTimes, FaAward 
} from "react-icons/fa";
import "../../styles/public-site.css";

const guideItems = [
  // Garden Types
  {
    id: "balcony",
    title: "Balcony Garden",
    group: "Garden Types",
    difficulty: "Beginner (Sapling)",
    cost: "₹2,000 - ₹8,000",
    maintenance: "Low",
    icon: <FaHome />,
    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=600&h=400&fit=crop",
    summary: "Transform small outdoor concrete structures into lush vertical extensions.",
    steps: [
      "Assess weight restrictions and sun hours of the balcony.",
      "Select lightweight planters like fiber-clay, terracotta, or fabric pots.",
      "Choose plants that withstand wind currents (e.g. Bougainvillea, Snake plants, Herbs).",
      "Install vertical wall grids to double your floor capacity."
    ],
    tips: "Ensure saucers are placed under all pots to prevent water dripping onto balconies below."
  },
  {
    id: "terrace",
    title: "Terrace Garden",
    group: "Garden Types",
    difficulty: "Intermediate (Cultivator)",
    cost: "₹15,000 - ₹50,000",
    maintenance: "Medium",
    icon: <FaCloudSun />,
    image: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=600&h=400&fit=crop",
    summary: "Utilize open roof airspace to cultivate deep root species and fruit plants.",
    steps: [
      "Apply high-grade waterproofing coats to the terrace slab surface.",
      "Lay drainage cells and geotextile fabric filters before adding soil media.",
      "Organize taller trees along structural columns and walls to balance loads.",
      "Configure shade nets to protect saplings from intense direct noon heat."
    ],
    tips: "Include lightweight perlite and vermiculite in the soil ratio to reduce total load by 35%."
  },
  {
    id: "kitchen",
    title: "Kitchen Garden",
    group: "Garden Types",
    difficulty: "Beginner (Sapling)",
    cost: "₹1,500 - ₹4,500",
    maintenance: "Medium",
    icon: <FaSeedling />,
    image: "https://images.unsplash.com/photo-1592417817098-8f3d6eb19675?w=600&h=400&fit=crop",
    summary: "Grow fresh herbs and daily culinary greens within arm's reach of your kitchen.",
    steps: [
      "Find a window sill or adjacent utility alcove that gets 4+ hours of sun.",
      "Plant fast-growing greens like Mint, Basil, Coriander, Spinach, and Chilies.",
      "Harvest outer leaves regularly to stimulate denser lateral node branching.",
      "Use clean organic compost tea sprays as the primary source of leaf nutrition."
    ],
    tips: "Do not let culinary herbs flower; pinch off flower buds early to preserve oil flavors."
  },
  {
    id: "vertical",
    title: "Vertical Garden",
    group: "Garden Types",
    difficulty: "Advanced (Master)",
    cost: "₹12,000 - ₹35,000",
    maintenance: "High",
    icon: <FaTree />,
    image: "https://images.unsplash.com/photo-1530041539828-114de669390e?w=600&h=400&fit=crop",
    summary: "Utilize modular pocket grids and wall mounts to create living bio-walls.",
    steps: [
      "Install a moisture-barrier frame to keep masonry walls completely dry.",
      "Mount modular felt pockets or drip cups in a grid matrix.",
      "Select trailing foliage plants (e.g. Pothos, Ferns, Philodendron, Chlorophytum).",
      "Connect a micro-drip line loop to supply controlled nutrient dosing."
    ],
    tips: "Inspect vertical drain valves weekly; a single clogged pocket can overflow the layout."
  },
  {
    id: "indoor",
    title: "Indoor Garden",
    group: "Garden Types",
    difficulty: "Beginner (Sapling)",
    cost: "₹3,000 - ₹12,000",
    maintenance: "Low",
    icon: <FaHome />,
    image: "https://images.unsplash.com/photo-1545241047-6083a3684587?w=600&h=400&fit=crop",
    summary: "Curate air-purifying low light foliage to elevate indoor design.",
    steps: [
      "Group indoor pots together to create localized micro-climates of high humidity.",
      "Choose low light champions like ZZ Plants, Aglaonema, and Sansevieria.",
      "Set up artificial full-spectrum grow light fixtures if natural light is poor.",
      "Water sparingly; indoor evaporation rates are significantly slower."
    ],
    tips: "Rotate pots 90 degrees every fortnight to ensure uniform phototropic foliage shape."
  },
  {
    id: "outdoor",
    title: "Outdoor Garden",
    group: "Garden Types",
    difficulty: "Intermediate (Cultivator)",
    cost: "₹25,000 - ₹80,000",
    maintenance: "Medium",
    icon: <FaTree />,
    image: "https://images.unsplash.com/photo-1558904541-efa8c3a30fc9?w=600&h=400&fit=crop",
    summary: "Establish strong foundation landscape zones, lawn turf, and border designs.",
    steps: [
      "Test soil pH levels and amend with rich organic compost layers.",
      "Set up height zones: trees at back, medium bushes next, flowering ground covers at front.",
      "Install sub-surface drainage lines to prevent water logging in heavy monsoon rains.",
      "Apply organic leaf mulch blankets to prevent weed growth and conserve soil moisture."
    ],
    tips: "Group outdoor plants by hydro-zones so water-thirsty varieties share the same line."
  },
  {
    id: "japanese",
    title: "Japanese Garden",
    group: "Garden Types",
    difficulty: "Advanced (Master)",
    cost: "₹30,000 - ₹90,000",
    maintenance: "High",
    icon: <FaCompass />,
    image: "https://images.unsplash.com/photo-1504618223053-559bdef9dd5a?w=600&h=400&fit=crop",
    summary: "Cultivate asymmetric balance, pathways, and symbolic bridges.",
    steps: [
      "Select slow-growing evergreen pine trees and maple species.",
      "Map out stepping stone paths (Tobi-ishi) designed to slow walking paces.",
      "Incorporate water features (Tsukubai stone basins) to create background hums.",
      "Shape shrubs (Tamamono) into soft round mounds representing rolling hills."
    ],
    tips: "Focus on green tones and structural textures; blossoms are used only as transient accents."
  },
  {
    id: "zen",
    title: "Zen Garden",
    group: "Garden Types",
    difficulty: "Intermediate (Cultivator)",
    cost: "₹10,000 - ₹28,000",
    maintenance: "Low",
    icon: <FaLeaf />,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=400&fit=crop",
    summary: "Design dry sand landscapes (Karesansui) reflecting mountains and oceans.",
    steps: [
      "Enclose a flat landscape zone with natural granite borders.",
      "Fill with fine light-gray crushed gravel rather than generic round sand.",
      "Position odd numbers of weathered, mossy rocks in clusters.",
      "Use heavy wooden rakes to pattern ocean waves around rock hubs."
    ],
    tips: "Avoid flowering plants in dry landscapes to preserve visual minimalism."
  },
  {
    id: "luxury",
    title: "Luxury Garden",
    group: "Garden Types",
    difficulty: "Advanced (Master)",
    cost: "₹80,000 - ₹2,50,000",
    maintenance: "High",
    icon: <FaAward />,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&h=400&fit=crop",
    summary: "Incorporate exotic specimens, custom architectural planters, and smart lights.",
    steps: [
      "Source mature landscape specimens for instant structural scale.",
      "Install customized corten steel or high-density composite planters.",
      "Set up app-controlled landscape spot-lighting to highlight focal branches.",
      "Integrate auto-fertilization systems that inject trace nutrients through water lines."
    ],
    tips: "Ensure regular root pruning schedules are maintained for heavy custom planters."
  },
  {
    id: "minimal",
    title: "Minimal Garden",
    group: "Garden Types",
    difficulty: "Beginner (Sapling)",
    cost: "₹5,000 - ₹15,000",
    maintenance: "Low",
    icon: <FaCompass />,
    image: "https://images.unsplash.com/photo-1584467541268-b040f83be3fd?w=600&h=400&fit=crop",
    summary: "Emphasize negative space, clean lines, and sculptural plant silhouettes.",
    steps: [
      "Select a monochromatic color scheme for pots and background elements.",
      "Choose plants with strong, structural geometry (e.g. Yucca, Agave, Cycad).",
      "Arrange pots in linear arrays rather than organic dense clusters.",
      "Cover bare potting soil with uniform white river pebbles or dark slate chips."
    ],
    tips: "Fewer select plants look grander than a crowded collection of miscellaneous small pots."
  },
  {
    id: "small-space",
    title: "Small Space Gardening",
    group: "Garden Types",
    difficulty: "Beginner (Sapling)",
    cost: "₹2,500 - ₹6,000",
    maintenance: "Low",
    icon: <FaHome />,
    image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=600&h=400&fit=crop",
    summary: "Maximize horizontal space with clever shelves and compact dwarf cultivars.",
    steps: [
      "Mount tier-shelves along balcony corners to multiply storage space.",
      "Choose dwarf cultivars of popular houseplants and vegetables.",
      "Utilize hand-rail balcony planters that hang outward.",
      "Utilize mirrors on background walls to reflect light and double visual depth."
    ],
    tips: "Ensure wall hanging brackets are anchored with high-grade expansion bolts."
  },
  {
    id: "apartment",
    title: "Apartment Gardening",
    group: "Garden Types",
    difficulty: "Beginner (Sapling)",
    cost: "₹1,800 - ₹5,000",
    maintenance: "Low",
    icon: <FaHome />,
    image: "https://images.unsplash.com/photo-1512428813824-f4b3c0045b45?w=600&h=400&fit=crop",
    summary: "Bring nature inside high-rise apartments despite low light and no yard.",
    steps: [
      "Optimize window ledge space according to sunlight direction (South is brightest).",
      "Grow microgreens indoors; they mature within 10 days under standard LED bulbs.",
      "Employ lightweight clay aggregate potting soil to prevent waterlogged root decay.",
      "Monitor air dry-out from air conditioners; use spray misters frequently."
    ],
    tips: "A single humidifier running 2 hours a day will double indoor leaf health."
  },
  {
    id: "organic",
    title: "Organic Gardening",
    group: "Garden Types",
    difficulty: "Intermediate (Cultivator)",
    cost: "₹3,000 - ₹9,000",
    maintenance: "Medium",
    icon: <FaLeaf />,
    image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=600&h=400&fit=crop",
    summary: "Work in harmony with nature using clean composts and natural pest deterrents.",
    steps: [
      "Build healthy living soil with worm castings, neem cake, and biochar.",
      "Employ crop rotation in your vegetable beds to prevent soil depletion.",
      "Plant companion herbs (e.g. Marigolds) to repel beetles and attract ladybugs.",
      "Spray cold-pressed neem oil solutions to treat early powdery mildew signs."
    ],
    tips: "Pesticides kill beneficial soil flora; rely instead on biostimulants and insect predators."
  },

  // Maintenance & Care
  {
    id: "plant-care",
    title: "Plant Care Fundamentals",
    group: "Maintenance & Care",
    difficulty: "Beginner (Sapling)",
    cost: "₹500 - ₹1,500",
    maintenance: "Low",
    icon: <FaCheckDouble />,
    image: "https://images.unsplash.com/photo-1501004318641-72ee5f129b1e?w=600&h=400&fit=crop",
    summary: "Master the fundamental checks of watering, lighting, and air movement.",
    steps: [
      "Learn to read leaf signals: yellowing usually indicates overwatering, crispy tips mean dry air.",
      "Keep foliage clean; dusty leaves block light absorption by up to 40%.",
      "Ensure all planters have active, unblocked bottom drainage ports.",
      "Provide ventilation to prevent stale damp pockets that harbor root fungus."
    ],
    tips: "Do not move indoor plants around constantly; they need 2-3 weeks to adjust to a new spot."
  },
  {
    id: "watering",
    title: "Watering Schedule",
    group: "Maintenance & Care",
    difficulty: "Beginner (Sapling)",
    cost: "₹200 - ₹800",
    maintenance: "Low",
    icon: <FaWater />,
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&h=400&fit=crop",
    summary: "Understand the golden rules of moisture testing instead of calendar timers.",
    steps: [
      "Test soil dampness using the finger test: insert finger 2 inches into soil.",
      "Water deeply until liquid flows from drainage holes, then empty the collection tray.",
      "Water early in the morning to allow leaves to dry and prevent fungal spores.",
      "Reduce water frequency by 50% during winter dormancy cycles."
    ],
    tips: "Overwatering is about watering frequency, not the volume of water applied at once."
  },
  {
    id: "fertilizers",
    title: "Fertilizers & Feeding",
    group: "Maintenance & Care",
    difficulty: "Intermediate (Cultivator)",
    cost: "₹1,000 - ₹3,000",
    maintenance: "Medium",
    icon: <FaLeaf />,
    image: "https://images.unsplash.com/photo-1595275314026-a90969245140?w=600&h=400&fit=crop",
    summary: "Nourish soil structure with balanced nitrogen, phosphorus, and potassium ratios.",
    steps: [
      "Use balanced N-P-K (19-19-19) for general foliage growth.",
      "Apply high phosphorus feeds (bone meal or seaweed extract) to trigger blooms.",
      "Always water soil before fertilizing to avoid burning dry feeder roots.",
      "Flush potted soil with clean water quarterly to wash out salt deposits."
    ],
    tips: "Under-fertilizing is always safer than over-fertilizing. Dilute synthetic feeds to half strength."
  },
  {
    id: "pruning",
    title: "Pruning & Shaping",
    group: "Maintenance & Care",
    difficulty: "Intermediate (Cultivator)",
    cost: "₹500 - ₹2,000",
    maintenance: "Medium",
    icon: <FaTools />,
    image: "https://images.unsplash.com/photo-1598902108854-10e335adac99?w=600&h=400&fit=crop",
    summary: "Trim dead wood and shape healthy limbs to encourage bushier leaf nodes.",
    steps: [
      "Use bypass shears and sanitize blades with rubbing alcohol before each cut.",
      "Prune at a 45-degree angle just above an outward-facing leaf bud.",
      "Remove the 'three Ds': Dead, Damaged, and Diseased branches immediately.",
      "Pinch off top growth points to stimulate lateral branching in herbs."
    ],
    tips: "Never prune more than 30% of a plant's total foliage mass in one session."
  },
  {
    id: "repotting",
    title: "Repotting Guidelines",
    group: "Maintenance & Care",
    difficulty: "Intermediate (Cultivator)",
    cost: "₹800 - ₹2,50,000",
    maintenance: "Medium",
    icon: <FaTools />,
    image: "https://images.unsplash.com/photo-1545241047-6083a3684587?w=600&h=400&fit=crop",
    summary: "Step up pot sizes safely without shocking roots or tearing fibers.",
    steps: [
      "Select a replacement pot that is only 2 inches larger in diameter.",
      "Loosen root bounds gently by massaging the lower root mass.",
      "Add fresh potting mix at the bottom so the plant crown level remains consistent.",
      "Water heavily post-repotting and keep the pot in indirect light for 5 days."
    ],
    tips: "Repot during active spring growth; avoid repotting during winter dormancy."
  },
  {
    id: "pest-control",
    title: "Pest Control Protocols",
    group: "Maintenance & Care",
    difficulty: "Intermediate (Cultivator)",
    cost: "₹600 - ₹1,800",
    maintenance: "Medium",
    icon: <FaBug />,
    image: "https://images.unsplash.com/photo-1470240731273-7821a6eeb6bd?w=600&h=400&fit=crop",
    summary: "Identify and eliminate mealybugs, spider mites, and scale insects organically.",
    steps: [
      "Quarantine new plant arrivals for 7 days to inspect for pests.",
      "Spray horticultural soap mixed with neem oil directly onto leaf joints.",
      "Wipe off persistent scale insects using cotton swabs dipped in rubbing alcohol.",
      "Apply yellow sticky trap cards to catch flying fungus gnats early."
    ],
    tips: "Check under leaves regularly; pests harbor in hidden crevices."
  },
  {
    id: "seasonal",
    title: "Seasonal Gardening",
    group: "Maintenance & Care",
    difficulty: "Intermediate (Cultivator)",
    cost: "₹1,500 - ₹4,000",
    maintenance: "Medium",
    icon: <FaCalendarAlt />,
    image: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=600&h=400&fit=crop",
    summary: "Align plant watering, feeding, and pruning with the changing seasons.",
    steps: [
      "Spring: Fertilize heavily, repot rootbound pots, start seed sowing.",
      "Summer: Install shade nets, double watering frequency, do not repot.",
      "Monsoon: Move succulents under rain shields, check for drainage clogs.",
      "Winter: Cease fertilizing, reduce watering, prune deciduous limbs."
    ],
    tips: "Observe solar path shifts; you may need to relocate indoor pots as seasons change."
  },

  // Systems & Planning
  {
    id: "irrigation",
    title: "Smart Irrigation Systems",
    group: "Systems & Planning",
    difficulty: "Advanced (Master)",
    cost: "₹8,000 - ₹22,000",
    maintenance: "High",
    icon: <FaWater />,
    image: "https://images.unsplash.com/photo-1463936575829-25148e1db1b8?w=600&h=400&fit=crop",
    summary: "Install automatic micro-drip lines hooked to solar sensors and WiFi timers.",
    steps: [
      "Lay out a main distribution tube from your water source to the garden beds.",
      "Install pressure-compensating drip emitters near the root zone of each plant.",
      "Integrate an automated tap timer programmed to water early in the morning.",
      "Connect soil moisture sensors to prevent watering during rainy periods."
    ],
    tips: "Clean inline filter grids every month to prevent silt from blocking the micro-emitters."
  },
  {
    id: "rainwater",
    title: "Rainwater Harvesting",
    group: "Systems & Planning",
    difficulty: "Intermediate (Cultivator)",
    cost: "₹12,000 - ₹40,000",
    maintenance: "Low",
    icon: <FaWater />,
    image: "https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?w=600&h=400&fit=crop",
    summary: "Collect clean, mineral-rich soft rainwater to bypass hard city municipal tap water.",
    steps: [
      "Route roof gutters to a central poly storage tank.",
      "Install a first-flush diverter to dump early dirty debris runoff.",
      "Include stainless steel mesh filters at inlet ports to prevent mosquito breeding.",
      "Connect a small pump to feed your garden irrigation line."
    ],
    tips: "Rainwater is slightly acidic and highly oxygenated; it is the absolute best water source for plants."
  },
  {
    id: "composting",
    title: "Composting Protocols",
    group: "Systems & Planning",
    difficulty: "Beginner (Sapling)",
    cost: "₹500 - ₹2,000",
    maintenance: "Medium",
    icon: <FaTrashAlt />,
    image: "https://images.unsplash.com/photo-1595275314026-a90969245140?w=600&h=400&fit=crop",
    summary: "Convert kitchen scraps and dry leaves into rich organic humus.",
    steps: [
      "Set up a aerated compost bin in a shaded corner.",
      "Maintain a 2:1 balance of 'Browns' (dry leaves, cardboard) to 'Greens' (vegetable peels).",
      "Turn the heap weekly with a fork to introduce vital oxygen.",
      "Ensure the mixture remains damp like a wrung-out sponge, never soggy."
    ],
    tips: "Do not add dairy, meat, or oils to residential compost bins; they cause foul odors and attract pests."
  },
  {
    id: "budget-planning",
    title: "Budget Planning Guide",
    group: "Systems & Planning",
    difficulty: "Beginner (Sapling)",
    cost: "₹500 - ₹1,500",
    maintenance: "Low",
    icon: <FaDollarSign />,
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&h=400&fit=crop",
    summary: "Plan your nursery collection cost, potting soils, and infrastructure spending.",
    steps: [
      "Allocate 60% of budget to soil, root health, and irrigation; only 40% on plants.",
      "Propagate plants from stem cuttings to double your inventory for free.",
      "Source clay pots from local potters; they are cheaper and perform better than plastic.",
      "Keep inventory records of materials to avoid duplicate purchases."
    ],
    tips: "Buying larger mature plants costs more; buying plugs/saplings saves up to 80%."
  },
  {
    id: "landscape-design",
    title: "Modern Landscape Design",
    group: "Systems & Planning",
    difficulty: "Advanced (Master)",
    cost: "₹50,000 - ₹3,00,000",
    maintenance: "High",
    icon: <FaChartLine />,
    image: "https://images.unsplash.com/photo-1534237711096-0f3771109605?w=600&h=400&fit=crop",
    summary: "Map out garden beds, accent trees, walkways, and lighting schedules.",
    steps: [
      "Map your site's sun patterns, wind directions, and slope drainage.",
      "Design structural pathways to establish clean lines and focal hubs.",
      "Implement layering: evergreen foliage forms the backdrop; flowers serve as seasonal accents.",
      "Integrate landscape lighting to create depth and drama after dark."
    ],
    tips: "Consider mature height and spread of plants; a sapling today can grow to block a pathway in 3 years."
  }
];

function GuidePage() {
  const [activeGroup, setActiveGroup] = useState("Garden Types");
  const [selectedGuide, setSelectedGuide] = useState(null);

  const groups = ["Garden Types", "Maintenance & Care", "Systems & Planning"];

  const filteredGuides = useMemo(() => {
    return guideItems.filter(item => item.group === activeGroup);
  }, [activeGroup]);

  return (
    <main className="public-site">
      {/* Immersive Header */}
      <section className="section-block" style={{ paddingTop: "120px", paddingBottom: "40px" }}>
        <div style={{ textAlign: "center", maxWidth: "800px", margin: "0 auto" }}>
          <p className="eyebrow">Horticultural Encyclopedia</p>
          <h1 style={{ fontSize: "3rem", color: "#14532d", marginBottom: "16px" }}>The Garden Planning Guide</h1>
          <p style={{ color: "#475569", fontSize: "1.1rem" }}>
            Explore detailed guides, cost metrics, and step-by-step setup blueprints curated by master horticulturists.
          </p>
        </div>
      </section>

      {/* Tabs Menu */}
      <section className="section-block" style={{ paddingTop: "0px", paddingBottom: "20px" }}>
        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "12px",
          borderBottom: "2px solid #e2e8f0",
          paddingBottom: "16px",
          marginBottom: "40px",
          flexWrap: "wrap"
        }}>
          {groups.map((group) => (
            <button
              key={group}
              onClick={() => setActiveGroup(group)}
              style={{
                padding: "10px 24px",
                borderRadius: "8px",
                border: "none",
                fontWeight: "700",
                fontSize: "1rem",
                cursor: "pointer",
                background: activeGroup === group ? "#14532d" : "transparent",
                color: activeGroup === group ? "white" : "#64748b",
                transition: "all 0.25s"
              }}
            >
              {group}
            </button>
          ))}
        </div>

        {/* Dynamic Cards Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "30px" }}>
          {filteredGuides.map((guide, idx) => (
            <motion.div
              key={guide.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => setSelectedGuide(guide)}
              className="plant-card"
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                padding: "26px",
                borderRadius: "20px",
                border: "1px solid #e2e8f0",
                background: "white",
                cursor: "pointer",
                height: "260px"
              }}
              whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgba(20, 83, 45, 0.1)" }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                  <div style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "12px",
                    background: "#dcfce7",
                    color: "#14532d",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "20px"
                  }}>
                    {guide.icon}
                  </div>
                  <span style={{
                    background: "#f1f5f9",
                    color: "#475569",
                    padding: "4px 10px",
                    borderRadius: "4px",
                    fontSize: "0.75rem",
                    fontWeight: "700"
                  }}>
                    {guide.difficulty.split(" ")[0]}
                  </span>
                </div>

                <h3 style={{ color: "#14532d", fontSize: "1.3rem", marginBottom: "8px" }}>{guide.title}</h3>
                <p style={{ color: "#64748b", fontSize: "0.9rem", lineHeight: "1.5", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                  {guide.summary}
                </p>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #f1f5f9", paddingTop: "14px", fontSize: "0.85rem", color: "#64748b" }}>
                <span>Cost: <strong style={{ color: "#14532d" }}>{guide.cost.split(" ")[0]}</strong></span>
                <span style={{ color: "#22c55e", fontWeight: "700" }}>Read Blueprint →</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Guide Immersive Drawer Detail Modal */}
      <AnimatePresence>
        {selectedGuide && (
          <div style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(15, 23, 42, 0.4)",
            backdropFilter: "blur(4px)",
            display: "flex",
            justifyContent: "flex-end",
            zIndex: 1000
          }}
          onClick={() => setSelectedGuide(null)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              style={{
                width: "100%",
                maxWidth: "500px",
                height: "100%",
                background: "white",
                boxShadow: "-10px 0 25px rgba(0,0,0,0.1)",
                padding: "40px 30px",
                display: "flex",
                flexDirection: "column",
                overflowY: "auto",
                borderLeft: "1px solid #e2e8f0"
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={{
                    width: "42px",
                    height: "42px",
                    borderRadius: "10px",
                    background: "#dcfce7",
                    color: "#14532d",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "18px"
                  }}>
                    {selectedGuide.icon}
                  </div>
                  <div>
                    <h2 style={{ fontSize: "1.5rem", color: "#14532d", margin: 0 }}>{selectedGuide.title}</h2>
                    <span style={{ fontSize: "0.8rem", color: "#64748b" }}>{selectedGuide.group}</span>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedGuide(null)}
                  style={{ background: "none", border: "none", color: "#64748b", cursor: "pointer" }}
                >
                  <FaTimes size={20} />
                </button>
              </div>

              {/* Cover Image in Drawer */}
              {selectedGuide.image && (
                <div style={{ width: "100%", height: "180px", borderRadius: "12px", overflow: "hidden", marginBottom: "20px", border: "1px solid #e2e8f0" }}>
                  <img src={selectedGuide.image} alt={selectedGuide.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
              )}

              {/* Metrics Panel */}
              <div style={{
                background: "#f8fafc",
                borderRadius: "12px",
                padding: "16px",
                border: "1px solid #e2e8f0",
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "12px",
                marginBottom: "24px"
              }}>
                <div>
                  <span style={{ display: "block", fontSize: "0.72rem", color: "#64748b" }}>Difficulty Level</span>
                  <strong style={{ fontSize: "0.9rem", color: "#1e293b" }}>{selectedGuide.difficulty}</strong>
                </div>
                <div>
                  <span style={{ display: "block", fontSize: "0.72rem", color: "#64748b" }}>Est. Infrastructure Cost</span>
                  <strong style={{ fontSize: "0.9rem", color: "#1e293b" }}>{selectedGuide.cost}</strong>
                </div>
                <div>
                  <span style={{ display: "block", fontSize: "0.72rem", color: "#64748b" }}>Maintenance Overhead</span>
                  <strong style={{ fontSize: "0.9rem", color: "#1e293b" }}>{selectedGuide.maintenance}</strong>
                </div>
                <div>
                  <span style={{ display: "block", fontSize: "0.72rem", color: "#64748b" }}>Category Group</span>
                  <strong style={{ fontSize: "0.9rem", color: "#1e293b" }}>{selectedGuide.group}</strong>
                </div>
              </div>

              {/* Step-by-Step Blueprint */}
              <div style={{ flex: 1, marginBottom: "24px" }}>
                <h3 style={{ color: "#14532d", fontSize: "1.05rem", marginBottom: "14px", textTransform: "uppercase", letterSpacing: "1px" }}>
                  Setup Blueprint
                </h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {selectedGuide.steps.map((step, idx) => (
                    <div key={idx} style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                      <div style={{
                        background: "#14532d",
                        color: "white",
                        minWidth: "22px",
                        height: "22px",
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "0.75rem",
                        fontWeight: "700"
                      }}>
                        {idx + 1}
                      </div>
                      <p style={{ color: "#475569", fontSize: "0.9rem", margin: 0, lineHeight: "1.5" }}>{step}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Master Tip */}
              <div style={{
                background: "linear-gradient(135deg, rgba(132, 204, 22, 0.1), rgba(34, 197, 94, 0.1))",
                borderRadius: "12px",
                padding: "14px 18px",
                borderLeft: "4px solid #84cc16",
                marginBottom: "10px"
              }}>
                <h4 style={{ display: "flex", alignItems: "center", gap: "6px", color: "#14532d", margin: "0 0 4px", fontSize: "0.9rem" }}>
                  💡 Master Gardener's Tip:
                </h4>
                <p style={{ color: "#475569", fontSize: "0.85rem", margin: 0, lineHeight: "1.5" }}>
                  {selectedGuide.tips}
                </p>
              </div>

              {/* Action Button */}
              <button
                onClick={() => {
                  setSelectedGuide(null);
                  setTimeout(() => {
                    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                  }, 300);
                }}
                style={{
                  background: "#14532d",
                  color: "white",
                  padding: "14px",
                  border: "none",
                  borderRadius: "8px",
                  fontWeight: "700",
                  cursor: "pointer",
                  marginTop: "16px",
                  boxShadow: "0 10px 15px -3px rgba(20, 83, 45, 0.2)"
                }}
              >
                Hire Us to Build This
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}

export default GuidePage;