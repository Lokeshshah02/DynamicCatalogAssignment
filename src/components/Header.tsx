import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Search, X } from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import { motion, AnimatePresence } from 'framer-motion';
import './header.css';

const Header: React.FC = () => {
  const { searchTerm, setSearchTerm } = useCatalog();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearchToggle = () => {
    setIsSearchOpen(!isSearchOpen);
    if (isSearchOpen) {
      setSearchTerm('');
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    if (window.location.pathname !== '/') {
      navigate('/');
    }
  };

  return (
    <header className="header glass">
      <div className="container header-content">
        <Link to="/" className="logo">
          <span className="gradient-text">Dynamic</span>Catalog
        </Link>

        <nav className="nav">
          <AnimatePresence>
            {!isSearchOpen && (
              <motion.div
                className="nav-links"
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.2 }}
                style={{ overflow: 'hidden' }}
              >
                <Link to="/" className="nav-link">Home</Link>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.div
            layout
            className={`search-container ${isSearchOpen ? 'open' : ''}`}
            transition={{ duration: 0.2 }}
          >
            <AnimatePresence>
              {isSearchOpen && (
                <input
                  autoFocus
                  type="text"
                  placeholder="Search Products..."
                  value={searchTerm}
                  onChange={handleInputChange}
                  className="search-input open"
                />
              )}
            </AnimatePresence>
            <button
              className="icon-btn"
              onClick={handleSearchToggle}
              aria-label={isSearchOpen ? "Close Search" : "Open Search"}
            >
              {isSearchOpen ? <X size={18} /> : <Search size={20} />}
            </button>
          </motion.div>

          <button className="icon-btn" aria-label="Cart">
            <ShoppingBag size={20} />
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
