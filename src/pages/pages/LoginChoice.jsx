import { Link } from "react-router-dom";
import "./login-choice.css";

export default function LoginChoice() {
  return (
    <div className="access-choice-page">
      <header className="access-choice-header">
        <Link to="/" className="access-choice-brand">BASHANA</Link>
        <Link to="/" className="access-choice-home">Home</Link>
      </header>

      <main className="access-choice-main">
        <p className="access-choice-eyebrow">ACCOUNT ACCESS</p>
        <h1>Choose how to sign in</h1>
        <p className="access-choice-intro">
          Select the account type that matches you.
        </p>

        <div className="access-choice-options">
          <section className="access-choice-card">
            <h2>Guest</h2>
            <p>Sign in to view your bookings or register for a guest account.</p>
            <Link to="/login" className="access-choice-button">
              Guest Login
            </Link>
          </section>

          <section className="access-choice-card">
            <h2>Staff / Admin</h2>
            <p>Sign in to access the staff or admin management demo.</p>
            <Link to="/staff-admin-login" className="access-choice-button">
              Staff / Admin Login
            </Link>
          </section>
        </div>
      </main>

      <footer className="access-choice-footer">
        BASHANA GUEST HOUSE · Kayonza, Rwanda
      </footer>
    </div>
  );
}
