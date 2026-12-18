import "./app.css";
import { Link, Routes, Route } from "react-router-dom";

import LoginChoice from "./pages/pages/LoginChoice.jsx";
import Login from "./pages/pages/login.jsx";
import Register from "./pages/pages/RegisterPage.jsx";
import Booking from "./pages/pages/booking.jsx";
import GuestDashboard from "./pages/pages/GuestDashboard.jsx";
import StaffAdminLogin from "./pages/pages/StaffAdminLogin.jsx";
import StaffDashboard from "./pages/pages/StaffDashboard.jsx";
import AdminDashboard from "./pages/pages/AdminDashboard.jsx";

import room1 from "./assets/images/room1.jpg";
import room2 from "./assets/images/room2.jpg";
import room3 from "./assets/images/room3.jpg";
import coffee from "./assets/images/coffee.jpg";
import gallery1 from "./assets/images/gallery1.jpg";
import gallery2 from "./assets/images/gallery2.jpg";
import gallery3 from "./assets/images/gallery3.jpg";
import gallery4 from "./assets/images/gallery4.jpg";

function HomePage() {
  return (
    <div>
      <header className="navbar">
        <div className="logo">BASHANA</div>
        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#rooms">Rooms</a>
          <a href="#food">Food &amp; Coffee</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
          <Link to="/sign-in" className="login-link">Sign In</Link>
          <Link to="/booking" className="login-link">Book Now</Link>
        </nav>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="hero-content">
            <p>WELCOME TO KAYONZA</p>
            <h1>Bashana Guest House</h1>
            <p>A comfortable place to stay, relax, enjoy good food and great coffee.</p>
            <div className="hero-buttons">
              <a href="#rooms">Explore Rooms</a>
              <a href="#contact">Contact Us</a>
            </div>
          </div>
        </section>

        <section id="about" className="section about-section">
          <div className="about-content">
            <p className="section-label">ABOUT US</p>
            <h2>Welcome to Bashana</h2>
            <p>Bashana Guest House is a welcoming place in Kayonza, Rwanda, offering comfortable accommodation and a relaxing environment for visitors.</p>
            <p>Guests can enjoy comfortable rooms, delicious food and a coffee shop experience while discovering the beauty of the area.</p>
          </div>
        </section>

        <section id="rooms" className="section light-section">
          <div className="section-heading">
            <p className="section-label">STAY WITH US</p>
            <h2>Rooms &amp; Accommodation</h2>
            <p>Comfortable spaces designed to make your stay relaxing, peaceful and memorable.</p>
          </div>
          <div className="room-cards">
            <div className="room-card">
              <img src={room1} alt="Bashana Guest House room" />
              <div className="room-content"><h3>Comfortable Rooms</h3><p>Enjoy a comfortable and welcoming room designed for a relaxing stay in Kayonza.</p></div>
            </div>
            <div className="room-card">
              <img src={room2} alt="Bashana Guest House family room" />
              <div className="room-content"><h3>Family Accommodation</h3><p>Spacious accommodation suitable for families and visitors travelling together.</p></div>
            </div>
            <div className="room-card">
              <img src={room3} alt="Bashana Guest House private room" />
              <div className="room-content"><h3>Private Stay</h3><p>A peaceful accommodation option for guests looking for extra space and comfort.</p></div>
            </div>
          </div>
        </section>

        <section id="food" className="food-section">
          <div className="food-container">
            <div className="food-image"><img src={coffee} alt="Coffee and food at Bashana" /></div>
            <div className="food-content">
              <p>COFFEE &amp; FOOD</p>
              <h2>Good Coffee.<br />Good Food.<br />Good Moments.</h2>
              <p>Take a break and enjoy a welcoming atmosphere, delicious food and great coffee during your stay at Bashana.</p>
              <div className="food-highlights">
                <div><span>☕</span><h3>Coffee</h3><p>Enjoy a relaxing coffee experience.</p></div>
                <div><span>🍽️</span><h3>Food</h3><p>Discover delicious meals and snacks.</p></div>
                <div><span>✨</span><h3>Good Moments</h3><p>Relax, connect and enjoy your time.</p></div>
              </div>
              <a href="#contact" className="food-button">Visit Us</a>
            </div>
          </div>
        </section>

        <section id="gallery" className="section">
          <div className="section-heading"><p>OUR SPACE</p><h2>Gallery</h2><p>Explore the atmosphere of Bashana Guest House.</p></div>
          <div className="gallery">
            <div className="gallery-item"><img src={gallery1} alt="Bashana Guest House exterior" /></div>
            <div className="gallery-item"><img src={gallery2} alt="Bashana Guest House room" /></div>
            <div className="gallery-item"><img src={gallery3} alt="Bashana food and coffee" /></div>
            <div className="gallery-item"><img src={gallery4} alt="Bashana outdoor space" /></div>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="section-heading"><p className="section-label">GET IN TOUCH</p><h2>Visit Bashana Guest House</h2><p>We would love to welcome you to Bashana.</p></div>
          <div className="contact-info">
            <div className="contact-card"><h3>📍 Location</h3><p>Kayonza, Rwanda</p></div>
            <div className="contact-card"><h3>📞 Phone</h3><p>0783 199 048</p></div>
            <div className="contact-card"><h3>☕ Coffee Shop</h3><p>Good coffee and food nearby</p></div>
          </div>
        </section>
      </main>
      <footer><h3>BASHANA GUEST HOUSE</h3><p>Comfort • Food • Coffee • Good Moments</p></footer>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/sign-in" element={<LoginChoice />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/booking" element={<Booking />} />
      <Route path="/guest-dashboard" element={<GuestDashboard />} />
      <Route path="/staff-admin-login" element={<StaffAdminLogin />} />
      <Route path="/staff-dashboard" element={<StaffDashboard />} />
      <Route path="/admin-dashboard" element={<AdminDashboard />} />
    </Routes>
  );
}

export default App;
