import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import axios from 'axios';

const HeroSection = styled.section`
  height: 70vh;
  background: linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)),
    url('https://images.unsplash.com/photo-1609767500458-d2a133f61cab?ixlib=rb-4.0.3') center/cover;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: var(--white);
`;

const HeroContent = styled(motion.div)`
  max-width: 600px;
  padding: 2rem;
`;

const HeroTitle = styled.h1`
  font-size: 3rem;
  margin-bottom: 1rem;
  color: var(--white);

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const HeroSubtitle = styled.p`
  font-size: 1.2rem;
  margin-bottom: 2rem;
  opacity: 0.9;
`;

const CTAButton = styled(Link)`
  background: var(--secondary-color);
  color: var(--white);
  padding: 1rem 2rem;
  border-radius: 5px;
  font-weight: 600;
  transition: background 0.3s ease;

  &:hover {
    background: var(--primary-color);
  }
`;

const FeaturesSection = styled.section`
  padding: 5rem 0;
`;

const SectionTitle = styled.h2`
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 3rem;
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
`;

const FeatureCard = styled(motion.div)`
  background: var(--white);
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  text-align: center;
`;

const FeatureIcon = styled.div`
  font-size: 3rem;
  color: var(--secondary-color);
  margin-bottom: 1rem;
`;

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
`;

const ProductCard = styled(motion.div)`
  background: var(--white);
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
  height: 200px;
  object-fit: cover;
  display: block;
`;

const ProductContent = styled.div`
  padding: 1.5rem;
`;

const ProductName = styled.h3`
  margin-bottom: 0.5rem;
`;

const ProductPrice = styled.p`
  color: var(--secondary-color);
  font-weight: 600;
  font-size: 1.2rem;
`;

const Home = () => {
  const [products, setProducts] = useState([]);
  const [banners, setBanners] = useState([]);

  useEffect(() => {
    fetchProducts();
    fetchBanners();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get('/api/plywood');
      setProducts(response.data.slice(0, 3));
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const fetchBanners = async () => {
    try {
      const response = await axios.get('/api/admin/hero-banners');
      setBanners(response.data);
    } catch (error) {
      console.error('Error fetching banners:', error);
    }
  };

  const features = [
    {
      icon: '🔨',
      title: 'Premium Quality',
      description: 'Highest grade plywood for all your construction needs'
    },
    {
      icon: '🌿',
      title: 'Eco-Friendly',
      description: 'Sustainable and environmentally responsible products'
    },
    {
      icon: '🛡️',
      title: 'Termite Resistant',
      description: 'Long-lasting protection against termites and borers'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Plywood Pro - Premium Quality Plywood Solutions</title>
        <meta name="description" content="Discover premium quality plywood for construction and furniture. Wide range of commercial, marine, and fire-retardant plywood." />
        <meta name="keywords" content="plywood, construction, furniture, marine plywood, commercial plywood" />
      </Helmet>

      {banners.length > 0 ? (
        banners.map((banner, index) => (
          <HeroSection key={index} style={{ backgroundImage: `url(${banner.image.url})` }}>
            <HeroContent
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <HeroTitle>{banner.title}</HeroTitle>
              <HeroSubtitle>{banner.subtitle}</HeroSubtitle>
              <CTAButton to={banner.buttonLink}>{banner.buttonText}</CTAButton>
            </HeroContent>
          </HeroSection>
        ))
      ) : (
        <HeroSection>
          <HeroContent
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <HeroTitle>Premium Quality Plywood</HeroTitle>
            <HeroSubtitle>Building the future with excellence</HeroSubtitle>
            <CTAButton to="/products">Explore Products</CTAButton>
          </HeroContent>
        </HeroSection>
      )}

      <FeaturesSection>
        <div className="container">
          <SectionTitle>Why Choose Our Plywood</SectionTitle>
          <FeaturesGrid>
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <FeatureIcon>{feature.icon}</FeatureIcon>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </FeatureCard>
            ))}
          </FeaturesGrid>
        </div>
      </FeaturesSection>

      <FeaturesSection>
        <div className="container">
          <SectionTitle>Featured Products</SectionTitle>
          <ProductGrid>
            {products.map((product, index) => (
              <ProductCard
                key={product._id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Link to={`/products/${product._id}`}>
                  <ProductImage
                    src={product.heroImage?.url || '/placeholder.jpg'}
                    alt={product.name}
                  />
                  <ProductContent>
                    <ProductName>{product.name}</ProductName>
                    <ProductPrice>₹{product.price}/sq.ft</ProductPrice>
                  </ProductContent>
                </Link>
              </ProductCard>
            ))}
          </ProductGrid>
        </div>
      </FeaturesSection>
    </>
  );
};

export default Home;