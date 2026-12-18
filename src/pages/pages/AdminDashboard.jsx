import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./dashboard.css";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("bashanaDemoUser") || "null");
  const [bookings, setBookings] = useState(() => JSON.parse(localStorage.getItem("bashanaBookings") || "[]"));
  const accounts = JSON.parse(localStorage.getItem("bashanaGuestAccounts") || "[]");

  if (!user || user.role !== "Admin") {
    return <div className="dashboard-page"><main className="access-card"><h1>Admin access required</h1><p>Please sign in with the demo Admin account.</p><Link className="dashboard-button" to="/staff-admin-login">Staff/Admin Login</Link></main></div>;
  }

  function updateStatus(id, status) {
    const updated = bookings.map((booking) => booking.bookingId === id ? { ...booking, status } : booking);
    setBookings(updated);
    localStorage.setItem("bashanaBookings", JSON.stringify(updated));
  }
  function logout() { localStorage.removeItem("bashanaDemoUser"); navigate("/staff-admin-login"); }

  return (
    <div className="dashboard-page">
      <header className="dashboard-header"><Link to="/" className="brand">BASHANA</Link><div className="header-actions"><span className="role-chip admin-chip">Admin</span><button className="secondary-button" onClick={logout}>Log Out</button></div></header>
      <main className="dashboard-content">
        <div className="dashboard-welcome"><div><p className="eyebrow">MANAGEMENT</p><h1>Admin Dashboard</h1><p className="muted">Welcome, {user.name || user.email}. Review the current demo activity.</p></div><Link className="dashboard-button" to="/">View Website</Link></div>
        <div className="stat-grid"><div className="stat-card"><span>Guest Accounts</span><strong>{accounts.length}</strong></div><div className="stat-card"><span>Total Bookings</span><strong>{bookings.length}</strong></div><div className="stat-card"><span>Pending Requests</span><strong>{bookings.filter((b) => (b.status || "Pending") === "Pending").length}</strong></div><div className="stat-card"><span>Confirmed</span><strong>{bookings.filter((b) => b.status === "Confirmed").length}</strong></div></div>
        <section className="panel"><div className="panel-heading"><h2>All Booking Requests</h2><span>Admin overview</span></div>
          {bookings.length === 0 ? <div className="empty-state"><h3>No booking requests yet</h3><p>Booking requests from guests will appear here.</p></div> :
            <div className="table-wrap"><table><thead><tr><th>Guest</th><th>Contact</th><th>Room</th><th>Dates</th><th>Status</th><th>Update</th></tr></thead><tbody>{bookings.map((b) => <tr key={b.bookingId}><td>{b.name}</td><td>{b.email}<small>{b.phone}</small></td><td>{b.room}</td><td>{b.checkIn}<small>to {b.checkOut}</small></td><td><span className={`status status-${(b.status || "Pending").toLowerCase()}`}>{b.status || "Pending"}</span></td><td><select aria-label={`Update status for ${b.name}`} value={b.status || "Pending"} onChange={(e) => updateStatus(b.bookingId, e.target.value)}><option>Pending</option><option>Confirmed</option><option>Cancelled</option></select></td></tr>)}</tbody></table></div>}
        </section>
        <p className="demo-note">Admin access is simulated in frontend code. This is not secure authentication and should not be used for real guest data.</p>
      </main>
    </div>
  );
}
