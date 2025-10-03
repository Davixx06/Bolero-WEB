import React from 'react';
import { NavLink } from 'react-router-dom';
import styled from 'styled-components';

const HeaderContainer = styled.header`
  background-color: #2d1e13;
  color: white;
  position: sticky;
  top: 0;
  z-index: 50;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1);
`;

const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1280px;
  margin: 0 auto;
  padding: 1rem 1.5rem;
`;

const LogoContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  h1 {
    font-size: 1.5rem;
    font-weight: 700;
    font-family: 'Roboto Slab', serif;
  }
`;

const NavLinks = styled.ul`
  display: flex;
  gap: 2rem;
  list-style: none;
  margin: 0;
  padding: 0;
`;

const StyledNavLink = styled(NavLink)`
  font-size: 1.125rem;
  padding-bottom: 0.25rem;
  font-family: 'Roboto Slab', serif;
  text-decoration: none;
  color: white;
  transition: all 0.3s ease-in-out;

  &:hover {
    color: #f59e0b; /* color ámbar */
  }

  &.active {
    color: #f59e0b; /* color ámbar */
    border-bottom: 2px solid #f59e0b;
  }
`;

const Navbar = () => {
  return (
    <HeaderContainer>
      <Nav>
        <LogoContainer>
          <svg style={{width: '2.5rem', height: '2.5rem', color: '#f59e0b'}} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8h16M4 16h16M4 12h16M4 4h16M4 20h16"></path><path d="M6.5 4.5l1.5 15M16.5 4.5l-1.5 15"></path></svg>
          <h1>Bolero WEB</h1>
        </LogoContainer>
        <NavLinks>
          <li><StyledNavLink to="/">Inicio</StyledNavLink></li>
          <li><StyledNavLink to="/servicios">Servicios</StyledNavLink></li>
          <li><StyledNavLink to="/galeria">Galería</StyledNavLink></li>
          <li><StyledNavLink to="/contacto">Contacto</StyledNavLink></li>
        </NavLinks>
      </Nav>
    </HeaderContainer>
  );
};

export default Navbar;

