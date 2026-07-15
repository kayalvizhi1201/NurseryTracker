import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaArrowRight, FaLeaf, FaSeedling, FaTruck, FaStar, 
  FaQuestionCircle, FaChevronDown, FaQuoteLeft, FaImage 
} from "react-icons/fa";
import "../../styles/public-site.css";

const stats = [
  { value: "15+", label: "Years of Growing Expertise" },
  { value: "3,000+", label: "Plants Nurtured Each Season" },
  { value: "98%", label: "Client Satisfaction Score" },
];

const featuredPlants = [
  {
    name: "Monstera Deliciosa",
    description: "Broad glossy leaves that soften modern interiors with sculptural calm.",
    badge: "Air Purifying",
    care: "Low to Medium Light",
    image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=600&h=600&fit=crop",
    price: "₹1,200"
  },
  {
    name: "Peace Lily",
    description: "Elegant blooms and effortless care for serene living spaces.",
    badge: "Flowering",
    care: "Easy Care Shade",
    image: "https://images.unsplash.com/photo-1695556557825-97adbe470fd6?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    price: "₹850"
  },
  {
    name: "Snake Plant",
    description: "Architectural foliage with remarkable resilience for busy homes.",
    badge: "Low Light",
    care: "Very Easy Care",
    image: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?w=600&h=600&fit=crop",
    price: "₹450"
  },
];

const categories = [
  { name: "Indoor Foliage", count: "120+ Varieties", img: "https://images.unsplash.com/photo-1545241047-6083a3684587?w=400&h=300&fit=crop" },
  { name: "Flowering Perennials", count: "80+ Varieties", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&h=300&fit=crop" },
  { name: "Succulents & Cacti", count: "45+ Varieties", img: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400&h=300&fit=crop" },
  { name: "Landscape Trees", count: "30+ Varieties", img: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=400&h=300&fit=crop" }
];

const gardenIdeas = [
  { title: "Verdant Wall Grids", text: "Create vertical living murals in tight apartment balconies using custom mesh climbing grids.", tag: "Balcony" },
  { title: "Japanese Moss Basins", text: "Incorporate low stone water lanterns and sculpted boxwood hedges for static meditation.", tag: "Zen" },
  { title: "Bespoke Raised Kitchen Beds", text: "Durable cedarwood structures with organic soils designed to keep pest levels minimal.", tag: "Kitchen" },
];

const testimonials = [
  {
    text: "The landscape team transformed our dark concrete office courtyard into a lush sanctuary. The smart drip lines make maintenance a complete breeze.",
    author: "Rohan Mehra",
    company: "Studio Craft Architects",
    rating: 5
  },
  {
    text: "My golden pothos and monstera arrived in perfect condition, and the step-by-step care timeline has kept them thriving for over six months now.",
    author: "Elena Sorokina",
    company: "Interior Designer",
    rating: 5
  }
];

const faqs = [
  { q: "Do you deliver mature specimens for landscaping projects?", a: "Yes, we house mature palms, fruit trees, and bamboo clumps ready for transport. Our delivery trucks are temperature regulated to prevent transplant shock." },
  { q: "How does the smart watering system save water?", a: "Our micro-drip emitters deliver water directly to the soil root zone under low pressure, reducing evaporation rates by up to 60% compared to sprinkler sprays." },
  { q: "Can I schedule a home site inspection for customized layouts?", a: "Absolutely. You can request a home garden planning consultation using our booking form on the Plants page, and a horticulturist will visit your premises." }
];

const gallery = [
  "https://images.unsplash.com/photo-1545241047-6083a3684587?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1593696140826-c58b021acf8b?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&h=400&fit=crop"
];

function PublicHome() {
  const [activeFaq, setActiveFaq] = useState(null);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const handleImageError = (e) => {
    e.target.src = "https://images.unsplash.com/photo-1545241047-6083a3684587?w=600&h=600&fit=crop";
  };

  return (
    <main className="public-site">
      {/* 1. Hero Section */}
      <section className="hero-shell">
        <div className="hero-content">
          <motion.div 
            initial={{ opacity: 0, y: 24 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.6 }}
          >
            <p className="eyebrow">Premium Nursery Collection</p>
            <h1 style={{ marginBottom: "20px" }}>Bring Nature Closer To Your Home</h1>
            <p className="hero-copy" style={{ marginBottom: "30px" }}>
              Discover healthy, hand-nurtured plants, custom landscape services, and detailed botanical blueprints for every scale of modern gardening.
            </p>
            <div className="hero-actions">
              <a href="/plants" className="btn btn-primary" style={{ padding: "14px 28px" }}>
                Explore Plants Catalog <FaArrowRight style={{ marginLeft: "6px" }} />
              </a>
              <a href="/guide" className="btn btn-secondary" style={{ padding: "14px 28px" }}>
                Browse Garden Blueprints
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} 
            animate={{ opacity: 1, scale: 1 }} 
            transition={{ duration: 0.7 }} 
            className="hero-card"
            style={{
              background: "rgba(255, 255, 255, 0.8)",
              border: "1px solid rgba(20, 83, 45, 0.1)",
              backdropFilter: "blur(20px)"
            }}
          >
            <div className="hero-card__badge" style={{ background: "#dcfce7", color: "#14532d", fontWeight: "700" }}>
              🌱 Plant of the Week
            </div>
            <h3 style={{ fontSize: "1.4rem", margin: "10px 0 6px" }}>Fiddle Leaf Fig</h3>
            <p style={{ color: "#4b5563", fontSize: "0.95rem", lineHeight: "1.5" }}>
              Statement indoor tree with massive violin-shaped leaves that instantly structures contemporary design.
            </p>
            <div className="hero-card__meta" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #e2e8f0", paddingTop: "14px", marginTop: "16px" }}>
              <span style={{ fontSize: "0.85rem", color: "#64748b" }}>Category: <strong>Indoor Tree</strong></span>
              <strong style={{ color: "#14532d", fontSize: "1.2rem" }}>₹1,850</strong>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Stats Bar */}
      <section className="stats-bar">
        {stats.map((item, index) => (
          <motion.div 
            key={item.label} 
            className="stat-item"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            style={{ textAlign: "center" }}
          >
            <strong style={{ fontSize: "2rem", display: "block" }}>{item.value}</strong>
            <span style={{ color: "#64748b", fontSize: "0.9rem" }}>{item.label}</span>
          </motion.div>
        ))}
      </section>

      {/* 3. About Brief */}
      <section className="section-block">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px", alignItems: "center" }} className="grid-2">
          <div>
            <p className="eyebrow">Our Philosophy</p>
            <h2 style={{ fontSize: "2.4rem", color: "#14532d", lineHeight: "1.2", marginBottom: "20px" }}>
              Nurturing plants with organic ethics, custom detail, and design integrity
            </h2>
            <p style={{ color: "#4b5563", lineHeight: "1.7", marginBottom: "18px" }}>
              At Verdant Living, we don't just sell flora. We provide complete structural growth systems. Every pot contains premium lightweight compost, nutrient inoculants, and root boosters to keep your plants healthy.
            </p>
            <a href="/about" className="text-link" style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
              Read our greenhouse story <FaArrowRight size={12} />
            </a>
          </div>
          <div style={{
            position: "relative",
            borderRadius: "24px",
            overflow: "hidden",
            height: "360px",
            boxShadow: "0 20px 25px -5px rgba(0,0,0,0.06)"
          }}>
            <img 
              src="https://images.unsplash.com/photo-1545241047-6083a3684587?w=600&fit=crop" 
              alt="Greenhouse workspace"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
              onError={handleImageError}
            />
          </div>
        </div>
      </section>

      {/* 4. Plant Categories */}
      <section className="section-block alt-bg" style={{ padding: "60px 30px" }}>
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <p className="eyebrow">Greenhouse Curations</p>
          <h2 style={{ fontSize: "2.2rem", color: "#14532d" }}>Explore Plant Categories</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "20px" }}>
          {categories.map((cat) => (
            <div key={cat.name} className="plant-card" style={{ padding: "0px", overflow: "hidden", borderRadius: "16px" }}>
              <div style={{ height: "160px" }}>
                <img 
                  src={cat.img} 
                  alt={cat.name} 
                  style={{ width: "100%", height: "100%", objectFit: "cover" }} 
                  onError={handleImageError}
                />
              </div>
              <div style={{ padding: "16px" }}>
                <h3 style={{ fontSize: "1.1rem", color: "#14532d", margin: "0 0 4px" }}>{cat.name}</h3>
                <span style={{ fontSize: "0.85rem", color: "#64748b" }}>{cat.count}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Featured Plants */}
      <section className="section-block">
        <div className="section-head">
          <div>
            <p className="eyebrow">Curated Collection</p>
            <h2 style={{ fontSize: "2.2rem" }}>Specimen Favorites</h2>
          </div>
          <a href="/plants" className="text-link">Explore all plants →</a>
        </div>

        <div className="card-grid">
          {featuredPlants.map((plant, index) => (
            <motion.article 
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }} 
              transition={{ delay: index * 0.1 }} 
              className="plant-card" 
              key={plant.name}
              style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}
            >
              <div>
                {/* Changed to absolute img tag for stable fallback onError triggers */}
                <div style={{ height: "200px", overflow: "hidden", borderRadius: "16px", marginBottom: "16px" }}>
                  <img 
                    src={plant.image} 
                    alt={plant.name} 
                    style={{ width: "100%", height: "100%", objectFit: "cover" }} 
                    onError={handleImageError}
                  />
                </div>
                <div className="plant-card__topline" style={{ display: "flex", gap: "8px", marginBottom: "10px" }}>
                  <span className="pill">{plant.badge}</span>
                  <span className="pill soft" style={{ background: "#f1f5f9" }}>{plant.care}</span>
                </div>
                <h3 style={{ color: "#14532d", fontSize: "1.25rem", marginBottom: "8px" }}>{plant.name}</h3>
                <p style={{ color: "#64748b", fontSize: "0.9rem", lineHeight: "1.5", marginBottom: "16px" }}>{plant.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* 6. Modern Garden Ideas */}
      <section className="section-block alt-bg">
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <p className="eyebrow">Design Trends</p>
          <h2 style={{ fontSize: "2.2rem", color: "#14532d" }}>Modern Garden Ideas</h2>
          <p style={{ color: "#64748b" }}>Innovative design ideas to elevate indoor spaces and outdoor patios.</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(280px, 1fr))", gap: "24px" }} className="card-grid">
          {gardenIdeas.map((idea, index) => (
            <div key={idea.title} className="service-card" style={{ padding: "26px", border: "1px solid #e2e8f0", background: "white", borderRadius: "20px" }}>
              <div style={{ display: "inline-flex", background: "#f1f5f9", padding: "6px 12px", borderRadius: "4px", fontSize: "0.75rem", fontWeight: "700", color: "#22c55e", marginBottom: "16px" }}>
                {idea.tag}
              </div>
              <h3 style={{ color: "#14532d", fontSize: "1.2rem", marginBottom: "8px" }}>{idea.title}</h3>
              <p style={{ color: "#64748b", fontSize: "0.9rem", lineHeight: "1.6" }}>{idea.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Garden Planning Guide Summary Call-out */}
      <section className="section-block" style={{ paddingBottom: "40px" }}>
        <div style={{
          background: "linear-gradient(135deg, #14532d, #0f2e1d)",
          borderRadius: "28px",
          padding: "48px",
          color: "white",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "30px",
          boxShadow: "0 20px 30px rgba(20,83,45,0.15)"
        }} className="footer-grid">
          <div style={{ maxWidth: "600px" }}>
            <span style={{ color: "#84cc16", fontWeight: "700", letterSpacing: "1.5px", fontSize: "0.85rem", textTransform: "uppercase" }}>
              Interactive Knowledge Base
            </span>
            <h2 style={{ color: "white", fontSize: "2.2rem", margin: "8px 0 12px" }}>The Comprehensive Garden Guide</h2>
            <p style={{ color: "#d1d5db", fontSize: "1rem", lineHeight: "1.6" }}>
              Get detailed instructions on composting, rainwater harvesting, watering schedules, pest control, and smart irrigation. Complete with complexity gauges and estimated costs.
            </p>
          </div>
          <a href="/guide" className="btn" style={{ background: "#84cc16", color: "#14532d", padding: "14px 28px" }}>
            Open Garden Guide <FaArrowRight style={{ marginLeft: "6px" }} />
          </a>
        </div>
      </section>

      {/* 8. Services */}
      <section id="services" className="section-block">
        <div className="section-head" style={{ justifyContent: "center", textAlign: "center", marginBottom: "40px" }}>
          <div>
            <p className="eyebrow">Professional Services</p>
            <h2 style={{ fontSize: "2.2rem" }}>Support From Selection To Soil Care</h2>
          </div>
        </div>

        <div className="services-grid">
          {[
            { title: "Urban Landscape Architecture", text: "Custom layout blueprints for balconies, rooftop terraces, and modern commercial compounds." },
            { title: "Dynamic Hydro-Zoning Setup", text: "Grouping plant species by moisture needs and installing sub-surface drip irrigation systems." },
            { title: "Certified Horticulture Audits", text: "On-site assessment of soil nutrient balance, solar availability, and structural pest remediation." },
            { title: "Nursery Delivery Logistics", text: "Temperature-regulated delivery of mature specimen trees and soft landscape foliage." },
          ].map((service, index) => (
            <motion.div 
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="service-card"
              style={{ padding: "30px", border: "1px solid #e2e8f0" }}
            >
              <FaLeaf size={24} color="#22c55e" style={{ marginBottom: "16px" }} />
              <h3 style={{ fontSize: "1.25rem", color: "#14532d", marginBottom: "10px" }}>{service.title}</h3>
              <p style={{ color: "#64748b", fontSize: "0.95rem", lineHeight: "1.6" }}>{service.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 9. FAQs Section */}
      <section className="section-block alt-bg">
        <div style={{ display: "grid", gridTemplateColumns: "0.8fr 1.2fr", gap: "40px" }} className="grid-2">
          <div>
            <p className="eyebrow">FAQ Help Center</p>
            <h2 style={{ fontSize: "2.2rem", color: "#14532d", lineHeight: "1.2" }}>Frequently Asked Questions</h2>
            <p style={{ color: "#64748b", marginTop: "12px" }}>
              Got questions about plant setup or services? We've compiled immediate expert answers.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div 
                  key={idx} 
                  style={{
                    background: "white",
                    borderRadius: "12px",
                    overflow: "hidden",
                    border: "1px solid #e2e8f0",
                    transition: "all 0.25s"
                  }}
                >
                  <button 
                    onClick={() => toggleFaq(idx)}
                    style={{
                      width: "100%",
                      padding: "18px 20px",
                      background: "none",
                      border: "none",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      cursor: "pointer",
                      textAlign: "left",
                      fontWeight: "700",
                      color: "#14532d"
                    }}
                  >
                    <span style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "0.95rem" }}>
                      <FaQuestionCircle color="#22c55e" /> {faq.q}
                    </span>
                    <FaChevronDown style={{ transform: isOpen ? "rotate(180deg)" : "none", transition: "transform 0.2s" }} />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        style={{ overflow: "hidden" }}
                      >
                        <p style={{ padding: "0px 20px 20px 42px", color: "#4b5563", fontSize: "0.9rem", lineHeight: "1.6", margin: 0 }}>
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. Gallery Showcase */}
      <section className="section-block">
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <p className="eyebrow">Visual Inspiration</p>
          <h2 style={{ fontSize: "2.2rem", color: "#14532d" }}>Our Design Gallery</h2>
          <p style={{ color: "#64748b" }}>A visual preview of real residential transformations and mature setup blueprints.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(240px, 1fr))", gap: "20px" }} className="card-grid">
          {gallery.map((img, idx) => (
            <div 
              key={idx} 
              style={{
                borderRadius: "16px",
                overflow: "hidden",
                height: "240px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.03)",
                position: "relative"
              }}
            >
              <img src={img} alt={`Gallery ${idx + 1}`} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.3s" }} className="gallery-img" />
              <div className="gallery-hover" style={{
                position: "absolute",
                top: 0, left: 0, width: "100%", height: "100%",
                background: "rgba(20,83,45,0.7)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                opacity: 0,
                transition: "opacity 0.2s",
                cursor: "pointer"
              }}>
                <FaImage size={24} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Testimonials */}
      <section className="section-block alt-bg">
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <p className="eyebrow">Client Feedback</p>
          <h2 style={{ fontSize: "2.2rem", color: "#14532d" }}>Testimonials</h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "30px" }} className="grid-2">
          {testimonials.map((test, index) => (
            <div key={index} style={{ background: "white", padding: "30px", borderRadius: "24px", boxShadow: "0 10px 20px rgba(0,0,0,0.03)", border: "1px solid #e2e8f0" }}>
              <FaQuoteLeft size={30} color="#dcfce7" style={{ marginBottom: "16px", display: "block" }} />
              <p style={{ color: "#475569", fontSize: "1rem", lineHeight: "1.6", marginBottom: "20px", fontStyle: "italic" }}>
                "{test.text}"
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{ width: "42px", height: "42px", borderRadius: "50%", background: "#dcfce7", color: "#14532d", fontWeight: "700", display: "flex", alignItems: "center", justifyCenter: "center", justifyContent: "center" }}>
                  {test.author.charAt(0)}
                </div>
                <div>
                  <h4 style={{ color: "#14532d", margin: 0, fontSize: "0.95rem" }}>{test.author}</h4>
                  <span style={{ color: "#64748b", fontSize: "0.8rem" }}>{test.company}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default PublicHome;