import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styled from 'styled-components';
import { Sizes } from '../utils/sizes';
import { Colors } from '../utils/colors';
import EbookGrid from '../components/EbookCard';
import { addToCart } from '../redux/slices/cartSlice';

const SectionStyle = styled.section`
  width: 100%;
  padding: 100px 20px;
  background: linear-gradient(135deg, rgba(20, 20, 20, 0.9) 0%, rgba(116, 91, 19, 0.1) 100%);
  position: relative;

  @media (max-width: ${Sizes.mediaQueryBreak1}) {
    padding: 50px 20px;
  }

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 200px;
    background: linear-gradient(90deg, rgba(255, 193, 13, 0.1) 0%, transparent 50%, rgba(255, 193, 13, 0.1) 100%);
    pointer-events: none;
  }
`;

const SectionContent = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
`;

const SectionHeader = styled.header`
  text-align: center;
  margin-bottom: 50px;

  @media (max-width: ${Sizes.mediaQueryBreak1}) {
    margin-bottom: 35px;
  }

  & h2 {
    color: ${Colors.yellow};
    font-size: 48px;
    margin-bottom: 15px;
    font-weight: 700;

    @media (max-width: ${Sizes.mediaQueryBreak2}) {
      font-size: 36px;
    }

    @media (max-width: ${Sizes.mediaQueryBreak1}) {
      font-size: 28px;
    }

    & span {
      color: ${Colors.gold};
    }
  }

  & p {
    color: ${Colors.gold};
    font-size: 16px;
    max-width: 600px;
    margin: 0 auto;
    line-height: 1.6;

    @media (max-width: ${Sizes.mediaQueryBreak1}) {
      font-size: 14px;
    }
  }
`;

const TopBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  flex-wrap: wrap;
  gap: 15px;

  @media (max-width: ${Sizes.mediaQueryBreak1}) {
    flex-direction: column;
  }

  & .filter-controls {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;

    @media (max-width: ${Sizes.mediaQueryBreak1}) {
      width: 100%;

      & button {
        flex: 1;
        min-width: 100px;
      }
    }

    & button {
      background: transparent;
      border: 1px solid ${Colors.gold};
      color: ${Colors.gold};
      padding: 8px 16px;
      border-radius: 4px;
      cursor: pointer;
      font-size: 12px;
      font-weight: 600;
      transition: all 0.3s ease;
      text-transform: uppercase;
      letter-spacing: 0.5px;

      &.active,
      &:hover {
        background: ${Colors.yellow};
        color: ${Colors.dark};
        border-color: ${Colors.yellow};
      }
    }
  }

  & .cart-info {
    display: flex;
    align-items: center;
    gap: 12px;
    background: rgba(255, 193, 13, 0.1);
    padding: 10px 16px;
    border-radius: 6px;
    border: 1px solid ${Colors.gold};

    @media (max-width: ${Sizes.mediaQueryBreak1}) {
      width: 100%;
      justify-content: space-between;
    }

    & .cart-badge {
      background: ${Colors.yellow};
      color: ${Colors.dark};
      width: 24px;
      height: 24px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      font-size: 12px;
    }

    & button {
      background: ${Colors.yellow};
      color: ${Colors.dark};
      border: none;
      padding: 8px 16px;
      border-radius: 4px;
      cursor: pointer;
      font-weight: bold;
      font-size: 12px;
      transition: all 0.3s ease;

      &:hover {
        background: ${Colors.gold};
        transform: scale(1.05);
      }

      &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }

      @media (max-width: ${Sizes.mediaQueryBreak1}) {
        padding: 6px 12px;
        font-size: 11px;
      }
    }
  }
`;

const mockEbooks = [
  {
    id: 'ebook-001',
    title: 'Viola Católica: História e Tradição',
    author: 'Padre João Silva',
    description: 'Uma jornada pela história e importância cultural da viola na tradição católica.',
    price: 3990,
    category: 'História',
  },
  {
    id: 'ebook-002',
    title: 'Técnicas Essenciais da Viola',
    author: 'Mestre Carlos',
    description: 'Aprenda as técnicas fundamentais para tocar viola com maestria.',
    price: 4990,
    category: 'Tutorial',
  },
  {
    id: 'ebook-003',
    title: 'Composições Sagradas para Viola',
    author: 'Frei Antonio',
    description: 'Coletânea de composições sacras transcritas para viola.',
    price: 5990,
    category: 'Música',
  },
  {
    id: 'ebook-004',
    title: 'A Espiritualidade através da Música',
    author: 'Dom Pedro',
    description: 'Reflexões sobre como a música sacra toca o coração e alma.',
    price: 3490,
    category: 'Espiritualidade',
  },
  {
    id: 'ebook-005',
    title: 'Viola: Acordes e Harmonia',
    author: 'Professora Maria',
    description: 'Guia completo de acordes e progressões harmônicas para viola.',
    price: 4490,
    category: 'Tutorial',
  },
  {
    id: 'ebook-006',
    title: 'Repertório Litúrgico da Viola',
    author: 'Monge Benedito',
    description: 'Seleção de músicas litúrgicas com arranjos específicos para viola.',
    price: 5490,
    category: 'Música',
  },
];

const EbooksSection = () => {
  const dispatch = useDispatch();
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  // eslint-disable-next-line no-unused-vars
  const [sortBy, setSortBy] = useState('new');

  const cartItems = useSelector((state) => state.cart?.items || []);
  const categories = ['Todos', ...Array.from(new Set(mockEbooks.map((e) => e.category)))];

  const filteredEbooks = mockEbooks
    .filter((ebook) => selectedCategory === 'Todos' || ebook.category === selectedCategory)
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'new':
        default:
          return 0;
      }
    });

  const handleAddToCart = (ebook) => {
    dispatch(addToCart(ebook));
    alert(`${ebook.title} adicionado ao carrinho!`);
  };

  const handleViewDetails = (ebook) => {
    dispatch(addToCart(ebook));
    if (typeof window !== 'undefined') {
      window.location.href = '/checkout';
    }
  };

  const handleCheckout = () => {
    if (typeof window !== 'undefined') {
      window.location.href = '/checkout';
    }
  };

  return (
    <SectionStyle>
      <SectionContent>
        <SectionHeader>
          <h2>
            Nossa Coleção de <span>eBooks</span>
          </h2>
          <p>
            Explore nossa seleção de eBooks sobre viola católica, técnicas musicais e
            espiritualidade. Todos os títulos disponíveis por um valor acessível.
          </p>
        </SectionHeader>

        <TopBar>
          <div className="filter-controls">
            {categories.map((category) => (
              <button
                key={category}
                className={selectedCategory === category ? 'active' : ''}
                onClick={() => category && setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="cart-info">
            <div>
              <span style={{ color: Colors.white }}>Itens no carrinho:</span>
            </div>
            <div className="cart-badge">{cartItems.length}</div>
            <button onClick={handleCheckout} disabled={cartItems.length === 0}>
              Ir para Checkout →
            </button>
          </div>
        </TopBar>

        <EbookGrid
          ebooks={filteredEbooks}
          onAddToCart={handleAddToCart}
          onViewDetails={handleViewDetails}
        />
      </SectionContent>
    </SectionStyle>
  );
};

export default EbooksSection;
