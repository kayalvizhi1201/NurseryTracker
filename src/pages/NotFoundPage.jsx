import { Link } from "react-router-dom";
import { FaLeaf, FaArrowLeft } from "react-icons/fa";

function NotFoundPage() {
  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      background: "linear-gradient(135deg, #f8fafc 0%, #eef8ef 100%)",
      padding: "24px",
      textAlign: "center",
      fontFamily: "'Poppins', sans-serif"
    }}>
      <div style={{
        background: "white",
        border: "1px solid rgba(20, 83, 45, 0.08)",
        borderRadius: "24px",
        padding: "48px 32px",
        boxShadow: "0 20px 45px rgba(15, 23, 42, 0.07)",
        maxWidth: "480px",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center"
      }}>
        <div style={{
          width: "80px",
          height: "80px",
          borderRadius: "50%",
          background: "#ecfdf3",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#14532d",
          fontSize: "36px",
          marginBottom: "24px",
          boxShadow: "0 10px 20px rgba(34, 197, 94, 0.15)"
        }}>
          🌱
        </div>
        
        <h1 style={{ color: "#14532d", fontSize: "4rem", margin: "0 0 8px", fontWeight: "800", lineHeight: "1" }}>404</h1>
        <h2 style={{ color: "#1e293b", fontSize: "1.4rem", margin: "0 0 16px", fontWeight: "700" }}>Page Withered Away</h2>
        
        <p style={{ color: "#64748b", fontSize: "0.95rem", lineHeight: "1.6", margin: "0 0 32px" }}>
          The path you are looking for has either been pruned or was never planted. Let's return you to the garden.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px", width: "100%" }}>
          <Link 
            to="/" 
            style={{
              background: "linear-gradient(135deg, #14532d, #22c55e)",
              color: "white",
              padding: "14px 20px",
              borderRadius: "12px",
              fontWeight: "600",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              boxShadow: "0 10px 15px -3px rgba(20, 83, 45, 0.2)"
            }}
          >
            <FaLeaf /> Back to Storefront
          </Link>
          
          <Link 
            to="/admin" 
            style={{
              background: "#f1f5f9",
              color: "#475569",
              padding: "12px 20px",
              borderRadius: "12px",
              fontWeight: "600",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px"
            }}
          >
            <FaArrowLeft size={12} /> Go to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}

export default NotFoundPage;
