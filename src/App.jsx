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

    console.log("Submit clicked!", form); // ✅ Debug: check if function fires

    // Basic validation
    if (!form.name || !form.contact || !form.address || !form.date || !form.time) {
      alert("Please fill in all fields");
      return;
    }

    try {
      // Check if schedule already exists
      const q = query(
        collection(db, "bookings"),
        where("date", "==", form.date),
        where("time", "==", form.time)
      );

      const existing = await getDocs(q);

      if (!existing.empty) {
        console.log("Duplicate booking detected"); // ✅ Debug
        alert("This schedule is already booked!");
        return;
      }

      // Save to Firebase
      const docRef = await addDoc(collection(db, "bookings"), {
        name: form.name,
        contact: form.contact,
        address: form.address,
        date: form.date,
        time: form.time,
        createdAt: Timestamp.now()
      });

      console.log("Booking saved with ID:", docRef.id); // ✅ Debug
      alert("Booking submitted successfully!");

      // Reset form
      setForm({
        name: "",
        contact: "",
        address: "",
        date: "",
        time: ""
      });

    } catch (error) {
      console.error("Error adding booking:", error);
      alert("Error submitting booking — check console for details");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Booking System</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Full Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        /><br /><br />

        <input
          placeholder="Contact Number"
          value={form.contact}
          onChange={(e) => setForm({ ...form, contact: e.target.value })}
        /><br /><br />

        <input
          placeholder="Address"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
        /><br /><br />

        <input
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        /><br /><br />

        <input
          type="time"
          value={form.time}
          onChange={(e) => setForm({ ...form, time: e.target.value })}
        /><br /><br />

        <button type="submit">Book Now</button>
      </form>
    </div>
  );
}

export default App;