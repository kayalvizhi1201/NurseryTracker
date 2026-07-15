import { useState } from "react";
import { motion } from "framer-motion";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaCheckCircle } from "react-icons/fa";
import "../../styles/public-site.css";

function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      console.log("Contact form submitted:", formData);
      setSubmitted(true);
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  return (
    <main className="public-site">
      {/* Hero Header */}
      <section className="section-block" style={{ paddingTop: "120px", paddingBottom: "40px" }}>
        <div style={{ textAlign: "center", maxWidth: "800px", margin: "0 auto" }}>
          <p className="eyebrow">Get In Touch</p>
          <h1 style={{ fontSize: "2.8rem", color: "#14532d", marginBottom: "16px" }}>Let's Build Your Green Sanctuary</h1>
          <p style={{ color: "#475569", fontSize: "1.1rem" }}>
            Have questions about plant care, commercial landscaping, or custom orders? Reach out to our horticulture experts today.
          </p>
        </div>
      </section>

      {/* Grid Content */}
      <section className="section-block" style={{ paddingTop: "20px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: "40px" }}>
          
          {/* Contact Details Column */}
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div className="service-card" style={{ padding: "30px", border: "1px solid #e2e8f0" }}>
              <div style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
                <div style={{ background: "#dcfce7", color: "#14532d", padding: "12px", borderRadius: "12px" }}>
                  <FaMapMarkerAlt size={20} />
                </div>
                <div>
                  <h3 style={{ color: "#14532d", marginBottom: "8px", fontSize: "1.2rem" }}>Our Flagship Nursery</h3>
                  <p style={{ color: "#475569", margin: "0 0 4px" }}>28 Orchard Lane, Greenfield Estate</p>
                  <p style={{ color: "#64748b", fontSize: "0.9rem" }}>Haryana, NCR Region - 122001</p>
                </div>
              </div>
            </div>

            <div className="service-card" style={{ padding: "30px", border: "1px solid #e2e8f0" }}>
              <div style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
                <div style={{ background: "#dcfce7", color: "#14532d", padding: "12px", borderRadius: "12px" }}>
                  <FaEnvelope size={20} />
                </div>
                <div>
                  <h3 style={{ color: "#14532d", marginBottom: "8px", fontSize: "1.2rem" }}>Direct Inquiry</h3>
                  <p style={{ color: "#475569", margin: "0 0 4px" }}>Email: hello@verdantliving.co</p>
                  <p style={{ color: "#64748b", fontSize: "0.9rem" }}>For sales: business@verdantliving.co</p>
                </div>
              </div>
            </div>

            <div className="service-card" style={{ padding: "30px", border: "1px solid #e2e8f0" }}>
              <div style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
                <div style={{ background: "#dcfce7", color: "#14532d", padding: "12px", borderRadius: "12px" }}>
                  <FaPhone size={20} />
                </div>
                <div>
                  <h3 style={{ color: "#14532d", marginBottom: "8px", fontSize: "1.2rem" }}>Call or WhatsApp</h3>
                  <p style={{ color: "#475569", margin: "0 0 4px" }}>Phone: +91 98765 43210</p>
                  <p style={{ color: "#64748b", fontSize: "0.9rem" }}>Toll-Free Support: 1800-GROW-NOW</p>
                </div>
              </div>
            </div>

            <div className="service-card" style={{ padding: "30px", border: "1px solid #e2e8f0" }}>
              <div style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
                <div style={{ background: "#dcfce7", color: "#14532d", padding: "12px", borderRadius: "12px" }}>
                  <FaClock size={20} />
                </div>
                <div>
                  <h3 style={{ color: "#14532d", marginBottom: "8px", fontSize: "1.2rem" }}>Operating Hours</h3>
                  <p style={{ color: "#475569", margin: "0 0 4px" }}>Monday - Saturday: 9:00 AM - 7:00 PM</p>
                  <p style={{ color: "#64748b", fontSize: "0.9rem" }}>Sunday: 10:00 AM - 4:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="plant-card" style={{ padding: "40px", border: "1px solid #e2e8f0" }}>
            <h3 style={{ color: "#14532d", fontSize: "1.6rem", marginBottom: "20px" }}>Send Us a Message</h3>
            
            {submitted ? (
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                style={{ textAlign: "center", padding: "40px 20px" }}
              >
                <FaCheckCircle size={60} color="#22c55e" style={{ marginBottom: "16px" }} />
                <h4 style={{ color: "#14532d", fontSize: "1.4rem", marginBottom: "8px" }}>Message Received!</h4>
                <p style={{ color: "#475569" }}>
                  Thank you for reaching out. One of our master gardeners will respond to your inquiry within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <label style={{ fontSize: "0.9rem", fontWeight: "600", color: "#14532d" }}>Full Name</label>
                    <input 
                      type="text" 
                      name="name" 
                      required 
                      value={formData.name} 
                      onChange={handleChange}
                      placeholder="e.g. Merlin Pendelton"
                      style={{ padding: "12px", border: "1px solid #e2e8f0", borderRadius: "8px", outline: "none" }}
                    />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <label style={{ fontSize: "0.9rem", fontWeight: "600", color: "#14532d" }}>Email Address</label>
                    <input 
                      type="email" 
                      name="email" 
                      required 
                      value={formData.email} 
                      onChange={handleChange}
                      placeholder="name@domain.com"
                      style={{ padding: "12px", border: "1px solid #e2e8f0", borderRadius: "8px", outline: "none" }}
                    />
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <label style={{ fontSize: "0.9rem", fontWeight: "600", color: "#14532d" }}>Phone Number</label>
                    <input 
                      type="tel" 
                      name="phone" 
                      value={formData.phone} 
                      onChange={handleChange}
                      placeholder="Optional"
                      style={{ padding: "12px", border: "1px solid #e2e8f0", borderRadius: "8px", outline: "none" }}
                    />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <label style={{ fontSize: "0.9rem", fontWeight: "600", color: "#14532d" }}>Subject</label>
                    <input 
                      type="text" 
                      name="subject" 
                      value={formData.subject} 
                      onChange={handleChange}
                      placeholder="e.g. Landscaping Quote"
                      style={{ padding: "12px", border: "1px solid #e2e8f0", borderRadius: "8px", outline: "none" }}
                    />
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <label style={{ fontSize: "0.9rem", fontWeight: "600", color: "#14532d" }}>Your Message</label>
                  <textarea 
                    name="message" 
                    required 
                    rows={5}
                    value={formData.message} 
                    onChange={handleChange}
                    placeholder="Describe your requirement in detail..."
                    style={{ padding: "12px", border: "1px solid #e2e8f0", borderRadius: "8px", outline: "none", resize: "vertical" }}
                  />
                </div>

                <button 
                  type="submit" 
                  style={{ 
                    background: "linear-gradient(135deg, #14532d, #22c55e)", 
                    color: "white", 
                    padding: "14px", 
                    border: "none", 
                    borderRadius: "8px", 
                    fontWeight: "600", 
                    cursor: "pointer",
                    boxShadow: "0 10px 15px -3px rgba(20, 83, 45, 0.2)"
                  }}
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

export default ContactPage;