import React from 'react';
import ProductCard from './ProductCard';
import { motion } from 'framer-motion';
import './categorySection.css';
import type { Product } from '../types';

interface CategorySectionProps {
  category: string;
  products: Product[];
}

const CategorySection: React.FC<CategorySectionProps> = ({ category, products }) => {
  return (
    <section className="category-section">
      <div className="section-header">
        <h2 className="category-title">{category}</h2>
        <div className="section-line"></div>
      </div>
      <motion.div 
        className="product-grid"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        {products.map((product, index) => (
          <ProductCard key={index} product={product} />
        ))}
      </motion.div>
    </section>
  );
};

export default CategorySection;
