import React from 'react';
import { useCatalog } from '../context/CatalogContext';
import CategorySection from '../components/CategorySection';
import { motion, AnimatePresence } from 'framer-motion';
import './home.css';

const Home: React.FC = () => {
  const { filteredProducts, categories, loading, error, searchTerm } = useCatalog();

  if (loading) {
    return (
      <div className="status-container">
        <div className="loader"></div>
        <p>Loading catalog...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="status-container">
        <p className="error-text">{error}</p>
      </div>
    );
  }

  // Filter categories that have at least one product matching the search
  const activeCategories = categories.filter(category => 
    filteredProducts.some(p => p.category === category)
  );

  return (
    <div className="container home-page">
      <header className="hero">
        <motion.h1 
          className="hero-title"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          {searchTerm ? 'Search Results' : (
            <>
              Discover Premium <br />
              <span className="gradient-text">Lifestyle Essentials</span>
            </>
          )}
        </motion.h1>
        <motion.p 
          className="hero-subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          {searchTerm 
            ? `Showing results for "${searchTerm}"` 
            : 'Explore our curated collection across cars, tech, and performance.'
          }
        </motion.p>
      </header>

      <div className="catalog-content">
        <AnimatePresence mode="wait">
          {activeCategories.length > 0 ? (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {activeCategories.map((category) => (
                <CategorySection 
                  key={category} 
                  category={category} 
                  products={filteredProducts.filter(p => p.category === category)} 
                />
              ))}
            </motion.div>
          ) : (
            <motion.div 
              key="no-results"
              className="no-results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h3>No products found matching your search.</h3>
              <p>Try searching for a different item or category.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Home;
