import { Link } from "react-router";
import { LOGO_URL } from "../utils/constants";

const Footer = () => {
  return (
    <footer className="footer_con">
      <div className="footer_con2">

        {/* Logo + Description */}
        <div className="footer_section">
          <img src={LOGO_URL} alt="Logo" className="footer_logo" />
          <p>
            Vivahabhojanam is a modern food ordering platform delivering
            delicious meals with speed, quality, and care.
          </p>
        </div>

        {/* Navigation */}
        <div className="footer_section">
          <h3>Quick Links</h3>
          <ul className="footer_links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/privacy">Privacy Policy</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer_section">
          <h3>Contact</h3>
          <p>Email: support@vivahabhojanam.in</p>
          <p>Phone: +91 98765 43210</p>
          <p>India</p>
        </div>

        {/* Social Media */}
        <div className="footer_section">
          <h3>Follow Us</h3>
          <div className="footer_social">
            <a href="#">🌐</a>
            <a href="#">📘</a>
            <a href="#">📸</a>
            <a href="#">🐦</a>
          </div>
        </div>

      </div>

      <div className="footer_bottom">
        <p>© 2025 Vivahabhojanam. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
