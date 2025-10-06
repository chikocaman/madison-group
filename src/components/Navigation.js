import React from 'react';
import { Moon, Sun, Menu, X, Facebook, Instagram, Twitter, Linkedin, Youtube } from 'lucide-react';

export default function Navigation({ 
  theme, 
  toggleTheme, 
  currentPage, 
  navigateTo, 
  mobileMenuOpen, 
  setMobileMenuOpen,
  showTopBar,
  setShowTopBar
}) {
  return (
    <>
      {/* Top Bar */}
      {showTopBar && (
        <div className="top-bar">
          <div className="top-bar-content">
            <div className="connect-text">CONNECT WITH MADISON</div>
            <div className="social-icons">
              <a href="#" aria-label="Instagram"><Instagram size={16} /></a>
              <a href="#" aria-label="Facebook"><Facebook size={16} /></a>
              <a href="#" aria-label="Twitter"><Twitter size={16} /></a>
              <a href="#" aria-label="LinkedIn"><Linkedin size={16} /></a>
              <a href="#" aria-label="YouTube"><Youtube size={16} /></a>
            </div>
            <button className="close-btn" onClick={() => setShowTopBar(false)}>✕</button>
          </div>
        </div>
      )}

      {/* Main Navigation */}
      <nav className="nav">
        <div className="nav-container">
          <button className="menu-icon" onClick={() => setMobileMenuOpen(true)}>
            <Menu size={22} />
          </button>
          <div className="logo" onClick={() => navigateTo('home')}>
            <span className="logo-text">MADISON</span>
          </div>
          <div className="nav-links">
            <a onClick={() => navigateTo('home')} className={currentPage === 'home' ? 'active' : ''}>Home</a>
            <a onClick={() => navigateTo('about')} className={currentPage === 'about' ? 'active' : ''}>About</a>
            <a onClick={() => navigateTo('subsidiaries')} className={currentPage === 'subsidiaries' ? 'active' : ''}>Subsidiaries</a>
            <a onClick={() => navigateTo('services')} className={currentPage === 'services' ? 'active' : ''}>Services</a>
            <a onClick={() => navigateTo('contact')} className={currentPage === 'contact' ? 'active' : ''}>Contact</a>
          </div>
          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === 'dark' ? <Moon size={16} /> : <Sun size={16} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'active' : ''}`}>
        <button className="mobile-menu-close" onClick={() => setMobileMenuOpen(false)}>
          <X size={28} />
        </button>
        <div className="mobile-nav-links">
          <a onClick={() => navigateTo('home')}>Home</a>
          <a onClick={() => navigateTo('about')}>About</a>
          <a onClick={() => navigateTo('subsidiaries')}>Subsidiaries</a>
          <a onClick={() => navigateTo('services')}>Services</a>
          <a onClick={() => navigateTo('contact')}>Contact</a>
        </div>
      </div>
    </>
  );
}
