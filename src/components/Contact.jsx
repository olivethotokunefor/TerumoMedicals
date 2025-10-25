import React, { useState } from "react";
import "./Contact.css";

const offices = [
  {
    id: 1,
    name: "Terumo Corporation (Global Headquarters)",
    address: "2-44-1 Hatagaya, Shibuya-ku, Tokyo 151-0072, Japan",
    phone: "+81-3-3374-8111",
  },
  {
    id: 2,
    name: "Terumo Medical Corporation (North America HQ)",
    address: "265 Davidson Avenue Suite 320, Somerset, NJ 08873 U.S.A.",
    phone: "+1-732-302-4900",
    website: "www.terumomedical.com",
  },
  {
    id: 3,
    name: "Terumo Europe N.V.",
    address: "Interleuvenlaan 40, B-3001 Leuven, Belgium",
    phone: "+32-16-38-12-11",
    website: "www.terumo-europe.com",
  },
  {
    id: 4,
    name: "Terumo India Private Limited",
    address:
      "7th & 8th Floor, Tower 1, WorldMark, Sector 65, Gurgaon 122001, Haryana, India",
    phone: "+91-124-471-8700",
    website: "www.terumoindia.com",
  },
  {
    id: 5,
    name: "Terumo Latin America Corporation",
    address: "121 Alhambra Plaza Suite 1120, Coral Gables, FL 33134 U.S.A.",
    phone: "+1-305-477-4822",
    website: "www.terumolatinamerica.com",
  },
  {
    id: 6,
    name: "Terumo Asia Holdings Pte. Ltd.",
    address: "300 Beach Road #37-01 The Concourse, Singapore 199555",
    phone: "+65-6-295-1792",
    website: "www.terumo-asiapacific.com",
  },
  {
    id: 7,
    name: "Terumo UK Ltd.",
    address: "Otium House, Bagshot, Surrey GU19 5LL, United Kingdom",
    phone: "+44-1276-480440",
  },
];

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const validate = ({ name, email, message }) => {
    if (!name.trim() || name.length < 2) return "Please enter your name.";
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(email)) return "Please enter a valid email.";
    if (!message.trim() || message.length < 10)
      return "Message must be at least 10 characters.";
    return "";
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const v = validate(form);
    if (v) {
      setError(v);
      return;
    }
    setLoading(true);
    try {
   const res = await fetch("http://localhost:5000/api/contact", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(form),
});

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Server error");
      setSuccess("Thanks — your message was sent!");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const visibleOffices = showAll ? offices : offices.slice(0, 6);

  return (
    <section className="contact page-container">
      <section className="contact-page">
        <header className="contact-header">
          <h2>Our Global Offices</h2>
          <p>
            Terumo operates worldwide — advancing healthcare with a local
            presence and global expertise.
          </p>
        </header>

        <div className="contact-grid">
          {visibleOffices.map((office) => (
            <div key={office.id} className="contact-card fade-in">
              <h4>{office.name}</h4>
              <p className="address">{office.address}</p>
              <p className="phone">
                <span>📞</span>{" "}
                <a href={`tel:${office.phone}`}>{office.phone}</a>
              </p>
              {office.website && (
                <p className="website">
                  🌐{" "}
                  <a
                    href={`https://${office.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {office.website}
                  </a>
                </p>
              )}
            </div>
          ))}
        </div>

        <button className="view-more" onClick={() => setShowAll(!showAll)}>
          {showAll ? "View Less" : "View More"}
        </button>
      </section>

      <header className="section-header">
        <h2>Contact Us</h2>
        <p>Questions about products or partnerships? Send us a message.</p>
      </header>

      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        <label>
          <span>Name</span>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          <span>Email</span>
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          <span>Message</span>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            required
            rows="6"
          />
        </label>

        <div className="form-actions">
          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "Sending..." : "Send Message"}
          </button>
        </div>

        {error && <div className="form-error">{error}</div>}
        {success && <div className="form-success">{success}</div>}
      </form>
    </section>
  );
};

export default Contact;
