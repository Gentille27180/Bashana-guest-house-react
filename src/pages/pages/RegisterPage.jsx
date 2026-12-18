import { useState } from "react";
import { Link } from "react-router-dom";
import "./register.css";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  function handleRegister(e) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim() || !password || !confirmPassword) {
      setMessage("Please fill in all fields.");
      return;
    }
    if (password.length < 6) {
      setMessage("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    const accounts = JSON.parse(localStorage.getItem("bashanaGuestAccounts") || "[]");
    const normalizedEmail = email.trim().toLowerCase();

    if (accounts.some((account) => account.email === normalizedEmail)) {
      setMessage("This email is already registered. Please log in.");
      return;
    }

    accounts.push({
      name: name.trim(),
      email: normalizedEmail,
      phone: phone.trim(),
      password,
      role: "Guest",
    });

    localStorage.setItem("bashanaGuestAccounts", JSON.stringify(accounts));
    setMessage("Account created successfully. You can now log in.");

    setName("");
    setEmail("");
    setPhone("");
    setPassword("");
    setConfirmPassword("");
  }

  return (
    <div className="register-page">
      <header className="simple-header">
        <Link className="brand" to="/">BASHANA</Link>
        <nav><Link to="/">Home</Link><Link to="/login">Guest Login</Link><Link to="/staff-admin-login">Staff/Admin Login</Link></nav>
      </header>
      <main className="register-layout">
        <section className="register-card">
          <p className="eyebrow">JOIN BASHANA</p>
          <h1>Create Account</h1>
          <p className="muted">Register for your Bashana Guest House account.</p>
          <form onSubmit={handleRegister}>
            <label htmlFor="register-name">Full Name</label>
            <input id="register-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required />
            <label htmlFor="register-email">Email Address</label>
            <input id="register-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
            <label htmlFor="register-phone">Phone Number</label>
            <input id="register-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" required />
            <label htmlFor="register-password">Password</label>
            <input id="register-password" type="password" minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" required />
            <label htmlFor="register-confirm">Confirm Password</label>
            <input id="register-confirm" type="password" minLength={6} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} autoComplete="new-password" required />
            <button className="primary-button" type="submit">Create Account</button>
          </form>
          {message && <p className="form-message" role="status">{message}</p>}
          <p className="below-form">Already registered? <Link to="/login">Guest Login</Link></p>
          <p className="below-form">Working at Bashana? <Link to="/staff-admin-login">Staff/Admin Login</Link></p>
          <Link className="back-link" to="/">← Back to Home</Link>
        </section>
      </main>
      <footer className="simple-footer">BASHANA GUEST HOUSE · Kayonza, Rwanda</footer>
    </div>
  );
}
