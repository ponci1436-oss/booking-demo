import { useState } from "react";
import { db } from "./firebase";
import { collection, addDoc } from "firebase/firestore";

function App() {
  const [form, setForm] = useState({
    name: "",
    contact: "",
    address: "",
    date: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addDoc(collection(db, "bookings"), form);
      alert("Booking submitted!");

      setForm({
        name: "",
        contact: "",
        address: "",
        date: ""
      });
    } catch (error) {
      console.error(error);
      alert("Error submitting booking");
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

        <button type="submit">Book Now</button>
      </form>
    </div>
  );
}

export default App;