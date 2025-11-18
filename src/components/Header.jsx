import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import styled from 'styled-components'

const HeaderContainer = styled.header`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 20px 0;
  position: sticky;
  top: 0;
  z-index: 1000;
`

const Nav = styled.nav`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`

const Logo = styled(Link)`
  font-size: 1.8rem;
  font-weight: 700;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-decoration: none;

  &:hover {
    opacity: 0.8;
  }
`

const NavLinks = styled.div`
  display: flex;
  gap: 20px;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    justify-content: center;
    width: 100%;
  }
`

const NavLink = styled(Link)`
  color: #333;
  text-decoration: none;
  font-weight: 500;
  padding: 8px 16px;
  border-radius: 20px;
  transition: all 0.3s ease;
  position: relative;

  &:hover {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
  }

  ${props => props.active && `
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
  `}
`

function Header() {
  const location = useLocation()

  return (
    <HeaderContainer>
      <Nav>
        <Logo to="/">🍷 CheersMaster</Logo>
        <NavLinks>
          <NavLink to="/" active={location.pathname === '/' ? 1 : 0}>
            홈
          </NavLink>
          <NavLink to="/recommend" active={location.pathname === '/recommend' ? 1 : 0}>
            추천받기
          </NavLink>
          <NavLink to="/popular" active={location.pathname === '/popular' ? 1 : 0}>
            인기 건배사
          </NavLink>
          <NavLink to="/write" active={location.pathname === '/write' ? 1 : 0}>
            건배사 작성하기
          </NavLink>
          <NavLink to="/help" active={location.pathname === '/help' ? 1 : 0}>
            도움말
          </NavLink>
        </NavLinks>
      </Nav>
    </HeaderContainer>
  )
}

export default Header

