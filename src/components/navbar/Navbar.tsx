
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

import './navbar.css';


const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Shop', href: '#shop' },
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      {/* Brand Logo */}
      <a href="#home" className="navbar__logo" onClick={closeMenu}>
        NITRO
      </a>

      {/* Desktop Navigation */}
      <nav className="navbar__links" aria-label="Main navigation">
        {navItems.map((item) => (
          <a key={item.label} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>

      {/* Buy Button */}
      <a href="#shop" className="navbar__buy">
        BUY NOW
      </a>

      {/* Mobile Menu Button */}
      <button
        className="navbar__menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
      >
        {menuOpen ? <X size={25} /> : <Menu size={25} />}
      </button>

      {/* Mobile Navigation */}
      <nav
        id="mobile-navigation"
        className={`navbar__mobile ${
          menuOpen ? 'navbar__mobile--open' : ''
        }`}
        aria-label="Mobile navigation"
      >
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            onClick={closeMenu}
          >
            {item.label}
          </a>
        ))}

        <a href="#shop" className="navbar__mobile-buy" onClick={closeMenu}>
          BUY NOW
        </a>
      </nav>
    </header>
  );
}

export default Navbar;
