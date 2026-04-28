import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import Section1 from './app/sections/Section1';
import Section3 from './app/sections/Section3';
import Section4 from './app/sections/Section4';
import Section5 from './app/sections/Section5';
import Section6 from './app/sections/Section6';
import Section7 from './app/sections/Section7';
import Section8 from './app/sections/Section8';
import Section10 from './app/sections/Section10';
import Checkout from './app/sections/Checkout';
import ShopPage from './app/sections/ShopPage';
import ProductDetails from './app/sections/ProductDetails';
import MyDownloadsPage from './app/sections/MyDownloadsPage';
import ShopHeader from './app/components/ShopHeader';
import Footer from './app/sections/Footer';
import GlobalStyle from './GlobalStyle';
import { loadCartFromStorage } from './app/redux/middleware/cartMiddleware';

// Componente para página principal
const HomePage = ({ modalShow, setModalShow }) => (
  <main>
    <GlobalStyle modalShow={modalShow} />
    <ShopHeader currentPage="home" />
    <Section1 />
    <Section5 />
    <Section3 modalShow={modalShow} setModalShow={setModalShow} />
    <Section10 />
    <Section4 />
    <Section6 />
    <Section7 />
    <Section8 />
  </main>
);

// Componente wrapper para inicializar cart
const AppContent = ({ modalShow, setModalShow }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    loadCartFromStorage();
  }, [dispatch]);

  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage modalShow={modalShow} setModalShow={setModalShow} />} />
        <Route path="/loja" element={
          <main>
            <GlobalStyle modalShow={modalShow} />
            <ShopHeader currentPage="shop" />
            <ShopPage />
          </main>
        } />
        <Route path="/produto/:productId" element={
          <main>
            <GlobalStyle modalShow={modalShow} />
            <ShopHeader currentPage="shop" />
            <ProductDetails />
          </main>
        } />
        <Route path="/checkout" element={
          <main>
            <GlobalStyle modalShow={modalShow} />
            <ShopHeader currentPage="checkout" />
            <Checkout />
          </main>
        } />
        <Route path="/meus-downloads" element={
          <main>
            <GlobalStyle modalShow={modalShow} />
            <ShopHeader currentPage="downloads" />
            <MyDownloadsPage />
          </main>
        } />
      </Routes>
      <Footer />
    </>
  );
};

function App() {
  const [modalShow, setModalShow] = useState(false);

  return (
    <Router>
      <AppContent modalShow={modalShow} setModalShow={setModalShow} />
    </Router>
  );
}

export default App;
