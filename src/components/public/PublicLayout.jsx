import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaLeaf, FaInstagram, FaFacebookF, FaTwitter, FaBars, FaTimes } from "react-icons/fa";
import "../../styles/public-site.css";

const links = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Plants", path: "/plants" },
  { label: "Guide", path: "/guide" },
  { label: "Contact", path: "/contact" },
];

function PublicLayout({ children }) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (newsletterEmail) {
      console.log("Subscribed email:", newsletterEmail);
      setNewsletterSubscribed(true);
      setNewsletterEmail("");
      setTimeout(() => setNewsletterSubscribed(false), 4000);
    }
  };

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  return (
    <div className="public-site">
      <header className="public-header">
        <Link to="/" className="brand-mark">
          <FaLeaf />
          <span style={{ letterSpacing: "1px" }}>Verdant Living</span>
        </Link>
        
        {/* Desktop Nav */}
        <nav className="public-nav">
          {links.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link 
                key={link.label} 
                to={link.path}
                className={isActive ? "nav-link active" : "nav-link"}
                style={{
                  fontWeight: isActive ? "700" : "500",
                  color: isActive ? "#14532d" : "#475569",
                  position: "relative",
                  padding: "4px 8px"
                }}
              >
                {link.label}
              </Link>
            );
          })}
          <Link 
            to="/login" 
            className="btn btn-secondary" 
            style={{ padding: "8px 16px", fontSize: "0.85rem", marginLeft: "10px" }}
          >
            Admin Portal
          </Link>
        </nav>

        {/* Mobile Nav Toggle */}
        <button 
          className="mobile-toggle-btn" 
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
          style={{ display: "none", background: "none", border: "none", cursor: "pointer", color: "#14532d" }}
        >
          {mobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="mobile-menu-overlay" style={{
            position: "fixed",
            top: "70px",
            left: 0,
            width: "100%",
            background: "white",
            boxShadow: "0 10px 15px rgba(0,0,0,0.05)",
            zIndex: 999,
            display: "flex",
            flexDirection: "column",
            padding: "20px",
            gap: "16px",
            borderTop: "1px solid #e2e8f0"
          }}>
            {links.map((link) => (
              <Link 
                key={link.label} 
                to={link.path} 
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  fontSize: "1.1rem",
                  fontWeight: location.pathname === link.path ? "700" : "500",
                  color: location.pathname === link.path ? "#14532d" : "#475569"
                }}
              >
                {link.label}
              </Link>
            ))}
            <Link 
              to="/login" 
              onClick={() => setMobileMenuOpen(false)}
              className="btn btn-primary" 
              style={{ textAlign: "center", width: "100%" }}
            >
              Admin Portal
            </Link>
          </div>
        )}
      </header>

      {/* Page Content */}
      <div className="public-content-wrapper" style={{ minHeight: "calc(100vh - 280px)" }}>
        {children}
      </div>

      {/* Premium Footer - Minimal */}
      <footer className="public-footer" style={{ padding: "20px 24px", background: "#0f2e1d", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px", width: "min(1200px, 100%)", margin: "0 auto", color: "#9ca3af", fontSize: "0.85rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#84cc16", fontWeight: "700" }}>
            <FaLeaf /> Verdant Living
          </div>
          <div>
            © {new Date().getFullYear()} Verdant Living. All rights reserved.
          </div>
          <div style={{ display: "flex", gap: "16px" }}>
            {links.map((link) => (
              <Link key={link.label} to={link.path} style={{ color: "#9ca3af", textDecoration: "none", margin: "0 8px" }}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}

export default PublicLayout;