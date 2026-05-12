import React from 'react';
import { FaDumbbell,FaBars, FaShoppingCart, FaUser,  FaSearch } from 'react-icons/fa';
import '../css/navbar.css';
import { NavLink } from 'react-router-dom';
import CartWidget from './CartWidget';

const NavBar = () => {
  return (
    <header className="header">
      {/* Logo */}
      <NavLink to="/" className="logo">
        <FaDumbbell className="logo-icon" /> 
        <span>FitStore</span>
      </NavLink>

      {/* Links de Navegación */}
      <nav className="navbar">
        <NavLink to="/" className="nav-link">Inicio</NavLink>
        <NavLink to="/category/Suplementos" className="nav-link">Suplementos</NavLink>
        <NavLink to="/category/Ropa" className="nav-link">Ropa</NavLink>
        <NavLink to="/category/Accesorios" className="nav-link">Accesorios</NavLink>
        <NavLink to="#equipamiento" className="nav-link">Equipamiento</NavLink>
        <NavLink to="#reviews" className="nav-link">Opiniones</NavLink>
        <NavLink to="#blog" className="nav-link">Blog</NavLink>
      </nav>

     
      <div className="icons">
        <FaSearch className="icon-btn" title="Buscar" />
        <CartWidget/>
        <FaUser className="icon-btn" title="Perfil" />
        <FaBars className="icon-btn menu-bar" id="menu-btn" />
      </div>
    </header>
  );
};

export default NavBar;