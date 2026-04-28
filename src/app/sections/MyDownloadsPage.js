import React from 'react';
import styled from 'styled-components';
import EbookDownloadManager from '../components/EbookDownloadManager';
import { Colors } from '../utils/colors';
import { Sizes } from '../utils/sizes';

const PageContainer = styled.div`
  width: 100%;
  min-height: 100vh;
  background: linear-gradient(135deg, ${Colors.background} 0%, ${Colors.surface} 100%);
  padding: 60px 20px 40px;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100px;
    background: linear-gradient(90deg, rgba(255, 215, 0, 0.05) 0%, transparent 50%, rgba(255, 215, 0, 0.05) 100%);
    pointer-events: none;
  }

  @media (max-width: ${Sizes.mediaQueryBreak1}) {
    padding: 40px 20px 30px;
  }
`;

const ContentWrapper = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 50px;

  @media (max-width: ${Sizes.mediaQueryBreak1}) {
    margin-bottom: 35px;
  }
`;

const Title = styled.h1`
  color: ${Colors.yellow};
  font-size: 48px;
  font-weight: 700;
  margin: 0 0 15px 0;
  letter-spacing: -0.5px;

  @media (max-width: ${Sizes.mediaQueryBreak1}) {
    font-size: 32px;
  }

  & span {
    color: ${Colors.gold};
  }
`;

const Subtitle = styled.p`
  color: ${Colors.textSecondary};
  font-size: 16px;
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;

  @media (max-width: ${Sizes.mediaQueryBreak1}) {
    font-size: 14px;
  }
`;

const BackButton = styled.button`
  display: inline-block;
  margin-top: 30px;
  padding: 12px 24px;
  background: transparent;
  border: 2px solid ${Colors.yellow};
  color: ${Colors.yellow};
  border-radius: 8px;
  cursor: pointer;
  font-weight: 700;
  font-size: 14px;
  transition: all 0.3s ease;
  text-transform: uppercase;

  &:hover {
    background: ${Colors.yellow};
    color: ${Colors.background};
    transform: translateY(-2px);
  }

  @media (max-width: ${Sizes.mediaQueryBreak1}) {
    width: 100%;
  }
`;

/**
 * Página para gerenciar downloads de eBooks
 * Acesso: /meus-downloads
 */
export default function MyDownloadsPage() {
  const handleBackToShop = () => {
    window.location.href = '/loja';
  };

  return (
    <PageContainer>
      <ContentWrapper>
        <Header>
          <Title>
            📥 <span>Meus Downloads</span>
          </Title>
          <Subtitle>
            Acesse e baixe seus eBooks comprados. Você tem até 30 dias para fazer o download após a compra.
          </Subtitle>
        </Header>

        {/* Componente de gerenciamento de downloads */}
        <EbookDownloadManager />

        {/* Botão para voltar à loja */}
        <div style={{ textAlign: 'center' }}>
          <BackButton onClick={handleBackToShop}>
            ← Voltar à Loja
          </BackButton>
        </div>
      </ContentWrapper>
    </PageContainer>
  );
}
