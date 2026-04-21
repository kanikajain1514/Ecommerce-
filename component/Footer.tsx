import Link from "next/link";
import "./Style.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Logo / About */}
        <div className="footer-section">
          <h2>👟 Shoes</h2>
          <p>Step into style with the latest trends and premium quality footwear.</p>
        </div>

        {/* Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <Link href="/">Home</Link>
          <Link href="/men">Men</Link>
          <Link href="/women">Women</Link>
          <Link href="/sale">Sale</Link>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h3>Contact</h3>
          <p>Email: support@shoes.com</p>
          <p>Phone: +91 9876543210</p>
        </div>

      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <p>© 2026 Shoes. All rights reserved.</p>
      </div>
    </footer>
  );
}