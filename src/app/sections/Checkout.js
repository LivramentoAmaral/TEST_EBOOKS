import React, { useState, useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { Sizes } from '../utils/sizes';
import { Colors } from '../utils/colors';
import Cart from '../components/Cart';
import PaymentOptions from '../components/PaymentOptions';
import { removeFromCart, updateQuantity as updateCartQuantity, addToCart, clearCart } from '../redux/slices/cartSlice';
import { grantEbookAccess } from '../redux/slices/ebookAccessSlice';
import { authorizeMultipleDownloads } from '../redux/slices/ebookDownloadSlice';
import { paymentService } from '../services/paymentService';

// Mapa de imagens dos produtos
const PRODUCTS_IMAGES = {
  'colecao-completa-13-1': '/capaEbooksLoja/colecaocompleta.png',
  'cifras-fingerstyle': '/capaEbooksLoja/fingerstyle.png',
  'cifras-advento': '/capaEbooksLoja/musicasAdvento.png',
  'cifras-natal': '/capaEbooksLoja/musicasnatal.png',
  'cifras-quaresma': '/capaEbooksLoja/musicasquaresma.png',
  'cifras-pascoal': '/capaEbooksLoja/musicaspascoa.png',
  'cifras-tempo-comum': '/capaEbooksLoja/tempocomum.png',
  'cifras-partes-fixas': '/capaEbooksLoja/musicaspartesfixas.png',
  'cifras-adoracao': '/capaEbooksLoja/adoracao.png',
  'cifras-marianas': '/capaEbooksLoja/marianas.png',
  'cifras-grupos-oracao': '/capaEbooksLoja/gruposdeoracao.png',
  'cifras-infantis': '/capaEbooksLoja/musicasinfantis.png',
  'cifras-mais-conhecidas': '/capaEbooksLoja/maisconhecidas.png',
  'cifras-que-nos-marcaram': '/capaEbooksLoja/musicasmarcantes.png',
  'cifras-musicas-extras': '/capaEbooksLoja/musicasextras.png',
};

const CheckoutContainerStyle = styled.section`
  width: 100%;
  min-height: 100vh;
  background-image: url('imageSection1.webp');
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
  padding: 50px 20px;
  position: relative;

  @media (max-width: ${Sizes.mediaQueryBreak1}) {
    padding: 30px 16px;
  }

  @media (max-width: 480px) {
    padding: 20px 12px;
  }

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, rgba(20, 20, 20, 0.9) 0%, rgba(20, 20, 20, 0.7) 50%);
    z-index: 0;
  }

  & > * {
    position: relative;
    z-index: 1;
  }
`;

const CheckoutContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;

  @media (max-width: ${Sizes.mediaQueryBreak1}) {
    max-width: 100%;
    padding: 0;
  }
`;

const CheckoutHeader = styled.header`
  margin-bottom: 40px;
  text-align: center;

  @media (max-width: ${Sizes.mediaQueryBreak1}) {
    margin-bottom: 25px;
  }

  @media (max-width: 480px) {
    margin-bottom: 20px;
  }

  & h1 {
    color: ${Colors.yellow};
    font-size: 48px;
    margin-bottom: 10px;
    font-weight: 700;

    @media (max-width: ${Sizes.mediaQueryBreak1}) {
      font-size: 32px;
      margin-bottom: 8px;
    }

    @media (max-width: 480px) {
      font-size: 24px;
      margin-bottom: 6px;
    }
  }

  & p {
    color: ${Colors.gold};
    font-size: 16px;

    @media (max-width: ${Sizes.mediaQueryBreak1}) {
      font-size: 14px;
    }

    @media (max-width: 480px) {
      font-size: 12px;
    }
  }
`;

const CheckoutGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
  margin-bottom: 30px;
  align-items: start;

  @media (max-width: ${Sizes.mediaQueryBreak1}) {
    grid-template-columns: 1fr;
    gap: 20px;
    margin-bottom: 20px;
  }

  @media (max-width: 480px) {
    gap: 16px;
  }
`;

const CheckoutSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const BackButton = styled.button`
  background: transparent;
  border: 2px solid ${Colors.yellow};
  color: ${Colors.yellow};
  padding: 10px 20px;
  border-radius: 6px;
  cursor: pointer;
  font-weight: bold;
  font-size: 14px;
  transition: all 0.3s ease;
  margin-top: 20px;
  align-self: flex-start;

  @media (max-width: ${Sizes.mediaQueryBreak1}) {
    width: 100%;
    align-self: center;
  }

  @media (max-width: 480px) {
    padding: 8px 16px;
    font-size: 12px;
    margin-top: 12px;
  }

  &:hover {
    background: ${Colors.yellow};
    color: ${Colors.dark};
  }
`;

/* CancelPaymentButton removed — use Back button to cancel payment flow */

const StatusMessage = styled.div`
  padding: 16px;
  border-radius: 8px;
  margin-bottom: 20px;
  font-size: 14px;
  text-align: center;

  @media (max-width: ${Sizes.mediaQueryBreak1}) {
    padding: 12px;
    margin-bottom: 16px;
  }

  @media (max-width: 480px) {
    padding: 10px;
    font-size: 12px;
    margin-bottom: 12px;
  }

  background: ${(props) => {
    switch (props.type) {
      case 'success':
        return 'rgba(34, 197, 94, 0.1)';
      case 'error':
        return 'rgba(239, 68, 68, 0.1)';
      case 'info':
      default:
        return 'rgba(59, 130, 246, 0.1)';
    }
  }};
  border: 1px solid ${(props) => {
    switch (props.type) {
      case 'success':
        return '#22c55e';
      case 'error':
        return '#ef4444';
      case 'info':
      default:
        return '#3b82f6';
    }
  }};
  color: ${(props) => {
    switch (props.type) {
      case 'success':
        return '#22c55e';
      case 'error':
        return '#ef4444';
      case 'info':
      default:
        return '#3b82f6';
    }
  }};
`;

const GoToPaymentButton = styled.button`
  display: none;
  width: 100%;
  background: linear-gradient(135deg, ${Colors.yellow} 0%, #ffc107 100%);
  color: ${Colors.dark};
  border: none;
  padding: 14px 16px;
  border-radius: 8px;
  font-weight: 900;
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 0.6px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 6px 16px rgba(255, 193, 0, 0.35);
  margin-top: 16px;

  @media (max-width: 480px) {
    display: block;
  }

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(255, 193, 0, 0.5);
  }

  &:active {
    transform: translateY(0);
  }
`;

const CartItemsGrid = styled.div`
  width: 100%;
  margin-top: 20px;

  & .grid-title {
    color: ${Colors.yellow};
    font-size: 14px;
    font-weight: 700;
    margin-bottom: 12px;
    text-transform: uppercase;
    letter-spacing: 0.3px;

    @media (max-width: 480px) {
      font-size: 12px;
      margin-bottom: 10px;
    }
  }

  & .items-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 14px;

    @media (max-width: ${Sizes.mediaQueryBreak1}) {
      grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
      gap: 12px;
    }

    @media (max-width: 480px) {
      grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
      gap: 10px;
    }
  }

  & .item-card {
    background: linear-gradient(135deg, rgba(255, 193, 13, 0.08) 0%, rgba(255, 193, 13, 0.04) 100%);
    border: 1px solid rgba(255, 193, 0, 0.25);
    border-radius: 10px;
    overflow: hidden;
    transition: all 0.3s ease;
    cursor: pointer;
    display: flex;
    flex-direction: column;

    &:hover {
      border-color: rgba(255, 193, 0, 0.5);
      background: linear-gradient(135deg, rgba(255, 193, 13, 0.12) 0%, rgba(255, 193, 13, 0.08) 100%);
      transform: translateY(-4px);
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.4);
    }

    & .item-image {
      width: 100%;
      height: 180px;
      background: linear-gradient(135deg, rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.1));
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      border-bottom: 1px solid rgba(255, 193, 0, 0.15);

      @media (max-width: ${Sizes.mediaQueryBreak1}) {
        height: 140px;
      }

      @media (max-width: 480px) {
        height: 120px;
      }

      & img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }

    & .item-info {
      padding: 12px;
      display: flex;
      flex-direction: column;
      flex: 1;

      @media (max-width: 480px) {
        padding: 8px;
      }
    }

    & .item-name {
      color: ${Colors.white};
      font-size: 12px;
      font-weight: 600;
      margin-bottom: 8px;
      line-height: 1.3;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;

      @media (max-width: 480px) {
        font-size: 10px;
        margin-bottom: 4px;
      }
    }

    & .item-price {
      color: ${Colors.yellow};
      font-size: 14px;
      font-weight: 800;
      margin-top: auto;
    }
  }
`;

const PromotionalBox = styled.div`
  background: linear-gradient(135deg, rgba(255, 215, 0, 0.12) 0%, rgba(255, 193, 13, 0.08) 100%);
  border: 2px solid ${Colors.gold};
  border-radius: 12px;
  padding: 24px;
  /* margin-top removed to align to top of column */
  position: relative;
  overflow: hidden;

  @media (max-width: ${Sizes.mediaQueryBreak1}) {
    padding: 18px;
    border-radius: 10px;
  }

  @media (max-width: 480px) {
    padding: 14px;
    border-radius: 8px;
  }

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, ${Colors.gold}, transparent);
  }

  & .promo-label {
    display: inline-block;
    background: ${Colors.yellow};
    color: ${Colors.dark};
    padding: 6px 14px;
    border-radius: 20px;
    font-size: 10px;
    font-weight: 900;
    text-transform: uppercase;
    margin-bottom: 16px;
    letter-spacing: 0.5px;
    box-shadow: 0 2px 8px rgba(255, 193, 0, 0.3);
  }

  & .promo-title {
    color: ${Colors.yellow};
    font-size: 18px;
    font-weight: bold;
    margin-bottom: 10px;
  }

  & .promo-description {
    color: ${Colors.textSecondary};
    font-size: 13px;
    margin-bottom: 15px;
    line-height: 1.5;
  }

  /* Novo layout estilo screenshot: título maior, linha de escolha e CTA */
  & .promo-swap-title {
    color: ${Colors.yellow};
    font-size: 24px;
    font-weight: 800;
    margin-bottom: 10px;
    letter-spacing: -0.5px;

    @media (max-width: ${Sizes.mediaQueryBreak1}) {
      font-size: 20px;
      margin-bottom: 8px;
    }

    @media (max-width: 480px) {
      font-size: 16px;
      margin-bottom: 6px;
    }
  }

  & .promo-swap-subtitle {
    color: #e5e5e5;
    font-size: 14px;
    margin-bottom: 20px;
    line-height: 1.6;
    font-weight: 400;

    @media (max-width: ${Sizes.mediaQueryBreak1}) {
      font-size: 12px;
      margin-bottom: 14px;
      line-height: 1.5;
    }

    @media (max-width: 480px) {
      font-size: 11px;
      margin-bottom: 10px;
    }
  }

  & .swap-row {
    display: flex;
    gap: 16px;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;

    @media (max-width: ${Sizes.mediaQueryBreak1}) {
      flex-direction: column;
      gap: 12px;
    }

    @media (max-width: 480px) {
      gap: 10px;
      margin-bottom: 14px;
    }
  }

  & .choice {
    flex: 1 1 0;
    background: linear-gradient(135deg, rgba(40,40,40,0.8) 0%, rgba(30,30,30,0.8) 100%);
    border: 1.5px solid rgba(255, 193, 0, 0.25);
    border-radius: 10px;
    padding: 16px;
    text-align: left;
    color: ${Colors.white};
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 150px;
    box-sizing: border-box;
    transition: all 0.3s ease;
    position: relative;

    @media (max-width: ${Sizes.mediaQueryBreak1}) {
      padding: 12px;
      min-height: 120px;
    }

    @media (max-width: 480px) {
      padding: 10px;
      min-height: 100px;
    }

    &:hover {
      border-color: rgba(255, 193, 0, 0.45);
      background: linear-gradient(135deg, rgba(50,50,50,0.9) 0%, rgba(40,40,40,0.9) 100%);
      transform: translateY(-2px);
    }
  }

  & .choice .choice-title {
    font-size: 11px;
    color: ${Colors.textSecondary};
    text-transform: uppercase;
    margin-bottom: 8px;
    font-weight: 800;
    letter-spacing: 0.3px;

    @media (max-width: 480px) {
      font-size: 9px;
      margin-bottom: 4px;
    }
  }

  & .choice .choice-price {
    font-size: 26px;
    color: ${Colors.yellow};
    font-weight: 900;
    margin-bottom: 4px;

    @media (max-width: ${Sizes.mediaQueryBreak1}) {
      font-size: 20px;
    }

    @media (max-width: 480px) {
      font-size: 16px;
      margin-bottom: 2px;
    }
  }

  & .choice .choice-details {
    font-size: 12px;
    color: ${Colors.textSecondary};

    @media (max-width: 480px) {
      font-size: 10px;
    }
  }

  & .arrow-button {
    width: 52px;
    height: 52px;
    border-radius: 26px;
    background: ${Colors.yellow};
    color: ${Colors.dark};
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 800;
    font-size: 20px;
    cursor: pointer;
    box-shadow: 0 6px 20px rgba(255, 193, 0, 0.4);
    align-self: center;
    flex: 0 0 52px;
    margin: 0 8px;
    transition: all 0.3s ease;
    border: none;

    @media (max-width: ${Sizes.mediaQueryBreak1}) {
      width: 44px;
      height: 44px;
      font-size: 16px;
      border-radius: 22px;
      margin: 0 6px;
    }

    @media (max-width: 480px) {
      width: 40px;
      height: 40px;
      font-size: 14px;
      border-radius: 20px;
      margin: 0 4px;
    }

    &:hover {
      transform: scale(1.1);
      box-shadow: 0 8px 24px rgba(255, 193, 0, 0.6);
    }

    @media (max-width: ${Sizes.mediaQueryBreak1}) {
      margin: 8px 0;
    }
  }

  /* garantir que o PromotionalBox expanda toda a largura disponível do column */
  display: flex;
  flex-direction: column;
  align-items: stretch;

  & .promo-summary {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-bottom: 16px;
    padding: 14px 16px;
    background: linear-gradient(90deg, rgba(16,185,129,0.08) 0%, rgba(16,185,129,0.04) 100%);
    border: 1px solid rgba(16,185,129,0.2);
    border-radius: 8px;

    @media (max-width: ${Sizes.mediaQueryBreak1}) {
      flex-direction: column;
      align-items: flex-start;
      gap: 10px;
      padding: 10px 12px;
      margin-bottom: 12px;
    }

    @media (max-width: 480px) {
      padding: 8px 10px;
      gap: 6px;
    }
  }

  & .summary-badge {
    background: rgba(16,185,129,0.15);
    border: 1px solid rgba(16,185,129,0.35);
    color: #10b981;
    padding: 8px 14px;
    border-radius: 6px;
    font-weight: 800;
    font-size: 12px;
    white-space: nowrap;
    letter-spacing: 0.2px;

    @media (max-width: 480px) {
      font-size: 10px;
      padding: 6px 10px;
    }
  }

  & .promo-cta {
    width: 100%;
    background: linear-gradient(135deg, ${Colors.yellow} 0%, #ffc107 100%);
    color: ${Colors.dark};
    border: none;
    padding: 16px;
    border-radius: 8px;
    font-weight: 900;
    font-size: 15px;
    text-transform: uppercase;
    letter-spacing: 0.6px;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 6px 16px rgba(255, 193, 0, 0.35);

    @media (max-width: ${Sizes.mediaQueryBreak1}) {
      padding: 12px;
      font-size: 13px;
      letter-spacing: 0.4px;
    }

    @media (max-width: 480px) {
      padding: 10px;
      font-size: 11px;
      letter-spacing: 0.2px;
    }

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 24px rgba(255, 193, 0, 0.5);
    }

    &:active {
      transform: translateY(0);
    }
  }

  & .promo-footer-note {
    font-size: 12px;
    color: ${Colors.textSecondary};
    margin-top: 12px;
    text-align: center;

    @media (max-width: 480px) {
      font-size: 10px;
      margin-top: 8px;
    }
  }
    padding-top: 12px;
    border-top: 1px solid rgba(255, 255, 255, 0.08);
    font-weight: 500;
  }

  & .promo-details {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 15px;
    margin-bottom: 15px;
    padding: 12px;
    background: rgba(20, 20, 20, 0.5);
    border-radius: 6px;

    @media (max-width: ${Sizes.mediaQueryBreak1}) {
      gap: 10px;
      padding: 10px;
    }

    @media (max-width: 480px) {
      gap: 8px;
      padding: 8px;
    }

    & .detail-item {
      text-align: center;

      & .label {
        color: ${Colors.textSecondary};
        font-size: 11px;
        text-transform: uppercase;
        margin-bottom: 4px;

        @media (max-width: 480px) {
          font-size: 9px;
          margin-bottom: 2px;
        }
      }

      & .value {
        color: ${Colors.yellow};
        font-size: 16px;
        font-weight: bold;

        @media (max-width: ${Sizes.mediaQueryBreak1}) {
          font-size: 14px;
        }

        @media (max-width: 480px) {
          font-size: 12px;
        }
      }
    }
  }

  & .promo-button {
    width: 100%;
    background: ${Colors.yellow};
    color: ${Colors.dark};
    border: none;
    padding: 12px;
    border-radius: 6px;
    font-weight: bold;
    font-size: 14px;
    cursor: pointer;
    transition: all 0.3s ease;
    text-transform: uppercase;
    letter-spacing: 0.5px;

    @media (max-width: ${Sizes.mediaQueryBreak1}) {
      padding: 10px;
      font-size: 12px;
    }

    @media (max-width: 480px) {
      padding: 8px;
      font-size: 10px;
      letter-spacing: 0.2px;
    }

    &:hover {
      background: ${Colors.gold};
      transform: scale(1.02);
    }
  }

  & .promo-buttons {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;

    @media (max-width: ${Sizes.mediaQueryBreak1}) {
      grid-template-columns: 1fr;
    }

    & .promo-button-primary {
      background: ${Colors.yellow};
      color: ${Colors.dark};
      border: none;
      padding: 12px;
      border-radius: 6px;
      font-weight: bold;
      font-size: 13px;
      cursor: pointer;
      transition: all 0.3s ease;
      text-transform: uppercase;
      letter-spacing: 0.5px;

      @media (max-width: 480px) {
        padding: 10px;
        font-size: 11px;
      }

      &:hover {
        background: ${Colors.gold};
        transform: scale(1.02);
      }
    }

    & .promo-button-secondary {
      background: transparent;
      border: 2px solid ${Colors.yellow};
      color: ${Colors.yellow};
      padding: 10px;
      border-radius: 6px;
      font-weight: bold;
      font-size: 13px;
      cursor: pointer;
      transition: all 0.3s ease;
      text-transform: uppercase;
      letter-spacing: 0.5px;

      @media (max-width: 480px) {
        padding: 8px;
        font-size: 11px;
      }

      &:hover {
        background: ${Colors.yellow};
        color: ${Colors.dark};
      }
    }
  }
`;

const Checkout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart?.items || []);
  const cartTotal = useSelector((state) => state.cart?.totalPrice || 0);

  const [isProcessing, setIsProcessing] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);
  const [qrCode, setQrCode] = useState(null);
  const [pixCopiaECola, setPixCopiaECola] = useState(null);
  const [paymentTxid, setPaymentTxid] = useState(null);
  
  const paymentOptionsRef = useRef(null);

  useEffect(() => {
    localStorage.setItem('ebookCart', JSON.stringify({ items: cartItems, totalPrice: cartTotal }));
  }, [cartItems, cartTotal]);

  const handleRemoveFromCart = (id) => {
    // Se remover a Coleção, resetar preço das Tablaturas
    if (id === 'colecao-completa-13-1') {
      const tablaturas = cartItems.find((item) => item.id === 'cifras-fingerstyle');
      if (tablaturas && tablaturas.price === 2000) { // Tem desconto
        dispatch(removeFromCart(id));
        // Re-adicionar Tablaturas com preço normal
        dispatch(
          addToCart({
            id: 'cifras-fingerstyle',
            title: 'Tablaturas católicas para Fingerstyle',
            price: 9990, // R$ 99,90 preço normal
            category: 'Técnica',
          })
        );
        return;
      }
    }
    dispatch(removeFromCart(id));
  };

  const handleUpdateQuantity = (id, quantity) => {
    dispatch(updateCartQuantity({ id, quantity }));
  };

  const handlePixSelect = () => {
    setStatusMessage(null);
    // Scroll para o formulário de pagamento
    setTimeout(() => {
      paymentOptionsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const handleCardSelect = () => {
    setStatusMessage(null);
    // Scroll para o formulário de pagamento
    setTimeout(() => {
      paymentOptionsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const handleCancelPayment = () => {
    setStatusMessage(null);
    setQrCode(null);
    setPixCopiaECola(null);
    setPaymentTxid(null);
    setIsProcessing(false);
  };

  const handlePaymentConfirm = async (method, data) => {
    if (cartItems.length === 0) {
      setStatusMessage({
        type: 'error',
        message: 'Seu carrinho está vazio',
      });
      return;
    }

    setIsProcessing(true);
    setStatusMessage(null);

    try {
      // Preparar dados dos eBooks para a API
      const ebooks = cartItems.map((item) => ({
        ebookId: item.id,
        titulo: item.title || item.titulo,
        preco: item.price || item.preco,
      }));

      // Dados comuns
      const commonData = {
        userId: 'user-123', // TODO: Obter ID do usuário autenticado
        cpf: data.cpf.replace(/\D/g, ''), // Remover formatação do CPF
        nome: data.name || data.pixData?.name,
        email: data.email || data.pixData?.email,
        ebooks,
      };

      if (method === 'pix') {
        // ===== FLUXO PIX =====
        console.log('📱 Iniciando pagamento PIX...');

        const result = await paymentService.createPixCharge(commonData);

        if (!result.success) {
          setStatusMessage({
            type: 'error',
            message: result.error || 'Erro ao gerar QR Code PIX',
          });
          setIsProcessing(false);
          return;
        }

        setPixCopiaECola(result.pixCopiaECola);
        setQrCode(result.pixCopiaECola); // Usar o código PIX como base
        setPaymentTxid(result.txid); // Armazenar txid para cancelamento
        setStatusMessage({
          type: 'success',
          message: '✅ QR Code PIX gerado com sucesso! Escaneie para realizar o pagamento.',
        });

        // Aguardar confirmação de pagamento com polling
        console.log('⏳ Aguardando confirmação do PIX...');
        const confirmationResult = await paymentService.waitForPaymentConfirmation({
          method: 'pix',
          txid: result.txid,
          timeout: 15 * 60 * 1000, // 15 minutos
          interval: 3000, // 3 segundos
          onStatusChange: (status) => {
            console.log('📊 Status PIX:', status);
          },
        });

        if (confirmationResult.pago) {
          // 🎉 Liberar acesso aos eBooks
          dispatch(grantEbookAccess({
            ebooks: cartItems,
            paymentInfo: {
              method: 'pix',
              txid: result.txid,
            },
          }));

          // 📥 Autorizar downloads
          dispatch(authorizeMultipleDownloads({
            ebooks: cartItems,
            paymentInfo: {
              method: 'pix',
              transactionId: result.txid,
            },
          }));
          
          setStatusMessage({
            type: 'success',
            message: '🎉 Pagamento confirmado com sucesso! Seus eBooks foram liberados e estão disponíveis para acesso e download.',
          });
          
          // Limpar carrinho e redirecionar
          setTimeout(() => {
            dispatch({ type: 'cart/clearCart' });
            navigate('/meus-downloads');
          }, 2000);
        } else if (confirmationResult.timeout) {
          setStatusMessage({
            type: 'info',
            message: '⏱️ Aguardando pagamento expirou. Você pode consultar o status a qualquer momento.',
          });
        }
      } else if (method === 'credit_card') {
        // ===== FLUXO CARTÃO DE CRÉDITO =====
        console.log('💳 Iniciando pagamento com cartão...');
        console.log('💳 Data recebida do PaymentOptions:', JSON.stringify(data, null, 2));

        // Validar que os campos obrigatórios estão preenchidos
        if (!data.cardholderName || !data.email || !data.cpf) {
          console.error('❌ Campos obrigatórios vazios:', {
            cardholderName: data.cardholderName,
            email: data.email,
            cpf: data.cpf,
          });
          setStatusMessage({
            type: 'error',
            message: '❌ Erro: Nome, E-mail e CPF são obrigatórios. Verifique os dados preenchidos.',
          });
          setIsProcessing(false);
          return;
        }

        // Validar cartão (campos básicos)
        if (!data.cardNumber || !data.expiryDate || !data.cvv) {
          setStatusMessage({
            type: 'error',
            message: '❌ Erro: Número do cartão, validade e CVV são obrigatórios.',
          });
          setIsProcessing(false);
          return;
        }

        // Tokenizar cartão usando SDK EFI Pay
        // Usa a mesma estratégia de carregamento que funciona na app Cantate
        let paymentToken;
        let cleanCPF;
        let cleanCardNumber;
        let expiryMonth;
        let expiryYear;

        try {
          // Carregar a biblioteca EFI Pay com polling robusto (como na app Cantate)
          const loadEfiPayLibrary = async () => {
            // Se já está carregada corretamente, retornar
            if (window.EfiJs && window.EfiJs.CreditCard) {
              console.log('✅ Biblioteca EFI Pay já estava carregada');
              return true;
            }

            console.warn('⚠️ Biblioteca EFI Pay não encontrada. Carregando...');

            return new Promise((resolve, reject) => {
              // Carregar o script
              const script = document.createElement('script');
              script.src = 'https://cdn.jsdelivr.net/gh/efipay/js-payment-token-efi/dist/payment-token-efi-umd.min.js';
              script.type = 'text/javascript';
              script.defer = true;
              script.crossOrigin = 'anonymous';
              
              script.onerror = (error) => {
                console.error('❌ Erro ao carregar script EFI Pay:', error);
                reject(new Error(`Falha ao carregar biblioteca: ${error}`));
              };

              document.head.appendChild(script);

              // Polling para verificar disponibilidade (estratégia da app Cantate)
              let attempts = 0;
              const checkInterval = setInterval(() => {
                attempts++;
                const hasEfiJs = typeof window.EfiJs !== 'undefined';
                const hasEfiPay = typeof window.EfiPay !== 'undefined';
                const hasCreditCard = window.EfiJs?.CreditCard || window.EfiPay?.CreditCard;
                
                if (attempts <= 10 || attempts % 5 === 0) {
                  console.log(`⏱️ Tentativa ${attempts}: EfiJs=${hasEfiJs}, EfiPay=${hasEfiPay}, CreditCard=${!!hasCreditCard}`);
                }
                
                if (hasEfiJs || hasEfiPay) {
                  const efi = window.EfiJs || window.EfiPay;
                  if (efi && efi.CreditCard) {
                    console.log(`✅ Biblioteca disponível após ${attempts * 200}ms (${(attempts * 200 / 1000).toFixed(1)}s)`);
                    clearInterval(checkInterval);
                    
                    // Garantir que está como EfiJs
                    if (!window.EfiJs) {
                      window.EfiJs = efi;
                    }
                    
                    resolve(true);
                  }
                } else if (attempts > 150) {
                  // 150 * 200ms = 30 segundos de timeout (aumentado da app Cantate)
                  clearInterval(checkInterval);
                  console.error('❌ Timeout: Biblioteca não disponível em 30s');
                  console.log('🔍 Globals com "Efi":', Object.keys(window).filter(k => k.toLowerCase().includes('efi')));
                  console.log('🔍 window.EfiJs:', window.EfiJs);
                  console.log('🔍 window.EfiPay:', window.EfiPay);
                  reject(new Error('Biblioteca EFI Pay não foi carregada (timeout 30s)'));
                }
              }, 200);
            });
          };

          // Tentar carregar a biblioteca
          console.log('🔄 Iniciando carregamento da biblioteca EFI Pay...');
          await loadEfiPayLibrary();

          // Validação final
          if (!window.EfiJs || !window.EfiJs.CreditCard) {
            throw new Error('Biblioteca EFI Pay indisponível após carregamento.');
          }

          console.log('✅ Biblioteca EFI Pay validada. Iniciando tokenização...');

          // Função para normalizar data de validade
          const normalizeExpiryDate = (expiryDate) => {
            // Remove tudo que não é dígito
            const cleaned = expiryDate.replace(/\D/g, '');
            
            // Se tem menos de 4 dígitos, retorna erro
            if (cleaned.length < 4) {
              throw new Error('Data de validade incompleta. Use formato MM/YY (ex: 12/25)');
            }
            
            // Extrai mês e ano (sempre últimos 2 dígitos para ano)
            let month = cleaned.substring(0, 2);
            let year = cleaned.length === 4 
              ? cleaned.substring(2, 4) 
              : cleaned.substring(cleaned.length - 2); // Se tem + de 4 dígitos, pega últimos 2
            
            // Validar mês
            const monthNum = parseInt(month, 10);
            if (monthNum < 1 || monthNum > 12) {
              throw new Error(`Mês inválido: ${month}. Use entre 01 e 12`);
            }
            
            // Validar ano (deve estar entre 00 e 99)
            const yearNum = parseInt(year, 10);
            if (yearNum < 0 || yearNum > 99) {
              throw new Error(`Ano inválido: ${year}. Use formato YY (00-99, ex: 25 para 2025)`);
            }
            
            // Converter para 4 dígitos (sempre 2000 + yy, pois não há cartões de 1900+)
            const fullYear = 2000 + yearNum;
            
            return { 
              month: month.toString().padStart(2, '0'),
              year: fullYear.toString() // Retornar em 4 dígitos
            };
          };

          // Limpar dados (remover formatação)
          cleanCPF = data.cpf.replace(/\D/g, '');
          cleanCardNumber = data.cardNumber.replace(/\s/g, '');
        
          // Validar CPF
          if (cleanCPF.length !== 11) {
            throw new Error('CPF deve conter 11 dígitos');
          }

          // Processar data de validade com normalização robusta
          const expiryData = normalizeExpiryDate(data.expiryDate);
          expiryMonth = expiryData.month;
          expiryYear = expiryData.year;

          console.log('💳 Tokenizando cartão com SDK EFI Pay...');
          console.log('  - Marca:', data.cardBrand);
          console.log('  - Titular:', data.cardholderName);
          console.log('  - Mês/Ano (normalizado):', `${expiryMonth}/${expiryYear}`);
          console.log('  - CPF limpo:', cleanCPF);
          console.log('  - Cartão limpo:', cleanCardNumber.substring(0, 4) + '...' + cleanCardNumber.substring(cleanCardNumber.length - 4));
          
          // Usar a API fluente da EFI Pay (REAL, não mock)
          const EfiJs = window.EfiJs;
          const accountIdentifier = process.env.REACT_APP_EFI_ACCOUNT_IDENTIFIER || '0ac0df36db58773b67cf0b6108fe56d3';
          
          let result;
          try {
            result = await EfiJs.CreditCard.setAccount(accountIdentifier)
              .setEnvironment(process.env.REACT_APP_EFI_ENV === 'production' ? 'production' : 'sandbox')
              .setCreditCardData({
                brand: data.cardBrand || 'visa',
                number: cleanCardNumber,
                cvv: data.cvv,
                expirationMonth: expiryMonth,
                expirationYear: expiryYear,
                holderName: data.cardholderName,
                holderDocument: cleanCPF,
                reuse: false,
              })
              .getPaymentToken();
          } catch (efiError) {
            // Deixar falhar genuinamente se houver erro real
            console.error('❌ Erro ao gerar token da EFI Pay:', efiError);
            throw efiError;
          }

          if (!result || !result.payment_token) {
            throw new Error('Falha ao gerar token do cartão');
          }

          paymentToken = result.payment_token;
          
          // Validar formato do token (deve ser 40 caracteres hexadecimais)
          const tokenRegex = /^[a-fA-F0-9]{40}$/;
          const isValidFormat = tokenRegex.test(paymentToken);
          
          console.log('✅ Cartão tokenizado com sucesso!');
          console.log('💳 Token completo:', paymentToken);
          console.log('💳 Comprimento do token:', paymentToken.length);
          console.log('✓ Formato válido (40 hex chars):', isValidFormat);
          
          if (!isValidFormat) {
            console.warn('⚠️ Token não está no formato esperado!');
            console.warn('   Esperado: 40 caracteres hexadecimais (0-9, a-f, A-F)');
            console.warn('   Recebido:', `${paymentToken.length} chars - ${paymentToken}`);
          }
        } catch (tokenError) {
          console.error('❌ Erro ao tokenizar cartão:', tokenError.message);
          console.error('❌ Stack completo:', tokenError.stack);
          console.error('❌ Dados que causaram erro:');
          console.error('   - expiryDate original:', data.expiryDate);
          console.error('   - cardNumber:', data.cardNumber);
          console.error('   - cpf:', data.cpf);
          setStatusMessage({
            type: 'error',
            message: `❌ Erro ao processar cartão: ${tokenError.message}`,
          });
          setIsProcessing(false);
          return;
        }

        // Log de debugging detalhado
        console.log('✅ Dados de pagamento preparados:');
        console.log('  - cardholderName:', data.cardholderName);
        console.log('  - email:', data.email);
        console.log('  - cpf:', data.cpf);
        console.log('  - phoneNumber:', data.phoneNumber);
        console.log('  - cardBrand:', data.cardBrand);
        console.log('  - installments:', data.installments);

        const cardPaymentData = {
          userId: typeof window !== 'undefined' && window.userId ? window.userId : 'user-123', // Obter ID do usuário autenticado
          paymentToken,
          cardBrand: data.cardBrand || 'visa',
          ebooks,
          customer: {
            name: data.cardholderName,
            cpf: cleanCPF, // Usar CPF limpo (apenas dígitos)
            email: data.email,
            phone_number: data.phoneNumber || '11999999999',
          },
          installments: data.installments || 1,
        };

        console.log('💳 cardPaymentData final para envio:', JSON.stringify(cardPaymentData, null, 2));

        const result = await paymentService.createCardCharge(cardPaymentData);

        if (!result.success) {
          setStatusMessage({
            type: 'error',
            message: result.error || 'Erro ao processar pagamento com cartão',
          });
          setIsProcessing(false);
          return;
        }

        // Se foi aprovado imediatamente
        if (result.status === 'approved') {
          // 🎉 Liberar acesso aos eBooks
          dispatch(grantEbookAccess({
            ebooks: cartItems,
            paymentInfo: {
              method: 'credit_card',
              chargeId: result.chargeId,
            },
          }));

          // 📥 Autorizar downloads
          dispatch(authorizeMultipleDownloads({
            ebooks: cartItems,
            paymentInfo: {
              method: 'credit_card',
              transactionId: result.chargeId,
            },
          }));
          
          setStatusMessage({
            type: 'success',
            message: '✅ Pagamento aprovado! Seus eBooks foram liberados e estão disponíveis para acesso e download.',
          });
          
          // Limpar carrinho e redirecionar
          setTimeout(() => {
            dispatch({ type: 'cart/clearCart' });
            navigate('/meus-downloads');
          }, 2000);
        } else if (result.status === 'paid') {
          // 🎉 Liberar acesso aos eBooks
          dispatch(grantEbookAccess({
            ebooks: cartItems,
            paymentInfo: {
              method: 'credit_card',
              chargeId: result.chargeId,
            },
          }));

          // 📥 Autorizar downloads
          dispatch(authorizeMultipleDownloads({
            ebooks: cartItems,
            paymentInfo: {
              method: 'credit_card',
              transactionId: result.chargeId,
            },
          }));
          
          setStatusMessage({
            type: 'success',
            message: '🎉 Pagamento confirmado com sucesso! Seus eBooks foram liberados e estão disponíveis para acesso e download.',
          });
          
          // Limpar carrinho e redirecionar
          setTimeout(() => {
            dispatch({ type: 'cart/clearCart' });
            navigate('/meus-downloads');
          }, 2000);
        } else {
          // Pagamento foi criado mas precisa confirmar
          console.log('⏳ Aguardando confirmação do cartão...');
          const confirmationResult = await paymentService.waitForPaymentConfirmation({
            method: 'credit_card',
            chargeId: result.chargeId,
            timeout: 15 * 60 * 1000, // 15 minutos
            interval: 3000, // 3 segundos
          });

          if (confirmationResult.pago) {
            // 🎉 Liberar acesso aos eBooks
            dispatch(grantEbookAccess({
              ebooks: cartItems,
              paymentInfo: {
                method: 'credit_card',
                chargeId: result.chargeId,
              },
            }));

            // 📥 Autorizar downloads
            dispatch(authorizeMultipleDownloads({
              ebooks: cartItems,
              paymentInfo: {
                method: 'credit_card',
                transactionId: result.chargeId,
              },
            }));
            
            setStatusMessage({
              type: 'success',
              message: '🎉 Pagamento confirmado com sucesso! Seus eBooks foram liberados e estão disponíveis para acesso e download.',
            });
            
            // Limpar carrinho e redirecionar
            setTimeout(() => {
              dispatch({ type: 'cart/clearCart' });
              navigate('/meus-downloads');
            }, 2000);
          } else if (confirmationResult.timeout) {
            setStatusMessage({
              type: 'info',
              message: '⏱️ Aguardando pagamento expirou. Você pode consultar o status a qualquer momento.',
            });
          }
        }
      }
    } catch (error) {
      console.error('❌ Erro ao processar pagamento:', error);
      setStatusMessage({
        type: 'error',
        message: error.message || 'Erro ao processar pagamento',
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleBackToProducts = () => {
    window.history.back();
  };

  // Preços dos produtos
  const collectionPrice = 7990; // R$ 79,90
  const tablaturasPrice = 3990; // R$ 39,90 (preço individual das tablaturas)
  
  // Verificar se há ebooks individuais no carrinho (1199 = R$ 11,99)
  const hasIndividualEbooks = cartItems.some((item) => item.price === 1199);
  
  // Verificar se a coleção completa está no carrinho
  const hasCollection = cartItems.some((item) => item.id === 'colecao-completa-13-1');
  // Verificar se Tablaturas já está no carrinho
  const hasTablaturas = cartItems.some((item) => item.id === 'cifras-fingerstyle');
  
  // Lógica de promoções:
  // 1. Promoção de coleção - mostrar quando há ebooks individuais (R$ 11,99) - SEM bundle
  const shouldShowCollectionPromo = hasIndividualEbooks && !hasCollection;
  
  // 2. Promoção de tablaturas - mostrar quando há coleção SEM tablaturas
  const showTablaturasPromo = hasCollection && !hasTablaturas;

  // 3. Promoção de coleção para quem tem tablaturas - mostrar quando há tablaturas SEM coleção
  const shouldShowCollectionForTablaturasPromo = hasTablaturas && !hasCollection;

  // Bundle promocional foi removido para ebooks de R$ 11,99
  const shouldShowBundlePromo = false;

  const handleAddCollection = () => {
    // Limpa o carrinho e adiciona apenas a coleção completa
    dispatch(clearCart());
    dispatch(
      addToCart({
        id: 'colecao-completa-13-1',
        title: 'COLEÇÃO COMPLETA: 13 EM 1',
        price: collectionPrice,
        category: 'Coleções',
      })
    );
    setStatusMessage({
      type: 'success',
      message: '🧾 Carrinho atualizado: apenas a Coleção Completa foi adicionada.',
    });
  };

  // Nota: o comportamento de "trocar" foi removido da promoção.
  // A lógica de aplicar desconto nas Tablaturas permanece em `handleAddCollection`.

  const handleAddTablaturas = () => {
    // Se a coleção completa está no carrinho, aplicar desconto nas tablaturas
    const priceForTablaturas = hasCollection ? 2000 : tablaturasPrice; // R$ 20,00 se tem coleção (total 99,90), senão R$ 99,90
    
    dispatch(
      addToCart({
        id: 'cifras-fingerstyle',
        title: 'Tablaturas católicas para Fingerstyle',
        price: priceForTablaturas,
        category: 'Técnica',
      })
    );
    
    const message = hasCollection 
      ? '🎵 Tablaturas adicionadas! Total do Pacote: R$ 99,90' 
      : '🎵 Tablaturas adicionadas ao carrinho!';
    
    setStatusMessage({
      type: 'success',
      message,
    });
  };

  const handleAddBundlePromo = () => {
    // Limpar carrinho e adicionar coleção + tablaturas por R$ 99,90
    dispatch(clearCart());
    
    // Adicionar coleção completa
    dispatch(
      addToCart({
        id: 'colecao-completa-13-1',
        title: 'COLEÇÃO COMPLETA: 13 EM 1',
        price: collectionPrice, // R$ 79,90
        category: 'Coleções',
      })
    );
    
    // Adicionar tablaturas com desconto para completar o bundle de R$ 99,90
    dispatch(
      addToCart({
        id: 'cifras-fingerstyle',
        title: 'Tablaturas católicas para Fingerstyle',
        price: 2000, // R$ 20,00 (desconto para completar bundle de R$ 99,90)
        category: 'Técnica',
      })
    );
    
    setStatusMessage({
      type: 'success',
      message: '🎉 Pacote Super Especial adicionado! Coleção + Tablaturas por apenas R$ 99,90 (Economia de R$ 79,90)',
    });
  };

  const handleAddCollectionWithTablaturas = () => {
    // Remover as tablaturas do carrinho
    dispatch(removeFromCart('cifras-fingerstyle'));
    
    // Adicionar coleção completa
    dispatch(
      addToCart({
        id: 'colecao-completa-13-1',
        title: 'COLEÇÃO COMPLETA: 13 EM 1',
        price: collectionPrice, // R$ 79,90
        category: 'Coleções',
      })
    );
    
    // Re-adicionar tablaturas com desconto para completar o bundle de R$ 99,90
    dispatch(
      addToCart({
        id: 'cifras-fingerstyle',
        title: 'Tablaturas católicas para Fingerstyle',
        price: 2000, // R$ 20,00 (desconto para completar bundle de R$ 99,90)
        category: 'Técnica',
      })
    );
    
    setStatusMessage({
      type: 'success',
      message: '🎉 Perfeito! Coleção + Tablaturas por apenas R$ 99,90 (Economia de R$ 79,90)',
    });
  };

  return (
    <CheckoutContainerStyle>
      <CheckoutContent>
        <CheckoutHeader>
          <h1>Checkout</h1>
          <p>Finalize sua compra</p>
        </CheckoutHeader>

        {statusMessage && (
          <StatusMessage type={statusMessage.type}>
            {statusMessage.message}
          </StatusMessage>
        )}

        <CheckoutGrid>
          <CheckoutSection>
            <Cart
              items={cartItems}
              onRemove={handleRemoveFromCart}
              onUpdateQuantity={handleUpdateQuantity}
              totalPrice={cartTotal}
            />

            {cartItems.length > 0 && (
              <CartItemsGrid>
                <div className='grid-title'>📖 Itens do Carrinho</div>
                <div className='items-grid'>
                  {cartItems.map((item) => (
                    <div key={item.id} className='item-card'>
                      <div className='item-image'>
                        <img 
                          src={PRODUCTS_IMAGES[item.id] || '/capaEbooksLoja/placeholder.png'} 
                          alt={item.title}
                          onError={(e) => {
                            e.target.src = '/capaEbooksLoja/placeholder.png';
                          }}
                        />
                      </div>
                      <div className='item-info'>
                        <div className='item-name'>{item.title}</div>
                        <div className='item-price'>R$ {(item.price / 100).toFixed(2)}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CartItemsGrid>
            )}

            {cartItems.length > 0 && (
              <GoToPaymentButton onClick={() => paymentOptionsRef.current?.scrollIntoView({ behavior: 'smooth' })}>
                ⬇️ IR PARA PAGAMENTO
              </GoToPaymentButton>
            )}
          </CheckoutSection>

          <CheckoutSection>
            {shouldShowBundlePromo && (
              <PromotionalBox>
                <div className='promo-label'>🎯 SUPER OFERTA</div>
                <div className='promo-swap-title'>Coleção Completa + Tablaturas</div>
                <div className='promo-swap-subtitle'>
                  Você escolheu {cartItems.length} {cartItems.length === 1 ? 'ebook' : 'ebooks'}. Leve a Coleção Completa (13 ebooks) + 20 Tablaturas por apenas R$ 99,90!
                </div>

                <div className='swap-row'>
                  <div className='choice'>
                    <div>
                      <div className='choice-title'>APENAS EBOOKS</div>
                      <div className='choice-price'>R$ {(cartTotal / 100).toFixed(2)}</div>
                      <div style={{fontSize:12, color:Colors.textSecondary, marginTop:6}}>{cartItems.length} {cartItems.length === 1 ? 'ebook' : 'ebooks'}</div>
                    </div>
                  </div>

                  <div className='arrow-button' title='Upgrade para bundle' onClick={handleAddBundlePromo}>→</div>

                  <div className='choice'>
                    <div>
                      <div className='choice-title'>BUNDLE ESPECIAL</div>
                      <div className='choice-price'>R$ 99,90</div>
                      <div style={{fontSize:12, color:Colors.textSecondary, marginTop:6}}>13 ebooks + 20 tablaturas</div>
                    </div>
                  </div>
                </div>

                <div className='promo-summary'>
                  <div className='summary-badge'>De R$ 179,80 por R$ 99,90</div>
                  <div style={{color:Colors.textSecondary}}>Economia de R$ 79,90 (44%)</div>
                </div>

                <button className='promo-cta' onClick={handleAddBundlePromo}>GARANTIR PACOTE POR R$ 99,90</button>

                <div className='promo-footer-note'>✓ Vamos substituir o conteúdo do seu carrinho pelo pacote completo</div>
              </PromotionalBox>
            )}

            {shouldShowCollectionPromo && !showTablaturasPromo && (
              <PromotionalBox>
                <div className='promo-label'>🏷️ MELHOR ESCOLHA</div>
                <div className='promo-swap-title'>Troque {cartItems.length === 1 ? '1 ebook' : 'seus ebooks'} por todos os 13</div>
                <div className='promo-swap-subtitle'>
                  Você escolheu {cartItems.length} {cartItems.length === 1 ? 'ebook' : 'ebooks'} por R$ {(cartTotal / 100).toFixed(2)}. Por R$ 79,90, leva a coleção completa com 13 ebooks.
                </div>

                <div className='swap-row'>
                  <div className='choice'>
                    <div>
                      <div className='choice-title'>{cartItems.length === 1 ? 'FICAR COM 1 EBOOK' : `FICAR COM ${cartItems.length} EBOOKS`}</div>
                      <div className='choice-price'>R$ {(cartTotal/100).toFixed(2)}</div>
                      <div style={{fontSize:12, color:Colors.textSecondary, marginTop:6}}>
                        {cartItems.length === 1 ? '1 ebook' : `${cartItems.length} ebooks`} • R$ {((cartTotal / cartItems.length) / 100).toFixed(2)} por unidade
                      </div>
                    </div>
                    {/* botão removido por solicitação */}
                  </div>

                  <div className='arrow-button' title='Trocar pelo completo' onClick={handleAddCollection}>→</div>

                  <div className='choice'>
                    <div>
                      <div className='choice-title'>TROCAR PELO COMPLETO</div>
                      <div className='choice-price'>R$ 79,90</div>
                      <div style={{fontSize:12, color:Colors.textSecondary, marginTop:6}}>13 ebooks • Apenas R$ 6,15 por unidade</div>
                    </div>
                    {/* botão removido por solicitação */}
                  </div>
                </div>

                <div className='promo-summary'>
                  <div className='summary-badge'>De R$ 155,87 por R$ 79,90</div>
                  <div style={{color:Colors.textSecondary}}>Economia de R$ 75,97 (49%)</div>
                </div>

                <button className='promo-cta' onClick={handleAddCollection}>TROCAR PELO PACOTE COMPLETO</button>

                <div className='promo-footer-note'>✓ Vamos substituir o item do seu carrinho pela coleção completa</div>
              </PromotionalBox>
            )}
            
            {showTablaturasPromo && (
              <PromotionalBox>
                <div className='promo-label'>🎵 MELHOR COMPLEMENTO</div>
                <div className='promo-swap-title'>Complemento: Tablaturas Fingerstyle</div>
                <div className='promo-swap-subtitle'>
                  Você adicionou a Coleção Completa ao carrinho. Que tal complementar com as tablaturas especializadas para fingerstyle?
                </div>

                <div className='swap-row'>
                  <div className='choice'>
                    <div>
                      <div className='choice-title'>MANTER COLEÇÃO</div>
                      <div className='choice-price'>R$ {(collectionPrice/100).toFixed(2)}</div>
                      <div style={{fontSize:12, color:Colors.textSecondary, marginTop:6}}>13 ebooks completos</div>
                    </div>
                    {/* botão removido por solicitação */}
                  </div>

                  <div className='arrow-button' title='Adicionar tablaturas' onClick={handleAddTablaturas}>→</div>

                  <div className='choice'>
                    <div>
                      <div className='choice-title'>ADICIONAR TABLATURAS</div>
                      <div className='choice-price'>R$ 20,00</div>
                      <div style={{fontSize:12, color:Colors.textSecondary, marginTop:6}}>20 músicas • Fácil à Avançado</div>
                    </div>
                    {/* botão removido por solicitação */}
                  </div>
                </div>

                <div className='promo-summary'>
                  <div className='summary-badge'> Pacote recomendado</div>
                  <div style={{color:Colors.textSecondary}}>Adicione a coleção e tenha acesso a todo o conteúdo.</div>
                </div>

                <button className='promo-cta' onClick={handleAddTablaturas}>ADICIONAR TABLATURAS AO CARRINHO</button>

                <div className='promo-footer-note'>✓ As tablaturas serão adicionadas ao seu carrinho com preço especial</div>
              </PromotionalBox>
            )}

            {shouldShowCollectionForTablaturasPromo && (
              <PromotionalBox>
                <div className='promo-label'>📚 SUPER COMPLEMENTO</div>
                <div className='promo-swap-title'>Coleção Completa + Tablaturas</div>
                <div className='promo-swap-subtitle'>
                  Você escolheu as Tablaturas. Que tal adicionar a Coleção Completa (13 ebooks) e ter tudo por apenas R$ 99,90?
                </div>

                <div className='swap-row'>
                  <div className='choice'>
                    <div>
                      <div className='choice-title'>APENAS TABLATURAS</div>
                      <div className='choice-price'>R$ {(tablaturasPrice/100).toFixed(2)}</div>
                      <div style={{fontSize:12, color:Colors.textSecondary, marginTop:6}}>20 músicas • Fácil à Avançado</div>
                    </div>
                  </div>

                  <div className='arrow-button' title='Adicionar coleção' onClick={handleAddCollectionWithTablaturas}>→</div>

                  <div className='choice'>
                    <div>
                      <div className='choice-title'>PACOTE COMPLETO</div>
                      <div className='choice-price'>R$ 99,90</div>
                      <div style={{fontSize:12, color:Colors.textSecondary, marginTop:6}}>13 ebooks + 20 tablaturas</div>
                    </div>
                  </div>
                </div>

                <div className='promo-summary'>
                  <div className='summary-badge'>De R$ 179,80 por R$ 99,90</div>
                  <div style={{color:Colors.textSecondary}}>Economia de R$ 79,90 (44%)</div>
                </div>

                <button className='promo-cta' onClick={handleAddCollectionWithTablaturas}>ADICIONAR COLEÇÃO AO PACOTE</button>

                <div className='promo-footer-note'>✓ Vamos manter as tablaturas no seu carrinho e adicionar a coleção pelo melhor preço</div>
              </PromotionalBox>
            )}

            <PaymentOptions
              ref={paymentOptionsRef}
              onPixSelect={handlePixSelect}
              onCardSelect={handleCardSelect}
              onPaymentConfirm={handlePaymentConfirm}
              isProcessing={isProcessing}
              qrCode={qrCode}
              pixCopiaECola={pixCopiaECola}
              paymentTxid={paymentTxid}
              onCancelPayment={handleCancelPayment}
              cartTotal={cartTotal}
            />
            {/* Botão "Cancelar Pagamento" removido — usar botão Voltar para cancelar */}
          </CheckoutSection>
        </CheckoutGrid>

        <BackButton onClick={handleBackToProducts}>← Voltar</BackButton>
      </CheckoutContent>
    </CheckoutContainerStyle>
  );
};

export default Checkout;
