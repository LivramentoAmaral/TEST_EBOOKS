import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styled from 'styled-components';
import { Sizes } from '../utils/sizes';
import { Colors } from '../utils/colors';
import { loadPurchasedEbooks } from '../redux/slices/ebookAccessSlice';

const LibraryContainerStyle = styled.section`
  width: 100%;
  min-height: 60vh;
  background: linear-gradient(135deg, rgba(20, 20, 20, 0.95) 0%, rgba(116, 91, 19, 0.1) 100%);
  padding: 50px 20px;
  position: relative;

  @media (max-width: ${Sizes.mediaQueryBreak1}) {
    padding: 30px 20px;
  }
`;

const LibraryContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const LibraryHeader = styled.header`
  text-align: center;
  margin-bottom: 40px;

  & h2 {
    color: ${Colors.yellow};
    font-size: 42px;
    margin-bottom: 10px;

    @media (max-width: ${Sizes.mediaQueryBreak1}) {
      font-size: 28px;
    }
  }

  & p {
    color: ${Colors.gold};
    font-size: 16px;

    @media (max-width: ${Sizes.mediaQueryBreak1}) {
      font-size: 14px;
    }
  }
`;

const EbooksGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 25px;
  margin-bottom: 30px;

  @media (max-width: ${Sizes.mediaQueryBreak1}) {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 15px;
  }
`;

const EbookCard = styled.div`
  background: rgba(255, 193, 13, 0.05);
  border: 2px solid ${Colors.gold};
  border-radius: 8px;
  padding: 20px;
  text-align: center;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, transparent, ${Colors.yellow}, transparent);
  }

  &:hover {
    background: rgba(255, 193, 13, 0.06);
    box-shadow: 0 6px 12px rgba(255, 193, 13, 0.06);
    transform: translateY(-5px);
  }

  & .ebook-icon {
    font-size: 48px;
    margin-bottom: 15px;
  }

  & .ebook-title {
    color: ${Colors.yellow};
    font-size: 16px;
    font-weight: 600;
    margin-bottom: 8px;
    word-break: break-word;

    @media (max-width: ${Sizes.mediaQueryBreak1}) {
      font-size: 14px;
    }
  }

  & .ebook-price {
    color: ${Colors.gold};
    font-size: 14px;
    margin-bottom: 12px;
  }

  & .purchase-date {
    color: rgba(255, 193, 13, 0.35);
    font-size: 12px;
    margin-bottom: 15px;
  }

  & .access-badge {
    display: inline-block;
    background: rgba(34, 197, 94, 0.2);
    border: 1px solid #22c55e;
    color: #22c55e;
    padding: 6px 12px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 600;
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 60px 20px;

  & .empty-icon {
    font-size: 64px;
    margin-bottom: 20px;
    opacity: 0.5;
  }

  & h3 {
    color: ${Colors.yellow};
    font-size: 24px;
    margin-bottom: 10px;

    @media (max-width: ${Sizes.mediaQueryBreak1}) {
      font-size: 18px;
    }
  }

  & p {
    color: ${Colors.gold};
    font-size: 16px;
    margin-bottom: 25px;

    @media (max-width: ${Sizes.mediaQueryBreak1}) {
      font-size: 14px;
    }
  }

  & a {
    display: inline-block;
    background: ${Colors.yellow};
    color: ${Colors.dark};
    padding: 12px 30px;
    border-radius: 6px;
    text-decoration: none;
    font-weight: 600;
    transition: all 0.3s ease;

    &:hover {
      background: ${Colors.gold};
      transform: scale(1.05);
    }
  }
`;

const StatsBar = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
  margin-bottom: 30px;

  & .stat-item {
  background: rgba(255, 193, 13, 0.04);
    border: 1px solid ${Colors.gold};
    border-radius: 6px;
    padding: 15px;
    text-align: center;

    & .stat-label {
      color: ${Colors.gold};
      font-size: 12px;
      text-transform: uppercase;
      margin-bottom: 8px;
    }

    & .stat-value {
      color: ${Colors.yellow};
      font-size: 28px;
      font-weight: 700;

      @media (max-width: ${Sizes.mediaQueryBreak1}) {
        font-size: 24px;
      }
    }
  }
`;

const MyEbooksLibrary = () => {
  const dispatch = useDispatch();
  const { purchasedEbooks, stats } = useSelector((state) => state.ebookAccess);

  useEffect(() => {
    // Carregar eBooks comprados ao montar o componente
    dispatch(loadPurchasedEbooks());
  }, [dispatch]);

  const hasEbooks = purchasedEbooks && purchasedEbooks.length > 0;

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(price);
  };

  return (
    <LibraryContainerStyle>
      <LibraryContent>
        <LibraryHeader>
          <h2>📚 Minha Biblioteca</h2>
          <p>Acesse todos os seus eBooks comprados</p>
        </LibraryHeader>

        {hasEbooks && (
          <StatsBar>
            <div className="stat-item">
              <div className="stat-label">eBooks Comprados</div>
              <div className="stat-value">{stats.totalEbooksAccess}</div>
            </div>
            <div className="stat-item">
              <div className="stat-label">Valor Total Investido</div>
              <div className="stat-value">{formatPrice(stats.totalSpent)}</div>
            </div>
          </StatsBar>
        )}

        {hasEbooks ? (
          <EbooksGrid>
            {purchasedEbooks.map((ebook) => (
              <EbookCard key={ebook.ebookId}>
                <div className="ebook-icon">📖</div>
                <div className="ebook-title">{ebook.titulo}</div>
                <div className="ebook-price">{formatPrice(ebook.preco)}</div>
                <div className="purchase-date">
                  Comprado em {formatDate(ebook.purchasedAt)}
                </div>
                <div className="access-badge">✓ Acesso Liberado</div>
              </EbookCard>
            ))}
          </EbooksGrid>
        ) : (
          <EmptyState>
            <div className="empty-icon">🛍️</div>
            <h3>Sua biblioteca está vazia</h3>
            <p>Você ainda não tem eBooks comprados.</p>
            <a href="/">← Voltar à loja</a>
          </EmptyState>
        )}
      </LibraryContent>
    </LibraryContainerStyle>
  );
};

export default MyEbooksLibrary;
