import { motion } from "framer-motion";
import "../../styles/public-site.css";

const values = [
  { 
    title: "Organic Ethical Cultivation", 
    text: "We cultivate our specimens using organic fertilizers, sustainable water cycles, and complete avoidance of synthetic chemical enhancements." 
  },
  { 
    title: "Vigorous Quality Assurance", 
    text: "Every plant is inspected weekly for root health, structural vitality, and pest resilience before selection for distribution." 
  },
  { 
    title: "Master Horticulture Support", 
    text: "Our team includes certified landscape architects and horticulturists, offering ongoing lifetime growth guidance to our patrons." 
  },
];

const team = [
  { name: "Dr. Alistair Green", role: "Chief Botanist", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=300&fit=crop" },
  { name: "Serena Thorne", role: "Lead Landscape Architect", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop" },
  { name: "Marcus Vane", role: "Nursery Director", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop" }
];

function AboutPage() {
  return (
    <main className="public-site">
      {/* Intro Hero */}
      <section className="section-block" style={{ paddingTop: "120px", paddingBottom: "40px" }}>
        <div style={{ textAlign: "center", maxWidth: "800px", margin: "0 auto" }}>
          <p className="eyebrow">Our Story</p>
          <h1 style={{ fontSize: "3rem", color: "#14532d", marginBottom: "18px" }}>Nurturing Life & Modern Spaces</h1>
          <p style={{ color: "#475569", fontSize: "1.1rem", lineHeight: "1.7" }}>
            Established in 2012, Verdant Living was born from a desire to reconnect contemporary workspaces and urban homes with the grounding presence of mature botanical design.
          </p>
        </div>
      </section>

      {/* Grid Content */}
      <section className="section-block" style={{ paddingTop: "20px" }}>
        <div className="card-grid">
          <motion.article 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }} 
            className="plant-card"
            style={{ padding: "30px" }}
          >
            <h3 style={{ color: "#14532d", fontSize: "1.3rem", marginBottom: "12px" }}>Who We Are</h3>
            <p style={{ color: "#475569", lineHeight: "1.6" }}>
              Verdant Living is a premium horticultural nursery and landscape design studio. We cater to urban residences, boutique hospitality sites, and corporate campuses looking to install high-performance, air-purifying, and aesthetically calming flora.
            </p>
          </motion.article>

          <motion.article 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }} 
            transition={{ delay: 0.1 }}
            className="plant-card"
            style={{ padding: "30px" }}
          >
            <h3 style={{ color: "#14532d", fontSize: "1.3rem", marginBottom: "12px" }}>Our Mission</h3>
            <p style={{ color: "#475569", lineHeight: "1.6" }}>
              To curate and grow resilient, design-first plants while offering the technical irrigation and maintenance guidance needed to make urban gardening simple, sustainable, and rewarding.
            </p>
          </motion.article>

          <motion.article 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }} 
            transition={{ delay: 0.2 }}
            className="plant-card"
            style={{ padding: "30px" }}
          >
            <h3 style={{ color: "#14532d", fontSize: "1.3rem", marginBottom: "12px" }}>Our Greenhouse</h3>
            <p style={{ color: "#475569", lineHeight: "1.6" }}>
              Spanning over 15 acres of environmentally regulated greenhouses, we host a rich variety of native and acclimated tropical indoor plants, flowering perennials, and mature landscape trees.
            </p>
          </motion.article>
        </div>

        {/* Corporate Values */}
        <div style={{ marginTop: "60px" }}>
          <h2 style={{ color: "#14532d", fontSize: "2rem", textAlign: "center", marginBottom: "36px" }}>Our Core Values</h2>
          <div className="features-grid">
            {values.map((value, idx) => (
              <div className="feature-card" key={value.title} style={{ padding: "24px", border: "1px solid #e2e8f0" }}>
                <h3 style={{ fontSize: "1.2rem", color: "#14532d", marginBottom: "10px" }}>0{idx + 1}. {value.title}</h3>
                <p style={{ color: "#475569", fontSize: "0.95rem", lineHeight: "1.6" }}>{value.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Leadership Team */}
        <div style={{ marginTop: "80px", marginBottom: "40px" }}>
          <h2 style={{ color: "#14532d", fontSize: "2rem", textAlign: "center", marginBottom: "36px" }}>Horticulture Leadership</h2>
          <div className="card-grid" style={{ gridTemplateColumns: "repeat(3, minmax(240px, 1fr))" }}>
            {team.map((member) => (
              <div key={member.name} style={{ textAlign: "center", background: "white", borderRadius: "16px", padding: "24px", boxShadow: "0 4px 12px rgba(0,0,0,0.03)" }}>
                <img 
                  src={member.image} 
                  alt={member.name} 
                  style={{ width: "120px", height: "120px", borderRadius: "50%", objectFit: "cover", marginBottom: "16px", border: "3px solid #dcfce7" }}
                />
                <h3 style={{ color: "#14532d", fontSize: "1.2rem", marginBottom: "4px" }}>{member.name}</h3>
                <p style={{ color: "#64748b", fontSize: "0.9rem" }}>{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default AboutPage;