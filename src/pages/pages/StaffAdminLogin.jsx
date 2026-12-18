import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./staff-admin-login.css";

const DEMO_USERS = [
  { email: "staff@bashana.demo", password: "Staff123!", role: "Staff", name: "Demo Staff" },
  { email: "admin@bashana.demo", password: "Admin123!", role: "Admin", name: "Demo Admin" },
];

export default function StaffAdminLogin() {
  const navigate = useNavigate();
  const [role, setRole] = useState("Staff");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  function handleLogin(e) {
    e.preventDefault();
    const account = DEMO_USERS.find((item) =>
      item.email === email.trim().toLowerCase() &&
      item.password === password &&
      item.role === role
    );

    if (!account) {
      setMessage("Sign-in failed. Check the selected account type, email address, and password.");
      return;
    }

    localStorage.setItem("bashanaDemoUser", JSON.stringify({
      email: account.email,
      name: account.name,
      role: account.role,
    }));

    navigate(account.role === "Admin" ? "/admin-dashboard" : "/staff-dashboard");
  }

  return (
    <div className="staff-login-page">
      <header className="simple-header">
        <Link className="brand" to="/">BASHANA</Link>
        <nav><Link to="/">Home</Link><Link to="/login">Guest Login</Link><Link to="/register">Register</Link></nav>
      </header>
      <main className="staff-login-layout">
        <section className="staff-login-card">
          <p className="eyebrow">TEAM ACCESS</p>
          <h1>Staff / Admin Login</h1>
          <p className="muted">Sign in to the management demo.</p>
          <form onSubmit={handleLogin}>
            <label htmlFor="staff-role">Account Type</label>
            <select id="staff-role" value={role} onChange={(e) => {setRole(e.target.value);setMessage("");}}>
              <option value="Staff">Staff</option>
              <option value="Admin">Admin</option>
            </select>
            <label htmlFor="staff-email">Email Address</label>
            <input id="staff-email" type="email" value={email} onChange={(e) => {setEmail(e.target.value);setMessage("");}} required />
            <label htmlFor="staff-password">Password</label>
            <input id="staff-password" type="password" value={password} onChange={(e) => {setPassword(e.target.value);setMessage("");}} required />
            <button type="submit">Sign In</button>
          </form>
          {message && <p className="staff-message" role="alert">{message}</p>}
          <Link className="back-link" to="/">← Back to Home</Link>
        </section>
      </main>
      <footer className="simple-footer">BASHANA GUEST HOUSE · Kayonza, Rwanda</footer>
    </div>
  );
}
