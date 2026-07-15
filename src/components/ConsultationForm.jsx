import { useState } from "react";
import { motion } from "framer-motion";
import "../styles/consultation.css";

function ConsultationForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    bookingDate: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.bookingDate) {
      alert("Please fill in all fields");
      return;
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert("Please enter a valid email address (e.g. name@example.com)");
      return;
    }

    console.log("Booking submitted:", formData);
    setSubmitted(true);

    setTimeout(() => {
      setFormData({ name: "", email: "", bookingDate: "" });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <motion.div
      className="consultation-section"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="consultation-header">
        <h2>Book Your Plant Consultation</h2>
        <p>Get expert advice on plant care tailored to your home</p>
      </div>

      {submitted ? (
        <motion.div
          className="success-message"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <h3>✓ Booking Confirmed!</h3>
          <p>Thank you, {formData.name}! We'll contact you at {formData.email} soon.</p>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="consultation-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="bookingDate">Preferred Booking Date</label>
            <input
              type="datetime-local"
              id="bookingDate"
              name="bookingDate"
              value={formData.bookingDate}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="submit-button">
            Book Consultation
          </button>
        </form>
      )}
    </motion.div>
  );
}

export default ConsultationForm;
