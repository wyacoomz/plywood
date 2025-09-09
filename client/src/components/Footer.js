import React from 'react';
import styled from 'styled-components';
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const FooterContainer = styled.footer`
  background: var(--primary-color);
  color: var(--white);
  padding: 3rem 5% 1rem;
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
`;

const FooterSection = styled.div`
  h3 {
    margin-bottom: 1rem;
    color: var(--secondary-color);
  }
`;

const ContactInfo = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 0.5rem;
  gap: 0.5rem;
`;

const FooterBottom = styled.div`
  border-top: 1px solid #555;
  margin-top: 2rem;
  padding-top: 1rem;
  text-align: center;
  color: #bdc3c7;
`;

const QuickLinks = styled.ul`
  list-style: none;

  li {
    margin-bottom: 0.5rem;
  }

  a {
    color: var(--white);
    &:hover {
      color: var(--secondary-color);
    }
  }
`;

const Footer = () => {
  return (
    <FooterContainer>
      <FooterContent>
        <FooterSection>
          <h3>Plywood Pro</h3>
          <p>Your trusted partner for premium quality plywood solutions. Building excellence since 2024.</p>
        </FooterSection>
        
        <FooterSection>
          <h3>Contact Us</h3>
          <ContactInfo>
            <FaPhone />
            <span>+91 98765 43210</span>
          </ContactInfo>
          <ContactInfo>
            <FaEnvelope />
            <span>info@plywoodpro.com</span>
          </ContactInfo>
          <ContactInfo>
            <FaMapMarkerAlt />
            <span>Mumbai, Maharashtra, India</span>
          </ContactInfo>
        </FooterSection>
        
        <FooterSection>
          <h3>Quick Links</h3>
          <QuickLinks>
            <li><a href="/products">Products</a></li>
            <li><a href="/contact">Contact</a></li>
            <li><a href="/">Home</a></li>
          </QuickLinks>
        </FooterSection>
      </FooterContent>
      
      <FooterBottom>
        <p>&copy; 2024 Plywood Pro. All rights reserved.</p>
      </FooterBottom>
    </FooterContainer>
  );
};

export default Footer;