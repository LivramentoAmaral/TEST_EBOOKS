import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Sizes } from '../utils/sizes';
import { Colors } from '../utils/colors';
import { secureEbookStorage } from '../services/secureEbookStorage';

const ProtectedContainerStyle = styled.div`
  width: 100%;
  padding: 30px 20px;
  background: linear-gradient(135deg, rgba(20, 20, 20, 0.95) 0%, rgba(116, 91, 19, 0.1) 100%);
  border: 2px solid ${Colors.gold};
  border-radius: 8px;
  position: relative;

  @media (max-width: ${Sizes.mediaQueryBreak1}) {
    padding: 20px;
  }

  &::before {
    content: '🔒';
    position: absolute;
    top: 10px;
    right: 15px;
    font-size: 24px;
    opacity: 0.3;
  }
`;

const AccessHeader = styled.div`
  margin-bottom: 20px;

  & h3 {
    color: ${Colors.yellow};
    font-size: 20px;
    margin-bottom: 8px;

    @media (max-width: ${Sizes.mediaQueryBreak1}) {
      font-size: 16px;
    }
  }

  & p {
    color: ${Colors.gold};
    font-size: 14px;
    line-height: 1.5;
  }
`;

const AccessForm = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;

  & .form-group {
    display: flex;
    flex-direction: column;
    gap: 8px;

    & label {
      color: ${Colors.white};
      font-size: 13px;
      font-weight: 600;
      text-transform: uppercase;
    }

    & input {
      padding: 12px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid ${Colors.gold};
      border-radius: 6px;
      color: ${Colors.white};
      font-size: 14px;
      transition: all 0.3s ease;

      &:focus {
        outline: none;
        background: rgba(255, 255, 255, 0.02);
        box-shadow: none;
        border-color: rgba(255, 193, 13, 0.14);
      }

      &::placeholder {
        color: rgba(255, 193, 13, 0.5);
      }
    }
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 15px;

  @media (max-width: ${Sizes.mediaQueryBreak1}) {
    flex-direction: column;
  }

  & button {
    flex: 1;
    padding: 12px;
    border: none;
    border-radius: 6px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    font-size: 14px;
  }

  & .btn-primary {
    background: ${Colors.yellow};
    color: ${Colors.dark};

    &:hover {
      background: ${Colors.gold};
      transform: scale(1.02);
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

    & .btn-secondary {
    background: rgba(255, 193, 13, 0.04);
    color: ${Colors.yellow};
    border: 1px solid ${Colors.gold};

    &:hover {
      background: rgba(255, 193, 13, 0.08);
    }
  }
`;

const StatusBox = styled.div`
  padding: 15px;
  border-radius: 6px;
  margin-top: 15px;
  font-size: 13px;
  text-align: center;

  &.success {
    background: rgba(34, 197, 94, 0.1);
    border: 1px solid #22c55e;
    color: #22c55e;
  }

  &.error {
    background: rgba(239, 68, 68, 0.1);
    border: 1px solid #ef4444;
    color: #ef4444;
  }

  &.info {
    background: rgba(59, 130, 246, 0.1);
    border: 1px solid #3b82f6;
    color: #3b82f6;
  }
`;

const SuccessContent = styled.div`
  padding: 20px;
  background: rgba(34, 197, 94, 0.1);
  border: 1px solid #22c55e;
  border-radius: 6px;
  color: #22c55e;
  text-align: center;

  & h4 {
    color: #22c55e;
    margin-bottom: 10px;
  }

  & .token-display {
    background: rgba(0, 0, 0, 0.3);
    padding: 10px;
    border-radius: 4px;
    font-size: 11px;
    word-break: break-all;
    margin: 10px 0;
    font-family: monospace;
  }

  & button {
    margin-top: 10px;
    padding: 8px 16px;
    background: #22c55e;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-weight: 600;
    transition: all 0.3s ease;

    &:hover {
      background: #16a34a;
    }
  }
`;

/**
 * Componente de Proteção de Acesso a eBooks
 * Valida e gerencia acesso seguro aos eBooks armazenados
 */
const SecureEbookProtection = ({
  ebookId,
  userId,
  onAccessGranted,
  onAccessDenied,
  children,
}) => {
  const [mode, setMode] = useState('access'); // 'access' ou 'verify'
  const [accessToken, setAccessToken] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [status, setStatus] = useState(null);
  const [isAccessGranted, setIsAccessGranted] = useState(false);

  // Verificar acesso ao montar
  useEffect(() => {
    const savedToken = localStorage.getItem(`ebook_token_${ebookId}_${userId}`);
    if (savedToken) {
      verifyAccess(savedToken);
    }
  }, [ebookId, userId]);

  /**
   * Verifica o token de acesso
   */
  const verifyAccess = (token) => {
    setIsVerifying(true);
    setStatus(null);

    const isValid = secureEbookStorage.validateAccessToken(token, ebookId, userId);

    if (isValid) {
      setIsAccessGranted(true);
      setStatus({
        type: 'success',
        message: '✅ Acesso verificado com sucesso!',
      });
      setAccessToken(token);
      localStorage.setItem(`ebook_token_${ebookId}_${userId}`, token);
      
      if (onAccessGranted) {
        onAccessGranted({ ebookId, userId, accessToken: token });
      }
    } else {
      setIsAccessGranted(false);
      setStatus({
        type: 'error',
        message: '❌ Token inválido ou expirado. Acesso negado.',
      });
      localStorage.removeItem(`ebook_token_${ebookId}_${userId}`);
      
      if (onAccessDenied) {
        onAccessDenied({ ebookId, userId });
      }
    }

    setIsVerifying(false);
  };

  /**
   * Manipula envio do formulário
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!accessToken.trim()) {
      setStatus({
        type: 'error',
        message: '❌ Por favor, insira o token de acesso.',
      });
      return;
    }

    verifyAccess(accessToken);
  };

  /**
   * Copia token para clipboard
   */
  const copyToken = (text) => {
    navigator.clipboard.writeText(text);
    setStatus({
      type: 'success',
      message: '✅ Token copiado para a área de transferência!',
    });
  };

  /**
   * Reseta o acesso
   */
  const resetAccess = () => {
    setIsAccessGranted(false);
    setAccessToken('');
    setStatus(null);
    localStorage.removeItem(`ebook_token_${ebookId}_${userId}`);
  };

  // Se acesso foi concedido, mostrar conteúdo protegido
  if (isAccessGranted) {
    return (
      <ProtectedContainerStyle>
        <AccessHeader>
          <h3>✅ Acesso Liberado</h3>
          <p>Você tem acesso a este eBook. Aproveite a leitura!</p>
        </AccessHeader>

        <SuccessContent>
          <h4>🔓 Conteúdo Protegido Desbloqueado</h4>
          <p>Seu token de acesso está ativo:</p>
          <div className="token-display">{accessToken}</div>
          <button onClick={() => copyToken(accessToken)}>
            📋 Copiar Token
          </button>
          <button 
            onClick={resetAccess}
            style={{
              marginLeft: '10px',
              background: '#ef4444',
            }}
          >
            🔒 Bloquear Acesso
          </button>
        </SuccessContent>

        <div style={{ marginTop: '20px' }}>
          {children}
        </div>
      </ProtectedContainerStyle>
    );
  }

  // Formulário de autenticação
  return (
    <ProtectedContainerStyle>
      <AccessHeader>
        <h3>🔐 Acesso Protegido</h3>
        <p>Este eBook está protegido. Insira seu token de acesso para continuar.</p>
      </AccessHeader>

      <AccessForm>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="accessToken">Token de Acesso</label>
            <input
              id="accessToken"
              type="password"
              placeholder="Cole seu token de acesso aqui"
              value={accessToken}
              onChange={(e) => setAccessToken(e.target.value)}
              disabled={isVerifying}
            />
          </div>

          <ButtonGroup>
            <button
              type="submit"
              className="btn-primary"
              disabled={isVerifying}
            >
              {isVerifying ? '⏳ Verificando...' : '🔓 Verificar Acesso'}
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setAccessToken('')}
              disabled={isVerifying}
            >
              🗑️ Limpar
            </button>
          </ButtonGroup>

          {status && (
            <StatusBox className={status.type}>
              {status.message}
            </StatusBox>
          )}
        </form>
      </AccessForm>

      <div style={{ marginTop: '20px', padding: '15px', background: 'rgba(255, 193, 13, 0.05)', borderRadius: '6px' }}>
        <p style={{ color: Colors.gold, fontSize: '12px', margin: '0' }}>
          💡 <strong>Dica:</strong> Seu token foi enviado por email ou gerado quando você comprou o eBook. Verifique sua caixa de entrada.
        </p>
      </div>
    </ProtectedContainerStyle>
  );
};

export default SecureEbookProtection;
