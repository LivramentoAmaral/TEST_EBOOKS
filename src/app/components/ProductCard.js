import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import styled from 'styled-components';
import { Sizes } from '../utils/sizes';
import { Colors } from '../utils/colors';
import { authorizeDownload } from '../redux/slices/ebookDownloadSlice';

const CardContainer = styled.div`
  background: ${Colors.surface};
  border: 2px solid ${Colors.gold};
  border-radius: 12px;
  overflow: hidden;
  transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  height: 100%;
  position: relative;
  opacity: 1;
  transform: scale(1);

  &.navigating {
    opacity: 0;
    transform: scale(0.95);
    transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  }

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, rgba(255, 215, 0, 0.08) 0%, transparent 100%);
    opacity: 0;
    transition: opacity 0.3s;
    pointer-events: none;+3


    ,


    -
  }

  &:hover {
    border-color: ${Colors.yellow};
    box-shadow: 0 12px 40px rgba(255, 215, 0, 0.2);
    transform: translateY(-6px);
    background: ${Colors.surfaceLight};

    &::before {
      opacity: 1;
    }

    .prod-image {
      transform: scale(1.05);
    }

    .prod-price {
      color: ${Colors.yellow};
    }

    .prod-btn {
      opacity: 1;
      visibility: visible;
      transform: translateY(0);
    }
  }

  &:focus-within {
    border-color: ${Colors.yellow};
    outline: none;
  }
`;

const ImageWrapper = styled.div`
  width: 100%;
  height: 260px;
  background: linear-gradient(135deg, ${Colors.gold} 0%, ${Colors.dark} 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  position: relative;
  font-size: 0;

  & img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    /* Posição padrão centralizada para evitar cortes inesperados */
    object-position: center;
  }

  .prod-image {
    transition: transform 0.4s;
    width: 100%;
    height: 100%;
    display: block;
  }

  @media (max-width: ${Sizes.mediaQueryBreak2}) {
    height: 220px;
  }

  @media (max-width: ${Sizes.mediaQueryBreak3}) {
    /* aumentar em telas bem pequenas para mostrar o topo da capa */
    /* Ajuste para mobile: reduzir zoom agressivo, centralizar um pouco abaixo do topo */
    height: 240px;
    & img {
      object-fit: cover;
      /* menos agressivo que 12% — mostra mais da capa sem espaços brancos */
      object-position: 50% 30%;
      width: 100%;
      height: 100%;
      display: block;
    }
  }
`;

const Content = styled.div`
  padding: 20px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  gap: 14px;
  position: relative;
`;

const Category = styled.span`
  color: ${Colors.yellow};
  font-size: 11px;
  text-transform: uppercase;
  font-weight: 800;
  letter-spacing: 1.2px;
  opacity: 0.9;
`;

const Title = styled.h3`
  color: ${Colors.textPrimary};
  font-size: 15px;
  font-weight: 700;
  margin: 0;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const Description = styled.p`
  color: ${Colors.textSecondary};
  font-size: 13px;
  line-height: 1.5;
  margin: 0;
  flex-grow: 1;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const Rating = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: ${Colors.textSecondary};

  .stars {
    color: ${Colors.yellow};
    font-weight: 700;
  }
`;

const PriceWrapper = styled.div`
  display: flex;
  align-items: center;
  margin-top: auto;
  flex-wrap: wrap;
  gap: 8px;
`;

const PriceTag = styled.span`
  font-size: 18px;
  font-weight: 800;
  color: ${Colors.gold};
  transition: color 0.3s;
  letter-spacing: -0.5px;

  &.prod-price {
    color: ${Colors.gold};
  }
`;

const OriginalPrice = styled.span`
  font-size: 13px;
  color: ${Colors.textTertiary};
  text-decoration: line-through;
  opacity: 0.7;
`;

const Discount = styled.span`
  background: ${Colors.yellow};
  color: ${Colors.background};
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 800;
  margin-left: auto;
  letter-spacing: 0.3px;
`;

const QuickButton = styled.button`
  width: 100%;
  padding: 12px;
  margin-top: 14px;
  background: ${Colors.yellow};
  color: ${Colors.background};
  border: none;
  border-radius: 6px;
  font-weight: 700;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;
  opacity: 0;
  visibility: hidden;
  transform: translateY(8px);
  text-transform: uppercase;
  letter-spacing: 0.5px;

  &:hover {
    background: ${Colors.gold};
    transform: translateY(0);
  }

  &:focus {
    outline: 3px solid ${Colors.yellow};
    outline-offset: 2px;
  }

  &:focus-visible {
    outline: 3px solid ${Colors.yellow};
    outline-offset: 2px;
    transform: translateY(0);
  }

  &.prod-btn {
    opacity: 0;
    visibility: hidden;
    transform: translateY(8px);
  }
`;

const ProductCard = ({ product, onClick }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isNavigating, setIsNavigating] = useState(false);
  const [isSmall, setIsSmall] = useState(() => (typeof window !== 'undefined' && window.matchMedia ? window.matchMedia(`(max-width: ${Sizes.mediaQueryBreak3})`).matches : false));
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const isFreeProduct = product.isFree || product.price === 0;

  const handleCardClick = () => {
    // Ativar animação de transição
    setIsNavigating(true);
    
    // Scroll suave para o topo
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });

    // Navegar após a transição
    setTimeout(() => {
      navigate(`/produto/${product.id}`);
    }, 400);
  };

  const handleQuickView = (e) => {
    e.stopPropagation();
    
    if (isFreeProduct) {
      // Autorizar download automático para produtos gratuitos
      dispatch(authorizeDownload({
        ebookId: product.id,
        ebookTitle: product.title,
        paymentInfo: { method: 'free' }
      }));
      
      // Fazer download direto do arquivo
      window.location.href = product.downloadUrl;
    } else {
      handleCardClick();
    }
  };

  

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia(`(max-width: ${Sizes.mediaQueryBreak3})`);
    const onChange = (ev) => setIsSmall(ev.matches);
    if (mq.addEventListener) mq.addEventListener('change', onChange);
    else mq.addListener(onChange);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener('change', onChange);
      else mq.removeListener(onChange);
    };
  }, []);

  return (
    <CardContainer 
      onClick={handleCardClick}
      className={isNavigating ? 'navigating' : ''}
      role="button"
      tabIndex="0"
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && !isNavigating) {
          handleCardClick();
        }
      }}
      aria-label={`${product.title}, ${product.category}, ${isFreeProduct ? 'Gratuito' : `R$ ${(product.price / 100).toFixed(2)}`}`}
    >
      <ImageWrapper
        aria-hidden="true"
        role="img"
        style={{
          height: isSmall ? 'auto' : undefined,
          backgroundImage: (!isSmall && product.image) ? `url(${product.image})` : 'none',
          backgroundPosition: (!isSmall && ((isSmall && product.imageFocusMobile) ? product.imageFocusMobile : (product.imageFocus || '50% 30%'))) ,
          backgroundSize: !isSmall ? 'cover' : 'none',
          backgroundRepeat: 'no-repeat',
        }}
      >
        {/* On small screens, render a responsive <img> so it keeps full image without empty bars */}
        {isSmall && product.image ? (
          <img
            src={product.image}
            alt={product.title}
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        ) : (
          !product.image && <div style={{ fontSize: 32 }}>📚</div>
        )}
      </ImageWrapper>

      <Content>
        <Category aria-label={`Categoria: ${product.category}`}>{product.category}</Category>
        <Title>{product.title}</Title>
        <Description>{product.description}</Description>

        {product.reviews && (
          <Rating aria-label={`Avaliação: ${product.rating} de 5 estrelas com ${product.reviews} avaliações`}>
            <span className="stars" aria-hidden="true">★★★★★</span>
            <span>{product.rating}/5</span>
            <span>({product.reviews})</span>
          </Rating>
        )}

        <PriceWrapper>
          {isFreeProduct ? (
            <PriceTag className="prod-price" style={{ color: '#10b981', fontSize: '16px', fontWeight: '800' }}>
              ✓ GRATUITO
            </PriceTag>
          ) : (
            <>
              <PriceTag className="prod-price" aria-label={`Preço: R$ ${(product.price / 100).toFixed(2)}`}>
                R$ {(product.price / 100).toFixed(2)}
              </PriceTag>
              {product.originalPrice && (
                <>
                  <OriginalPrice aria-label={`Preço original: R$ ${(product.originalPrice / 100).toFixed(2)}`}>
                    R$ {(product.originalPrice / 100).toFixed(2)}
                  </OriginalPrice>
                  <Discount aria-label={`Desconto de ${discount}%`}>{discount}%</Discount>
                </>
              )}
            </>
          )}
        </PriceWrapper>

        <QuickButton 
          className="prod-btn" 
          onClick={handleQuickView}
          aria-label={isFreeProduct ? `Baixar ${product.title}` : `Ver detalhes de ${product.title}`}
        >
          {isFreeProduct ? '⬇️ BAIXAR' : 'Ver Detalhes →'}
        </QuickButton>
      </Content>
    </CardContainer>
  );
};

export default ProductCard;
