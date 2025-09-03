import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import axios from 'axios';

const ProductsContainer = styled.div`
  padding: 2rem 5%;
  max-width: 1200px;
  margin: 0 auto;
`;

const SearchSection = styled.div`
  margin-bottom: 2rem;
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
`;

const SearchInput = styled.input`
  flex: 1;
  min-width: 200px;
  padding: 0.8rem;
  border: 1px solid #ddd;
  border-radius: 5px;
  font-size: 1rem;
`;

const FilterSelect = styled.select`
  padding: 0.8rem;
  border: 1px solid #ddd;
  border-radius: 5px;
  font-size: 1rem;
`;

const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
`;

const ProductCard = styled(motion.div)`
  background: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }
`;

const ProductImage = styled.img`
  width: 100%;
  height: 250px;
  object-fit: cover;
`;

const ProductContent = styled.div`
  padding: 1.5rem;
`;

const ProductName = styled.h3`
  margin-bottom: 0.5rem;
  color: #333;
`;

const ProductDescription = styled.p`
  color: #666;
  margin-bottom: 1rem;
  line-height: 1.5;
`;

const ProductPrice = styled.p`
  color: #d32f2f;
  font-weight: 600;
  font-size: 1.2rem;
  margin-bottom: 1rem;
`;

const ProductFeatures = styled.div`
  margin-bottom: 1rem;
`;

const FeatureTag = styled.span`
  background: #f5f5f5;
  color: #666;
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  font-size: 0.8rem;
  margin-right: 0.5rem;
  display: inline-block;
  margin-bottom: 0.3rem;
`;

const ViewProductButton = styled(Link)`
  background: #d32f2f;
  color: white;
  padding: 0.8rem 1.5rem;
  border-radius: 5px;
  display: inline-block;
  font-weight: 600;
  transition: background 0.3s ease;

  &:hover {
    background: #b71c1c;
  }
`;

const Products = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [categories] = useState(['all', 'Commercial', 'Marine', 'BWP', 'BWR', 'Flexi', 'Fire Retardant']);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get('/api/plywood');
      setProducts(response.data);
      setFilteredProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  useEffect(() => {
    let filtered = products;

    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (categoryFilter !== 'all') {
      filtered = filtered.filter(product => product.category === categoryFilter);
    }

    setFilteredProducts(filtered);
  }, [searchTerm, categoryFilter, products]);

  return (
    <>
      <Helmet>
        <title>Products - Plywood Pro</title>
        <meta name="description" content="Browse our complete range of premium quality plywood products including commercial, marine, and fire-retardant options." />
      </Helmet>

      <ProductsContainer>
        <h1>Our Products</h1>
        
        <SearchSection>
          <SearchInput
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <FilterSelect
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category === 'all' ? 'All Categories' : category}
              </option>
            ))}
          </FilterSelect>
        </SearchSection>

        <ProductsGrid>
          {filteredProducts.map((product, index) => (
            <ProductCard
              key={product._id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <ProductImage 
                src={product.heroImage?.url || '/placeholder.jpg'} 
                alt={product.name} 
              />
              <ProductContent>
                <ProductName>{product.name}</ProductName>
                <ProductDescription>
                  {product.description.substring(0, 100)}...
                </ProductDescription>
                <ProductPrice>₹{product.price}/sq.ft</ProductPrice>
                <ProductFeatures>
                  {product.features.slice(0, 3).map((feature, idx) => (
                    <FeatureTag key={idx}>{feature}</FeatureTag>
                  ))}
                </ProductFeatures>
                <ViewProductButton to={`/products/${product._id}`}>
                  View Details
                </ViewProductButton>
              </ProductContent>
            </ProductCard>
          ))}
        </ProductsGrid>
      </ProductsContainer>
    </>
  );
};

export default Products;