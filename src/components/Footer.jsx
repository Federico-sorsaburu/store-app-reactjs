 import React from 'react';
import { 
  FaDumbbell, 
  FaInstagram, 
  FaFacebookF, 
  FaTwitter, 
  FaWhatsapp,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt
} from 'react-icons/fa';
import '../css/footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        
    
        <div className="footer-column brand">
          <div className="footer-logo">
            <FaDumbbell className="green-icon" />
            <span>FitStore</span>
          </div>
          <p>Tu tienda de confianza para alcanzar tu mejor versión. Calidad premium en cada producto.</p>
          <div className="social-icons">
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaWhatsapp /></a>
          </div>
        </div>

        
        <div className="footer-column">
          <h3>Categorías</h3>
          <ul>
            <li><a href="#suplementos">Suplementos</a></li>
            <li><a href="#ropa">Ropa</a></li>
            <li><a href="#accesorios">Accesorios</a></li>
            <li><a href="#equipamiento">Equipamiento</a></li>
          </ul>
        </div>

 
        <div className="footer-column">
          <h3>FitStore</h3>
          <ul>
            <li><a href="#home">Inicio</a></li>
            <li><a href="#shop">Tienda</a></li>
            <li><a href="#blog">Blog</a></li>
            <li><a href="#reviews">Opiniones</a></li>
          </ul>
        </div>

   
        <div className="footer-column">
          <h3>Contacto</h3>
          <div className="contact-item">
            <FaMapMarkerAlt className="green-icon" />
            <span>Av. Principal 123, Ciudad</span>
          </div>
          <div className="contact-item">
            <FaPhoneAlt className="green-icon" />
            <span>+1 234 567 890</span>
          </div>
          <div className="contact-item">
            <FaEnvelope className="green-icon" />
            <span>soporte@fitstore.com</span>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} FitStore - Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;