// App.jsx
import { useState } from "react";
import { db } from "./firebase";
import {
  collection,
  addDoc,
  Timestamp,
  query,
  where,
  getDocs
} from "firebase/firestore";

function App() {
  const [form, setForm] = useState({
    name: "",
    contact: "",
    address: "",
    date: "",
    time: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Submit clicked!", form);

    if (!form.name || !form.contact || !form.address || !form.date || !form.time) {
      alert("Please fill in all fields");
      return;
    }

    try {
      const q = query(
        collection(db, "bookings"),
        where("date", "==", form.date),
        where("time", "==", form.time)
      );
      const existing = await getDocs(q);
      if (!existing.empty) {
        alert("This schedule is already booked!");
        return;
      }

      const docRef = await addDoc(collection(db, "bookings"), {
        ...form,
        createdAt: Timestamp.now()
      });

      console.log("Booking saved with ID:", docRef.id);
      alert("Booking submitted successfully!");
      setForm({ name: "", contact: "", address: "", date: "", time: "" });
    } catch (error) {
      console.error("Error adding booking:", error);
      alert("Error submitting booking — check console for details");
    }
  };

  // ----------------- Styles -----------------
  const navStyle = {
    position: "sticky",
    top: 0,
    background: "#007ACC",
    padding: "15px 20px",
    display: "flex",
    justifyContent: "center",
    gap: 30,
    zIndex: 1000
  };

  const navLinkStyle = {
    color: "#fff",
    textDecoration: "none",
    fontWeight: "bold",
    cursor: "pointer"
  };

  const sectionStyle = { padding: "80px 20px", maxWidth: 1000, margin: "0 auto" };
  const heroStyle = {
    textAlign: "center",
    background: "#007ACC",
    color: "#fff",
    padding: "120px 20px",
    borderRadius: 8,
    marginBottom: 40
  };
  const cardStyle = {
    borderRadius: 8,
    padding: 20,
    marginBottom: 20,
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    flex: "1 1 250px",
    background: "#fff"
  };
  const buttonStyle = {
    background: "#00B894",
    color: "#fff",
    border: "none",
    padding: "12px 20px",
    borderRadius: 6,
    cursor: "pointer",
    fontWeight: "bold"
  };
  const inputStyle = { width: "100%", padding: 10, marginBottom: 15, borderRadius: 6, border: "1px solid #ccc", fontSize: 16 };

  // ----------------- Smooth scroll -----------------
  const scrollToSection = (id) => {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif", lineHeight: 1.6, scrollBehavior: "smooth" }}>
      {/* Navbar */}
      <nav style={navStyle}>
        <span style={navLinkStyle} onClick={() => scrollToSection("home")}>Home</span>
        <span style={navLinkStyle} onClick={() => scrollToSection("about")}>About</span>
        <span style={navLinkStyle} onClick={() => scrollToSection("certifications")}>Certifications</span>
        <span style={navLinkStyle} onClick={() => scrollToSection("services")}>Services</span>
        <span style={navLinkStyle} onClick={() => scrollToSection("booking")}>Book</span>
      </nav>

      {/* Hero Section */}
      <section id="home" style={heroStyle}>
        <h1 style={{ fontSize: 48, marginBottom: 20 }}>Roof Cleaners</h1>
        <p style={{ fontSize: 20, maxWidth: 600, margin: "0 auto" }}>
          Professional roof cleaning services — keeping your home safe, clean, and beautiful.
        </p>
      </section>

      {/* About Section */}
      <section id="about" style={sectionStyle}>
        <h2>About Us</h2>
        <p>
          Roof Cleaners is a certified professional roof cleaning company with over 10 years of experience.
          We specialize in removing moss, dirt, and debris from all types of roofing materials while preserving
          the integrity of your home. Our team is trained, insured, and committed to providing safe and reliable services.
        </p>
      </section>

      {/* Certifications */}
      <section id="certifications" style={sectionStyle}>
        <h2>Certifications</h2>
        <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
          <div style={cardStyle}>
            <h3>Safety Certified</h3>
            <p>All staff are trained in ladder and roof safety standards.</p>
          </div>
          <div style={cardStyle}>
            <h3>Eco-Friendly</h3>
            <p>We use environmentally safe cleaning products.</p>
          </div>
          <div style={cardStyle}>
            <h3>Insured</h3>
            <p>Full insurance coverage for every project we take on.</p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" style={sectionStyle}>
        <h2>Our Services</h2>
        <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
          <div style={cardStyle}>
            <h3>Residential Roof Cleaning</h3>
            <p>Keep your home looking new and prevent damage from moss and algae.</p>
          </div>
          <div style={cardStyle}>
            <h3>Commercial Roof Cleaning</h3>
            <p>Safe and efficient cleaning for offices, warehouses, and factories.</p>
          </div>
          <div style={cardStyle}>
            <h3>Gutter & Downspout Cleaning</h3>
            <p>Prevent water damage and maintain proper drainage.</p>
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section id="booking" style={sectionStyle}>
        <h2>Book a Service</h2>
        <form onSubmit={handleSubmit}>
          <input placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={inputStyle} />
          <input placeholder="Contact Number" value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} style={inputStyle} />
          <input placeholder="Address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} style={inputStyle} />
          <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} style={inputStyle} />
          <input type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} style={inputStyle} />
          <button type="submit" style={buttonStyle}>Book Now</button>
        </form>
      </section>
    </div>
  );
}

export default App;