import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Product, CatalogContextType } from '../types';
import data from '../data/data.json';

interface ExtendedCatalogContextType extends CatalogContextType {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  filteredProducts: Product[];
}

const CatalogContext = createContext<ExtendedCatalogContextType | undefined>(undefined);

export const CatalogProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    try {
      setProducts(data);
      const uniqueCategories = Array.from(new Set(data.map((p) => p.category)));
      setCategories(uniqueCategories);
      setLoading(false);
    } catch (err) {
      setError('Failed to load catalog data.');
      setLoading(false);
    }
  }, []);

  const filteredProducts = products.filter((product) =>
    product.itemname.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.itemprops.some(prop => prop.value.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <CatalogContext.Provider value={{ 
      products, 
      categories, 
      loading, 
      error, 
      searchTerm, 
      setSearchTerm,
      filteredProducts 
    }}>
      {children}
    </CatalogContext.Provider>
  );
};

export const useCatalog = () => {
  const context = useContext(CatalogContext);
  if (context === undefined) {
    throw new Error('useCatalog must be used within a CatalogProvider');
  }
  return context;
};
