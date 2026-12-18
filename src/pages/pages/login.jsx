import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./login.css";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  function handleLogin(e) {
    e.preventDefault();
    const normalizedEmail = email.trim().toLowerCase();
    const accounts = JSON.parse(localStorage.getItem("bashanaGuestAccounts") || "[]");
    const account = accounts.find((item) =>
      item.email === normalizedEmail && item.password === password && item.role === "Guest"
    );

    if (!account) {
      setMessage("We couldn't find a matching guest account. Register first or check your email and password.");
      return;
    }

    localStorage.setItem("bashanaDemoUser", JSON.stringify({
      email: account.email,
      name: account.name,
      role: "Guest",
    }));
    navigate("/guest-dashboard");
  }

  return (
    <div className="login-page">
      <header className="login-header">
        <Link className="login-logo" to="/">BASHANA</Link>
        <nav><Link to="/">Home</Link><Link to="/booking">Book a Room</Link><Link to="/register">Register</Link></nav>
      </header>
      <main className="login-layout">
        <section className="auth-card">
          <p className="login-subtitle">WELCOME BACK</p>
          <h1>Guest Login</h1>
          <p className="login-description">Sign in to view your Bashana booking requests.</p>
          <form onSubmit={handleLogin}>
            <label htmlFor="guest-email">Email Address</label>
            <input id="guest-email" type="email" value={email} onChange={(e) => {setEmail(e.target.value);setMessage("");}} autoComplete="email" required />
            <label htmlFor="guest-password">Password</label>
            <input id="guest-password" type="password" value={password} onChange={(e) => {setPassword(e.target.value);setMessage("");}} autoComplete="current-password" required />
            <button type="submit">Login as Guest</button>
          </form>
          {message && <p className="auth-message" role="alert">{message}</p>}
          <p className="below-form">Don't have an account? <Link to="/register">Register</Link></p>
          <Link className="back-link" to="/">← Back to Home</Link>
        </section>
      </main>
      <footer className="login-footer">BASHANA GUEST HOUSE · Kayonza, Rwanda</footer>
    </div>
  );
}
