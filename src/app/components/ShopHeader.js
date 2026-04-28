import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import styled from 'styled-components';
import { Sizes } from '../utils/sizes';
import { Colors } from '../utils/colors';

const HeaderContainer = styled.header`
  width: 100%;
  background: ${Colors.background};
  border-bottom: 3px solid ${Colors.yellow};
  padding: 14px 16px;
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.5);
  overflow-x: hidden;

  @media (max-width: ${Sizes.mediaQueryBreak2}) {
    padding: 8px 8px;
  }
`;

const HeaderContent = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  min-width: 0;

  @media (max-width: ${Sizes.mediaQueryBreak2}) {
    gap: 4px;
    min-width: 0;
  }

  & > div {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  & > .right {
    margin-left: auto;
    gap: 4px;
    flex-shrink: 0;
  }
`;

const Logo = styled.button`
  background: none;
  border: none;
  color: ${Colors.yellow};
  font-size: 18px;
  font-weight: 800;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  gap: 6px;
  letter-spacing: -0.5px;
  white-space: nowrap;
  padding: 0;
  margin: 0;
  flex-shrink: 1;
  min-width: 0;

  @media (max-width: ${Sizes.mediaQueryBreak2}) {
    font-size: 11px;
    gap: 2px;
    flex-shrink: 0;
  }

  &:hover {
    color: ${Colors.gold};
  }

  &:focus-visible {
    outline: 3px solid ${Colors.yellow};
    outline-offset: 4px;
    border-radius: 4px;
  }

  & span {
    color: ${Colors.gold};
  }
`;

const Nav = styled.nav`
  display: flex;
  gap: 30px;
  flex: 1;

  @media (max-width: ${Sizes.mediaQueryBreak2}) {
    display: none;
  }
`;

const NavLink = styled.button`
  background: none;
  border: none;
  color: ${Colors.textSecondary};
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s;
  padding: 10px 12px;
  border-bottom: 3px solid transparent;
  text-transform: uppercase;
  letter-spacing: 0.8px;

  &:hover {
    color: ${Colors.yellow};
    border-bottom-color: ${Colors.yellow};
  }

  &:focus-visible {
    outline: 3px solid ${Colors.yellow};
    outline-offset: 2px;
    border-radius: 4px;
  }

  &.active {
    color: ${Colors.yellow};
    border-bottom-color: ${Colors.yellow};
  }
`;

const Cart = styled.button`
  display: flex;
  align-items: center;
  gap: 12px;
  background: ${Colors.yellow};
  border: none;
  color: ${Colors.background};
  padding: 12px 20px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 13px;
  font-weight: 800;
  transition: all 0.2s;
  position: relative;
  text-transform: uppercase;
  letter-spacing: 0.6px;
  white-space: nowrap;
  flex-shrink: 1;

  @media (max-width: ${Sizes.mediaQueryBreak2}) {
    padding: 6px 8px;
    font-size: 10px;
    gap: 0;
    background: ${Colors.yellow};
    border-radius: 6px;
    width: 40px;
    height: 36px;
    flex-shrink: 0;
    min-width: 40px;
    display: flex;
    align-items: center;
    justify-content: center;

    & span:not(.cart-icon):not(.cart-badge) {
      display: none;
    }
  }

  &:hover {
    background: ${Colors.gold};
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(255, 215, 0, 0.3);
  }

  &:focus-visible {
    outline: 3px solid ${Colors.yellow};
    outline-offset: 2px;
  }

  & .cart-icon {
    font-size: 18px;

    @media (max-width: ${Sizes.mediaQueryBreak2}) {
      font-size: 20px;
    }
  }

  & .cart-badge {
    position: absolute;
    top: -8px;
    right: -8px;
    background: ${Colors.error};
    color: ${Colors.white};
    width: 22px;
    height: 22px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 900;
    font-size: 11px;
    border: 2px solid ${Colors.background};

    @media (max-width: ${Sizes.mediaQueryBreak2}) {
      width: 24px;
      height: 24px;
      top: -10px;
      right: -10px;
      font-size: 12px;
      border: 2px solid ${Colors.background};
    }
  }
`;

const MobileMenu = styled.div`
  display: none;
  position: fixed;
  top: 0;
  right: 0;
  width: min(280px, 85vw);
  height: 100vh;
  background: ${Colors.background};
  z-index: 999;
  flex-direction: column;
  padding: 32px 12px 16px;
  gap: 12px;
  overflow-y: auto;
  overflow-x: hidden;
  box-sizing: border-box;
  transform: translateX(${(props) => (props.open ? '0' : '100%')});
  transition: transform 240ms ease;
  box-shadow: -8px 0 30px rgba(0,0,0,0.6);

  @media (max-width: ${Sizes.mediaQueryBreak2}) {
    display: flex;
  }

  & button {
    width: 100%;
    padding: 8px 10px;
    text-align: center;
    background: transparent;
    border: 1px solid ${Colors.gold};
    color: ${Colors.textSecondary};
    border-radius: 6px;
    cursor: pointer;
    font-weight: 700;
    font-size: 12px;
    transition: background 120ms ease, transform 120ms ease;
    text-transform: uppercase;
    letter-spacing: 0.6px;
    margin-bottom: 8px;

    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;

    &:hover {
      background: rgba(255,193,13,0.06);
      border-color: ${Colors.yellow};
      color: ${Colors.yellow};
      transform: translateX(2px);
    }

    &:focus-visible {
      outline: 3px solid ${Colors.yellow};
      outline-offset: 2px;
    }
  }
`;

const DrawerClose = styled.button`
  background: transparent;
  border: 1px solid ${Colors.gold};
  color: ${Colors.textSecondary};
  font-size: 13px;
  width: 100%;
  padding: 10px 12px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.6px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 8px;

  &:hover {
    background: rgba(255,193,13,0.06);
    color: ${Colors.yellow};
    transform: translateX(2px);
  }

  &:focus-visible {
    outline: 3px solid ${Colors.yellow};
    outline-offset: 2px;
  }
`;

const Overlay = styled.div`
  display: none;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.5);
  z-index: 998;
  box-sizing: border-box;

  @media (max-width: ${Sizes.mediaQueryBreak2}) {
    display: ${(props) => (props.open ? 'block' : 'none')};
  }
`;

const MenuToggle = styled.button`
  display: none;
  background: ${Colors.yellow};
  border: none;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  cursor: pointer;
  padding: 8px;
  transition: transform 0.18s ease, box-shadow 0.18s ease;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 6px 14px rgba(0,0,0,0.35);

  @media (max-width: ${Sizes.mediaQueryBreak2}) {
    display: flex;
  }

  &:hover {
    transform: scale(1.05);
    box-shadow: 0 8px 18px rgba(0,0,0,0.45);
  }

  &:focus-visible {
    outline: 3px solid ${Colors.gold};
    outline-offset: 4px;
  }

  /* barras do ícone */
  .bars {
    position: relative;
    width: 20px;
    height: 14px;
    display: inline-block;
  }

  .bars span {
    position: absolute;
    left: 0;
    right: 0;
    height: 2px;
    background: ${Colors.background};
    display: block;
    transition: transform 260ms cubic-bezier(.2,.9,.2,1), opacity 160ms ease;
    border-radius: 2px;
  }

  .bars span.top { top: 0; }
  .bars span.middle { top: 6px; }
  .bars span.bottom { bottom: 0; }

  /* quando aberto transforma em X */
  &[aria-expanded="true"] .bars span.top {
    transform: translateY(6px) rotate(45deg);
  }

  &[aria-expanded="true"] .bars span.middle {
    opacity: 0;
  }

  &[aria-expanded="true"] .bars span.bottom {
    transform: translateY(-6px) rotate(-45deg);
  }
  
  /* mudar visual do botão quando aberto */
  &[aria-expanded="true"] {
    background: ${Colors.dark};
    box-shadow: 0 6px 18px rgba(0,0,0,0.6);
  }

  &[aria-expanded="true"] .bars span {
    background: ${Colors.yellow};
  }
`;

const ShopHeader = ({ currentPage = 'home' }) => {
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart?.items || []);
  const totalItems = cartItems.reduce((sum, item) => sum + (item.quantity || 0), 0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigateTo = (path) => {
    navigate(path);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <HeaderContainer>
        <HeaderContent>
          <Logo 
            onClick={() => navigateTo('/')}
            aria-label="Início - Violão Católico"
            title="Ir para página inicial"
          >
            🎵 Violão <span>Católico</span>
          </Logo>

          <Nav role="navigation" aria-label="Menu principal">
            <NavLink 
              className={currentPage === 'home' ? 'active' : ''} 
              onClick={() => navigateTo('/')}
              aria-current={currentPage === 'home' ? 'page' : undefined}
            >
              Início
            </NavLink>
            <NavLink 
              className={currentPage === 'shop' ? 'active' : ''} 
              onClick={() => navigateTo('/loja')}
              aria-current={currentPage === 'shop' ? 'page' : undefined}
            >
              Loja
            </NavLink>
            <NavLink 
              className={currentPage === 'downloads' ? 'active' : ''} 
              onClick={() => navigateTo('/meus-downloads')}
              aria-current={currentPage === 'downloads' ? 'page' : undefined}
              title="Acessar meus downloads"
            >
              📥 Meus Downloads
            </NavLink>
          </Nav>

          <div className="right">
            <Cart 
              onClick={() => navigateTo('/checkout')}
              aria-label={`Carrinho ${totalItems > 0 ? 'com ' + totalItems + ' item(ns)' : 'vazio'}`}
              title={`Ir para carrinho - ${totalItems} produto(s)`}
            >
              <span className="cart-icon" aria-hidden="true">🛒</span>
              <span>Carrinho</span>
              {totalItems > 0 && <span className="cart-badge" aria-label={totalItems + ' itens'}>{totalItems}</span>}
            </Cart>

            <MenuToggle 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
            >
              <span className="bars" aria-hidden="true">
                <span className="top" />
                <span className="middle" />
                <span className="bottom" />
              </span>
            </MenuToggle>
          </div>
        </HeaderContent>
      </HeaderContainer>

      <Overlay 
        open={mobileMenuOpen}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden="true"
      />

      <MobileMenu 
        open={mobileMenuOpen}
        id="mobile-menu"
        role="navigation"
        aria-label="Menu mobile"
      >
        <DrawerClose onClick={() => setMobileMenuOpen(false)} aria-label="Fechar menu">✕</DrawerClose>
        <div style={{height: 8}} />
        <button onClick={() => navigateTo('/')} aria-label="Ir para página inicial">Início</button>
        <button onClick={() => navigateTo('/loja')} aria-label="Ir para loja">Loja</button>
        <button onClick={() => navigateTo('/meus-downloads')} aria-label="Ir para meus downloads">📥 Meus Downloads</button>
        <button onClick={() => navigateTo('/checkout')} aria-label={`Ir para carrinho - ${totalItems} produtos`}>Carrinho ({totalItems})</button>
      </MobileMenu>
    </>
  );
};

export default ShopHeader;
