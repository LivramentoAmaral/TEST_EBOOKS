import React from 'react';
import styled from 'styled-components';
import { Sizes } from '../utils/sizes';
import { Colors } from '../utils/colors';

const EbookCardStyle = styled.div`
  background: rgba(20, 20, 20, 0.5);
  border: 1px solid ${Colors.gold};
  border-radius: 8px;
  overflow: hidden;
  transition: all 0.3s ease;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  height: 100%;

  &:hover {
    border-color: ${Colors.yellow};
    box-shadow: 0 0 6px rgba(255, 193, 13, 0.06);
    transform: translateY(-5px);
  }

  & .ebook-image {
    width: 100%;
    height: 200px;
    background: linear-gradient(135deg, ${Colors.gold} 0%, ${Colors.dark} 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    position: relative;

    & img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    & .placeholder {
      font-size: 40px;
    }
  }

  & .ebook-content {
    padding: 15px;
    display: flex;
    flex-direction: column;
    flex-grow: 1;

    & .ebook-category {
      color: ${Colors.yellow};
      font-size: 10px;
      text-transform: uppercase;
      font-weight: bold;
      margin-bottom: 5px;
      letter-spacing: 1px;
    }

    & .ebook-title {
      color: ${Colors.white};
      font-size: 14px;
      font-weight: 600;
      margin-bottom: 8px;
      line-height: 1.3;
    }

    & .ebook-author {
      color: ${Colors.gold};
      font-size: 11px;
      margin-bottom: 10px;
    }

    & .ebook-description {
      color: ${Colors.gold};
      font-size: 11px;
      line-height: 1.4;
      flex-grow: 1;
      margin-bottom: 10px;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    & .ebook-price {
      font-size: 18px;
      font-weight: bold;
      color: ${Colors.yellow};
      margin-bottom: 10px;
    }
  }

  & .ebook-actions {
    padding: 12px 15px;
    border-top: 1px solid ${Colors.gold};
    display: flex;
    gap: 10px;

    & button {
      flex: 1;
      padding: 8px;
      border: none;
      border-radius: 4px;
      font-weight: bold;
      font-size: 12px;
      cursor: pointer;
      transition: all 0.3s ease;

      &.add-to-cart {
        background: ${Colors.yellow};
        color: ${Colors.dark};

        &:hover {
          background: ${Colors.gold};
          transform: scale(1.02);
        }
      }

      &.view-details {
        background: transparent;
        border: 1px solid ${Colors.gold};
        color: ${Colors.gold};

        &:hover {
          background: rgba(116, 91, 19, 0.2);
          border-color: ${Colors.yellow};
          color: ${Colors.yellow};
        }
      }
    }
  }
`;

const EbookGridStyle = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 20px;
  margin-bottom: 40px;

  @media (max-width: ${Sizes.mediaQueryBreak2}) {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 15px;
  }

  @media (max-width: ${Sizes.mediaQueryBreak1}) {
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 12px;
  }
`;

export const EbookCard = ({ ebook, onAddToCart, onViewDetails }) => {
  const formatPrice = (price) => {
    return `R$ ${(price / 100).toFixed(2).replace('.', ',')}`;
  };

  return (
    <EbookCardStyle onClick={() => onViewDetails?.(ebook)}>
      <div className="ebook-image">
        {ebook.imageUrl ? (
          <img src={ebook.imageUrl} alt={ebook.title} />
        ) : (
          <div className="placeholder">📚</div>
        )}
      </div>

      <div className="ebook-content">
        {ebook.category && <div className="ebook-category">{ebook.category}</div>}
        <div className="ebook-title">{ebook.title}</div>
        {ebook.author && <div className="ebook-author">por {ebook.author}</div>}
        {ebook.description && <div className="ebook-description">{ebook.description}</div>}
        <div className="ebook-price">{formatPrice(ebook.price)}</div>
      </div>

      <div className="ebook-actions" onClick={(e) => e.stopPropagation()}>
        <button className="add-to-cart" onClick={() => onAddToCart(ebook)}>
          🛒 Adicionar
        </button>
        <button className="view-details" onClick={() => onViewDetails?.(ebook)}>
          ℹ️ Info
        </button>
      </div>
    </EbookCardStyle>
  );
};

export const EbookGrid = ({ ebooks, onAddToCart, onViewDetails }) => {
  return (
    <EbookGridStyle>
      {ebooks.map((ebook) => (
        <EbookCard key={ebook.id} ebook={ebook} onAddToCart={onAddToCart} onViewDetails={onViewDetails} />
      ))}
    </EbookGridStyle>
  );
};

export default EbookGrid;
