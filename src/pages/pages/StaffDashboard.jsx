import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./dashboard.css";

export default function StaffDashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("bashanaDemoUser") || "null");
  const [bookings, setBookings] = useState(() => JSON.parse(localStorage.getItem("bashanaBookings") || "[]"));

  if (!user || user.role !== "Staff") {
    return <div className="dashboard-page"><main className="access-card"><h1>Staff access required</h1><p>Please sign in through Staff/Admin Login.</p><Link className="dashboard-button" to="/staff-admin-login">Staff/Admin Login</Link></main></div>;
  }

  function updateStatus(id, status) {
    const updated = bookings.map((booking) => booking.bookingId === id ? { ...booking, status } : booking);
    setBookings(updated);
    localStorage.setItem("bashanaBookings", JSON.stringify(updated));
  }
  function logout() { localStorage.removeItem("bashanaDemoUser"); navigate("/staff-admin-login"); }

  return (
    <div className="dashboard-page">
      <header className="dashboard-header"><Link to="/" className="brand">BASHANA</Link><div className="header-actions"><span className="role-chip">Staff</span><button className="secondary-button" onClick={logout}>Log Out</button></div></header>
      <main className="dashboard-content">
        <div className="dashboard-welcome"><div><p className="eyebrow">OPERATIONS</p><h1>Staff Dashboard</h1><p className="muted">Welcome, {user.name || user.email}. Review booking requests and update their status.</p></div></div>
        <div className="stat-grid"><div className="stat-card"><span>Total Requests</span><strong>{bookings.length}</strong></div><div className="stat-card"><span>Pending</span><strong>{bookings.filter((b) => (b.status || "Pending") === "Pending").length}</strong></div><div className="stat-card"><span>Confirmed</span><strong>{bookings.filter((b) => b.status === "Confirmed").length}</strong></div></div>
        <section className="panel"><div className="panel-heading"><h2>Booking Requests</h2><span>Demo management</span></div>
          {bookings.length === 0 ? <div className="empty-state"><h3>No booking requests yet</h3><p>Guest bookings will appear here.</p></div> :
            <div className="table-wrap"><table><thead><tr><th>Guest</th><th>Room</th><th>Dates</th><th>Guests</th><th>Status</th><th>Update</th></tr></thead><tbody>{bookings.map((b) => <tr key={b.bookingId}><td>{b.name}<small>{b.email}</small></td><td>{b.room}</td><td>{b.checkIn}<small>to {b.checkOut}</small></td><td>{b.guests || "1"}</td><td><span className={`status status-${(b.status || "Pending").toLowerCase()}`}>{b.status || "Pending"}</span></td><td><select aria-label={`Update status for ${b.name}`} value={b.status || "Pending"} onChange={(e) => updateStatus(b.bookingId, e.target.value)}><option>Pending</option><option>Confirmed</option><option>Cancelled</option></select></td></tr>)}</tbody></table></div>}
        </section>
        <p className="demo-note">This is a frontend-only demonstration. Changes are saved in this browser.</p>
      </main>
    </div>
  );
}
