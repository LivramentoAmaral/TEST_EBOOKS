import React, { useState, useEffect, useCallback } from 'react';
import styled from 'styled-components';
import { useDispatch, useSelector } from 'react-redux';
import { Colors } from '../utils/colors';
import { ebookDownloadService } from '../services/ebookDownloadService';
import { getEbookPdfInfo } from '../utils/ebookPdfMapping';
import { updateDownloadStats, loadAuthorizedDownloads } from '../redux/slices/ebookDownloadSlice';

const DownloadContainer = styled.div`
  width: 100%;
  max-width: 600px;
  margin: 20px auto;
  padding: 20px;
  background: linear-gradient(135deg, ${Colors.surface} 0%, ${Colors.surfaceLight} 100%);
  border-radius: 12px;
  border: 2px solid ${Colors.gold};
`;

const Title = styled.h2`
  color: ${Colors.yellow};
  font-size: 24px;
  margin: 0 0 20px 0;
  text-align: center;
  font-weight: 700;
`;

const Section = styled.div`
  margin-bottom: 20px;
`;

const SectionTitle = styled.h3`
  color: ${Colors.textPrimary};
  font-size: 16px;
  margin: 0 0 12px 0;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 8px;

  &::before {
    content: '${(props) => props.icon}';
    font-size: 20px;
  }
`;

const EbookGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 12px;
`;

const EbookCard = styled.div`
  padding: 12px;
  background: ${Colors.background};
  border: 1px solid ${Colors.gold};
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;

  &:hover {
    transform: translateY(-2px);
    border-color: ${Colors.yellow};
    box-shadow: 0 4px 12px rgba(255, 215, 0, 0.2);
  }

  &.expired {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const EbookTitle = styled.h4`
  color: ${Colors.textPrimary};
  font-size: 14px;
  margin: 0 0 8px 0;
  font-weight: 600;
`;

const EbookInfo = styled.p`
  color: ${Colors.textSecondary};
  font-size: 12px;
  margin: 4px 0;
`;

const DownloadButton = styled.button`
  background: ${(props) => (props.disabled ? Colors.textTertiary : Colors.yellow)};
  color: ${Colors.background};
  border: none;
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
  cursor: ${(props) => (props.disabled ? 'not-allowed' : 'pointer')};
  transition: all 0.3s;
  margin-top: auto;
  text-transform: uppercase;

  &:hover:not(:disabled) {
    background: ${Colors.gold};
    transform: scale(1.05);
  }

  &:disabled {
    opacity: 0.6;
  }
`;

const StatusBox = styled.div`
  padding: 12px;
  background: ${(props) => {
    if (props.type === 'success') return 'rgba(76, 175, 80, 0.1)';
    if (props.type === 'error') return 'rgba(244, 67, 54, 0.1)';
    if (props.type === 'warning') return 'rgba(255, 193, 7, 0.1)';
    return 'rgba(33, 150, 243, 0.1)';
  }};
  border-left: 4px solid
    ${(props) => {
      if (props.type === 'success') return '#4CAF50';
      if (props.type === 'error') return '#F44336';
      if (props.type === 'warning') return '#FFC107';
      return '#2196F3';
    }};
  border-radius: 4px;
  margin: 10px 0;
  color: ${(props) => {
    if (props.type === 'success') return '#4CAF50';
    if (props.type === 'error') return '#F44336';
    if (props.type === 'warning') return '#FFC107';
    return '#2196F3';
  }};
  font-size: 13px;
  font-weight: 500;
`;

const StatsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 10px;
  margin-bottom: 20px;
`;

const StatBox = styled.div`
  padding: 12px;
  background: ${Colors.background};
  border: 1px solid ${Colors.gold};
  border-radius: 6px;
  text-align: center;

  & .label {
    color: ${Colors.textSecondary};
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    margin: 0 0 4px 0;
  }

  & .value {
    color: ${Colors.yellow};
    font-size: 18px;
    font-weight: 700;
    margin: 0;
  }
`;

/**
 * Componente para gerenciar downloads de eBooks após pagamento
 */
export default function EbookDownloadManager() {
  const dispatch = useDispatch();
  const { authorizedDownloads, downloadStats } = useSelector((state) => state.ebookDownload);
  const [loading, setLoading] = useState(false);
  const [downloadingId, setDownloadingId] = useState(null);
  const [message, setMessage] = useState(null);

  const refreshDownloads = useCallback(() => {
    setLoading(true);
    try {
      dispatch(loadAuthorizedDownloads());
      dispatch(updateDownloadStats());
    } finally {
      setLoading(false);
    }
  }, [dispatch]);

  // Carregar dados ao montar componente
  useEffect(() => {
    // Limpar localStorage antes de carregar se necessário
    console.log('📦 Carregando dados de downloads...');
    refreshDownloads();
  }, [refreshDownloads]);

  const handleDownload = (ebookId, ebookTitle) => {
    setDownloadingId(ebookId);
    
    try {
      console.log(`🔽 Iniciando download: ${ebookTitle} (${ebookId})`);
      const result = ebookDownloadService.downloadEbook(ebookId, ebookTitle);

      if (result.success) {
        console.log('✅ Download iniciado com sucesso:', result);
        setMessage({ type: 'success', text: result.message });
        setTimeout(() => {
          dispatch(updateDownloadStats());
          setMessage(null);
        }, 3000);
      } else {
        console.error('❌ Erro ao fazer download:', result.message);
        setMessage({ type: 'error', text: result.message });
        // Manter erro visível por mais tempo
        setTimeout(() => {
          setMessage(null);
        }, 5000);
      }
    } catch (error) {
      console.error('💥 Exceção ao fazer download:', error);
      setMessage({ 
        type: 'error', 
        text: `❌ Erro inesperado: ${error.message || 'Não foi possível fazer o download'}` 
      });
      setTimeout(() => {
        setMessage(null);
      }, 5000);
    }

    setDownloadingId(null);
  };

  const getDownloadInfo = (ebookId) => {
    return ebookDownloadService.getDownloadInfo(ebookId);
  };

  const isExpired = (expiresAt) => {
    return new Date(expiresAt) < new Date();
  };

  return (
    <DownloadContainer>
      <Title>📥 Centro de Downloads</Title>

      {message && (
        <StatusBox type={message.type}>
          {message.text}
        </StatusBox>
      )}

      {/* Estatísticas */}
      <Section>
        <SectionTitle icon="📊">Estatísticas</SectionTitle>
        <StatsContainer>
          <StatBox>
            <div className="label">Autorizados</div>
            <div className="value">{downloadStats.totalAuthorized}</div>
          </StatBox>
          <StatBox>
            <div className="label">Ativos</div>
            <div className="value">{downloadStats.totalActive}</div>
          </StatBox>
          <StatBox>
            <div className="label">Expirados</div>
            <div className="value">{downloadStats.totalExpired}</div>
          </StatBox>
          <StatBox>
            <div className="label">Downloads</div>
            <div className="value">{downloadStats.totalDownloads}</div>
          </StatBox>
        </StatsContainer>
      </Section>

      {/* eBooks Disponíveis para Download */}
      <Section>
        <SectionTitle icon="📚">eBooks Disponíveis</SectionTitle>

        {authorizedDownloads.length === 0 ? (
          <StatusBox type="info">
            ℹ️ Nenhum eBook disponível para download. Realize uma compra para acessar seus eBooks!
          </StatusBox>
        ) : (
          <EbookGrid>
            {authorizedDownloads.map((ebook) => {
              const info = getDownloadInfo(ebook.ebookId);
              const pdfInfo = getEbookPdfInfo(ebook.ebookId);
              const expired = isExpired(ebook.expiresAt);

              return (
                <EbookCard key={ebook.ebookId} className={expired ? 'expired' : ''}>
                  <EbookTitle>{pdfInfo?.title || ebook.ebookTitle}</EbookTitle>
                  <EbookInfo>
                    ⏰ {new Date(ebook.expiresAt).toLocaleDateString('pt-BR')}
                  </EbookInfo>

                  {expired && (
                    <EbookInfo style={{ color: '#F44336', fontWeight: 'bold' }}>
                      ❌ Expirado
                    </EbookInfo>
                  )}

                  <DownloadButton
                    disabled={expired || downloadingId === ebook.ebookId || info.downloadCount >= info.maxDownloads}
                    onClick={() => handleDownload(ebook.ebookId, ebook.ebookTitle)}
                  >
                    {downloadingId === ebook.ebookId ? '⏳ Baixando...' : '📥 Baixar'}
                  </DownloadButton>
                </EbookCard>
              );
            })}
          </EbookGrid>
        )}
      </Section>

      {/* Botão de Refresh */}
      <Section>
        <button
          onClick={refreshDownloads}
          disabled={loading}
          style={{
            width: '100%',
            padding: '10px',
            background: Colors.gold,
            color: Colors.background,
            border: 'none',
            borderRadius: '6px',
            cursor: loading ? 'not-allowed' : 'pointer',
            fontWeight: 'bold',
            fontSize: '14px',
          }}
        >
          {loading ? '⏳ Atualizando...' : '🔄 Atualizar'}
        </button>
      </Section>
    </DownloadContainer>
  );
}
