import React, { useState } from 'react';
import { Routes, Route, Navigate, Link } from 'react-router-dom';
import styled from 'styled-components';
import AdminLogin from './AdminLogin';
import AdminDashboard from './AdminDashboard';
import AddProduct from './AddProduct';
import ManageProducts from './ManageProducts';
import ManageBanners from './ManageBanners';

const AdminContainer = styled.div`
  min-height: 100vh;
  background: #f5f5f5;
`;

const AdminNav = styled.nav`
  background: white;
  padding: 1rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const AdminNavLinks = styled.div`
  display: flex;
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const AdminNavLink = styled(Link)`
  color: #333;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 5px;
  transition: background 0.3s ease;

  &:hover {
    background: #f0f0f0;
  }
`;

const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(
    localStorage.getItem('adminToken') === process.env.REACT_APP_ADMIN_TOKEN
  );

  if (!isAuthenticated) {
    return <AdminLogin onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <AdminContainer>
      <AdminNav>
        <AdminNavLinks>
          <AdminNavLink to="/admin/dashboard">Dashboard</AdminNavLink>
          <AdminNavLink to="/admin/add-product">Add Product</AdminNavLink>
          <AdminNavLink to="/admin/manage-products">Manage Products</AdminNavLink>
          <AdminNavLink to="/admin/manage-banners">Manage Banners</AdminNavLink>
          <AdminNavLink 
            to="/" 
            onClick={() => {
              localStorage.removeItem('adminToken');
              setIsAuthenticated(false);
            }}
          >
            Logout
          </AdminNavLink>
        </AdminNavLinks>
      </AdminNav>

      <Routes>
        <Route path="/dashboard" element={<AdminDashboard />} />
        <Route path="/add-product" element={<AddProduct />} />
        <Route path="/manage-products" element={<ManageProducts />} />
        <Route path="/manage-banners" element={<ManageBanners />} />
        <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
      </Routes>
    </AdminContainer>
  );
};

export default Admin;