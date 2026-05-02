import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCatalog } from '../context/CatalogContext';
import { motion } from 'framer-motion';
import { ChevronLeft, Info, CheckCircle2 } from 'lucide-react';
import './productDetail.css';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { products, loading } = useCatalog();

  if (loading) return null;

  const product = products.find((p) => p.itemname === decodeURIComponent(id || ''));

  if (!product) {
    return (
      <div className="container status-container">
        <h2>Product not found</h2>
        <Link to="/" className="back-link">Return Home</Link>
      </div>
    );
  }

  return (
    <div className="container product-detail-page">
      <Link to="/" className="back-btn">
        <ChevronLeft size={20} />
        <span>Back to Catalog</span>
      </Link>

      <div className="detail-grid">
        <motion.div 
          className="detail-image-section"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="main-image-container glass">
            <img src={product.image} alt={product.itemname} className="main-image" />
          </div>
        </motion.div>

        <motion.div 
          className="detail-info-section"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="detail-header">
            <span className="detail-category">{product.category}</span>
            <h1 className="detail-title">{product.itemname}</h1>
          </div>

          <div className="detail-props-section">
            <h3 className="section-title">
              <Info size={18} />
              <span>Technical Specifications</span>
            </h3>
            
            <div className="props-grid">
              {product.itemprops.map((prop, index) => (
                <motion.div 
                  key={index} 
                  className="prop-item glass"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                >
                  <span className="prop-label">{prop.label}</span>
                  <span className="prop-value">{prop.value}</span>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="detail-footer">
            <button className="cta-btn primary-btn">
              Inquire Now
            </button>
            <button className="cta-btn secondary-btn">
              Add to Wishlist
            </button>
          </div>

          <div className="guarantees">
            <div className="guarantee-item">
              <CheckCircle2 size={16} className="icon-success" />
              <span>Premium Quality Guaranteed</span>
            </div>
            <div className="guarantee-item">
              <CheckCircle2 size={16} className="icon-success" />
              <span>Worldwide Shipping Available</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProductDetail;
