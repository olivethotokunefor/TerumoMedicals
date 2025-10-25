import React from "react";
import { motion } from "framer-motion";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <motion.div
        className="footer-wrapper"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <div className="footer-top">
          <div className="footer-brand">
            <img
              src="https://www.terumomedical.com/content/terumo-tmc-internet/en_us/shared/global-elements/menus-and-nav/headers/header-v2/_jcr_content/module-par/layout_container/grid-content-par/columncontainer/column1_par/columncontainer/column1_par/image.img.png/1669277099972.png"
              alt="Terumo Medical Logo"
              className="footer-logo"
            />
            <p>
              Advancing healthcare with precision, compassion, and innovation
              — every day.
            </p>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/solutions">Solutions</a></li>
              <li><a href="/contact">Contact</a></li>
              <li><a href="/about">About</a></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h4>Get in Touch</h4>
            <p>📍 Somerset, NJ, United States</p>
            <p>📞 +1-732-302-4900</p>
            <p>✉️ info@terumomedical.com</p>
          </div>
        </div>

        <div className="footer-divider"></div>

        <div className="footer-bottom">
          <div className="social-links">
            <a href="https://facebook.com" aria-label="Facebook">
              <i className="ri-facebook-fill"></i>
            </a>
            <a href="https://linkedin.com" aria-label="LinkedIn">
              <i className="ri-linkedin-fill"></i>
            </a>
            <a href="https://twitter.com" aria-label="Twitter">
              <i className="ri-twitter-x-fill"></i>
            </a>
            <a href="https://instagram.com" aria-label="Instagram">
              <i className="ri-instagram-line"></i>
            </a>
          </div>
          <p>
            © {new Date().getFullYear()} Terumo Medical Corporation. All rights
            reserved.
          </p>
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;
