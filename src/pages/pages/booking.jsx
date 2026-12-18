import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./booking.css";

export default function Booking() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("bashanaDemoUser") || "null");
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
    room: "",
    checkIn: "",
    checkOut: "",
    guests: "1",
    request: "",
  });
  const [message, setMessage] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  function handleBooking(e) {
    e.preventDefault();
    if (!user || user.role !== "Guest") {
      setMessage("Please log in with your guest account before submitting a booking.");
      return;
    }
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim() || !form.room || !form.checkIn || !form.checkOut) {
      setMessage("Please complete all required fields.");
      return;
    }
    if (form.checkOut <= form.checkIn) {
      setMessage("Check-out must be after check-in.");
      return;
    }

    const bookings = JSON.parse(localStorage.getItem("bashanaBookings") || "[]");
    bookings.push({
      ...form,
      email: user.email,
      name: form.name.trim(),
      bookingId: Date.now(),
      status: "Pending",
      createdAt: new Date().toISOString(),
    });
    localStorage.setItem("bashanaBookings", JSON.stringify(bookings));
    navigate("/guest-dashboard");
  }

  const today = new Date();
  const todayString = `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,"0")}-${String(today.getDate()).padStart(2,"0")}`;

  return (
    <div className="booking-page">
      <header className="booking-header"><Link to="/" className="booking-logo">BASHANA</Link><nav><Link to="/">Home</Link><Link to="/guest-dashboard">My Dashboard</Link><Link to="/login">Guest Login</Link></nav></header>
      <main className="booking-container">
        <div className="booking-heading"><p>PLAN YOUR STAY</p><h1>Book Your Room</h1><p>Tell us about your visit to Bashana Guest House in Kayonza.</p></div>
        {!user || user.role !== "Guest" ? <div className="booking-login-notice"><p>Please log in with a registered guest account before booking.</p><Link className="booking-submit" to="/login">Go to Guest Login</Link></div> : (
          <form className="booking-form" onSubmit={handleBooking}>
            <div className="booking-grid">
              <div className="booking-field"><label htmlFor="name">Full Name *</label><input id="name" name="name" value={form.name} onChange={handleChange} required /></div>
              <div className="booking-field"><label htmlFor="email">Email Address *</label><input id="email" name="email" type="email" value={form.email} readOnly required /></div>
              <div className="booking-field"><label htmlFor="phone">Phone Number *</label><input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange} required /></div>
              <div className="booking-field"><label htmlFor="room">Room Type *</label><select id="room" name="room" value={form.room} onChange={handleChange} required><option value="">Select a room</option><option>Comfortable Rooms</option><option>Family Accommodation</option><option>Private Stay</option></select></div>
              <div className="booking-field"><label htmlFor="checkIn">Check-in Date *</label><input id="checkIn" name="checkIn" type="date" min={todayString} value={form.checkIn} onChange={handleChange} required /></div>
              <div className="booking-field"><label htmlFor="checkOut">Check-out Date *</label><input id="checkOut" name="checkOut" type="date" min={form.checkIn || todayString} value={form.checkOut} onChange={handleChange} required /></div>
              <div className="booking-field"><label htmlFor="guests">Number of Guests</label><select id="guests" name="guests" value={form.guests} onChange={handleChange}><option value="1">1 Guest</option><option value="2">2 Guests</option><option value="3">3 Guests</option><option value="4">4 Guests</option><option value="5+">5 or More Guests</option></select></div>
            </div>
            <div className="booking-field request-field"><label htmlFor="request">Special Requests</label><textarea id="request" name="request" value={form.request} onChange={handleChange} rows="4" placeholder="Any additional information?" /></div>
            <button className="booking-submit" type="submit">Submit Booking Request</button>
            {message && <p className="booking-message" role="alert">{message}</p>}
          </form>
        )}
      </main>
      <footer className="booking-footer">BASHANA GUEST HOUSE · Kayonza, Rwanda</footer>
    </div>
  );
}
