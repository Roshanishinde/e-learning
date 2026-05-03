import React, { useState } from 'react';
import axios from 'axios';
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [responseMsg, setResponseMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const { name, email, message } = formData;

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Validate Email Format
  const isValidEmail = (email) => /\S+@\S+\.\S+/.test(email);

  // Handle Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Client-side validation
    if (!name || !email || !message) {
      setResponseMsg("⚠️ All fields are required!");
      return;
    }
    if (!isValidEmail(email)) {
      setResponseMsg("⚠️ Please enter a valid email address.");
      return;
    }

    setLoading(true);
    try {
      await axios.post("http://localhost:8000/contact/findcontact", formData);
      setResponseMsg("✅ Message sent successfully!");
      setFormData({ name: "", email: "", message: "" });

      // ✅ refresh after 2 seconds
      setTimeout(() => {
        window.location.reload();
      }, 2000);
    } catch (err) {
      console.error(err);
      setResponseMsg("❌ Failed to send message. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-container">
      <h2>📩 Contact Us</h2>

      <form onSubmit={handleSubmit} className="contact-form">
        <input
          type="text"
          name="name"
          value={name}
          onChange={handleChange}
          placeholder="Your Name"
          required
        />

        <input
          type="email"
          name="email"
          value={email}
          onChange={handleChange}
          placeholder="Your Email"
          required
        />

        <textarea
          name="message"
          value={message}
          onChange={handleChange}
          placeholder="Your Message"
          rows="5"
          required
        ></textarea>

        <button type="submit" disabled={loading}>
          {loading ? "Sending..." : "Send Message"}
        </button>
      </form>

      {responseMsg && (
        <p
          className={`response-msg ${
            responseMsg.includes("✅") ? "success" : "error"
          }`}
        >
          {responseMsg}
        </p>
      )}
    </div>
  );
}

export default Contact;
