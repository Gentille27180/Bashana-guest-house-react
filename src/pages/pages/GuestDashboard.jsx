import { Link, useNavigate } from "react-router-dom";
import "./dashboard.css";

export default function GuestDashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("bashanaDemoUser") || "null");

  if (!user || user.role !== "Guest") {
    return <div className="dashboard-page"><main className="access-card"><h1>Guest access required</h1><p>Please sign in with a registered guest account.</p><Link className="dashboard-button" to="/login">Go to Guest Login</Link></main></div>;
  }

  const accounts = JSON.parse(localStorage.getItem("bashanaGuestAccounts") || "[]");
  const account = accounts.find((item) => item.email === user.email);
  const allBookings = JSON.parse(localStorage.getItem("bashanaBookings") || "[]");
  const bookings = allBookings.filter((booking) => (booking.email || "").trim().toLowerCase() === user.email.toLowerCase());

  function logout() {
    localStorage.removeItem("bashanaDemoUser");
    navigate("/login");
  }

  return (
    <div className="dashboard-page">
      <header className="dashboard-header"><Link to="/" className="brand">BASHANA</Link><div className="header-actions"><Link to="/booking">Book a Room</Link><button className="secondary-button" onClick={logout}>Log Out</button></div></header>
      <main className="dashboard-content">
        <div className="dashboard-welcome"><div><p className="eyebrow">GUEST AREA</p><h1>Welcome, {account?.name || user.name || user.email}</h1><p className="muted">View your booking requests and plan your next stay.</p></div><Link className="dashboard-button" to="/booking">+ New Booking</Link></div>
        <div className="stat-grid"><div className="stat-card"><span>Your Requests</span><strong>{bookings.length}</strong></div><div className="stat-card"><span>Pending</span><strong>{bookings.filter((b) => (b.status || "Pending") === "Pending").length}</strong></div><div className="stat-card"><span>Confirmed</span><strong>{bookings.filter((b) => b.status === "Confirmed").length}</strong></div></div>
        <section className="panel"><div className="panel-heading"><h2>Your Booking Requests</h2><span>{bookings.length} total</span></div>
          {bookings.length === 0 ? <div className="empty-state"><h3>No bookings yet</h3><p>Your booking requests will appear here after you submit a room booking using this same email address.</p><Link className="dashboard-button" to="/booking">Book Your First Stay</Link></div> :
            <div className="booking-list">{bookings.map((booking) => <article className="booking-item" key={booking.bookingId}><div><h3>{booking.room || "Room booking"}</h3><p>{booking.checkIn} → {booking.checkOut}</p><p>{booking.guests || "1"} guest(s)</p></div><span className={`status status-${(booking.status || "Pending").toLowerCase()}`}>{booking.status || "Pending"}</span></article>)}</div>}
        </section>
        <p className="demo-note">Frontend coursework demo: booking data is saved in this browser only.</p>
      </main>
    </div>
  );
}
