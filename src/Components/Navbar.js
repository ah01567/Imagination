import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import SearchIcon from '@mui/icons-material/Search';
import PermIdentityIcon from '@mui/icons-material/PermIdentity';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import './Navbar.css';

export default function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      {/* Top Navigation Bar */}
      <div className="navbar">
        <div className="navbar-left mobile-toggle" onClick={toggleMenu}>
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </div>

        <div className="navbar-center">
          <Link to="/">
            <img
              src="https://firebasestorage.googleapis.com/v0/b/imagination-edadd.firebasestorage.app/o/adminUploads%2Flogo.png_1754332401919?alt=media&token=0be9e3ce-2614-4c76-a775-eea55b92a80a"
              alt="Imagination Logo"
              style={{ cursor: 'pointer' }}
            />
          </Link>
        </div>

        <div className="navbar-right">
          <SearchIcon />
          <PermIdentityIcon />
          <ShoppingCartIcon />
        </div>
      </div>

      {/* Sliding Dropdown Menu */}
      {menuOpen && (
        <div className="mobile-menu">
          <Link to="/" onClick={closeMenu}>Home</Link>
          <Link to="/collections" onClick={closeMenu}>Our collections</Link>
          <Link to="/quiz" onClick={closeMenu}>Discover your Vibe</Link>
          <Link to="/contactUs" onClick={closeMenu}>Contact Us</Link>
          <Link to="/about" onClick={closeMenu}>About Us</Link>
        </div>
      )}
    </>
  );
}
