import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Product } from '../types';
import { ArrowRight } from 'lucide-react';
import './productCard.css';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const id = encodeURIComponent(product.itemname);

  return (
    <motion.div 
      className="product-card glass"
      whileHover={{ y: -10 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <Link to={`/product/${id}`}>
        <div className="product-image-container">
          <img src={product.image} alt={product.itemname} className="product-image" loading="lazy" />
          <div className="category-badge">{product.category}</div>
        </div>
        <div className="product-info">
          <h3 className="product-name">{product.itemname}</h3>
          <div className="product-preview-props">
            {product.itemprops.slice(0, 2).map((prop, index) => (
              <span key={index} className="preview-prop">
                {prop.label}: {prop.value}
              </span>
            ))}
          </div>
          <div className="view-detail">
            <span>View Details</span>
            <ArrowRight size={16} />
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
