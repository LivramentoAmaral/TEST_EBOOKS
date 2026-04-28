import React, { useState, forwardRef } from 'react';
import styled from 'styled-components';
import { QRCodeSVG } from 'qrcode.react';
import { Sizes } from '../utils/sizes';
import { Colors } from '../utils/colors';

const PaymentOptionsStyle = styled.div`
  box-sizing: border-box;
  width: 100%;

  & .payment-methods {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 15px;
    margin-bottom: 20px;

    @media (max-width: ${Sizes.mediaQueryBreak1}) {
      grid-template-columns: 1fr;
    }
  }

  & .payment-method {
    padding: 20px;
    border: 2px solid ${Colors.gold};
    border-radius: 8px;
    background: rgba(20, 20, 20, 0.5);
    cursor: pointer;
    transition: all 0.3s ease;
    position: relative;

    &:hover {
      /* hover mais sutil: apenas escurece levemente, sem brilho */
      background: rgba(255, 193, 13, 0.04);
      box-shadow: none;
      border-color: rgba(255, 193, 13, 0.15);
    }

    &.active {
      /* estado ativo menos brilhante */
      background: rgba(255, 193, 13, 0.06);
      box-shadow: none;
      border-color: ${Colors.yellow};

      & .method-header {
        color: ${Colors.yellow};
      }
    }

    & .method-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 10px;
      color: ${Colors.white};
      font-weight: 500;
      transition: color 0.3s ease;

      & .icon {
        font-size: 24px;
      }
    }

    & .method-badge {
      position: absolute;
      top: -10px;
      right: 20px;
      background: ${Colors.yellow};
      color: ${Colors.dark};
      padding: 4px 12px;
      border-radius: 20px;
      font-size: 11px;
      font-weight: bold;
    }

    & .method-description {
      color: ${Colors.gold};
      font-size: 12px;
      line-height: 1.4;
    }
  }

  & .payment-form {
    background: rgba(20, 20, 20, 0.5);
    border: 1px solid ${Colors.gold};
    border-radius: 8px;
    padding: 25px;
    margin-bottom: 20px;

    @media (max-width: ${Sizes.mediaQueryBreak1}) {
      padding: 18px;
    }

    & h4 {
      color: ${Colors.yellow};
      font-size: 16px;
      margin-bottom: 20px;
      display: flex;
      align-items: center;
      gap: 8px;
    }
  }

  & .form-group {
    margin-bottom: 15px;

    & label {
      display: block;
      color: ${Colors.white};
      font-size: 12px;
      font-weight: 500;
      margin-bottom: 6px;
      text-transform: uppercase;
    }

    & input,
    & select {
      width: 100%;
      padding: 14px 16px;
      background: rgba(255, 255, 255, 0.05);
      border: 2px solid ${Colors.gold};
      border-radius: 6px;
      color: ${Colors.white};
      font-size: 15px;
      font-weight: 500;
      transition: all 0.3s ease;
      min-height: 48px;
      appearance: none;
      cursor: pointer;
      position: relative;
      z-index: 10;

      &:focus {
        outline: none;
        background: rgba(255, 255, 255, 0.08);
        border-color: ${Colors.yellow};
        box-shadow: 0 0 8px rgba(255, 215, 0, 0.2);
      }

      &:hover {
        border-color: rgba(255, 215, 0, 0.6);
      }

      &::placeholder {
        color: ${Colors.gold};
      }
    }

    & select option {
      background: ${Colors.dark};
      color: ${Colors.white};
      padding: 12px;
      font-size: 14px;
    }

    /* Adicionar seta customizada ao select */
    & select {
      background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23ffd700' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
      background-repeat: no-repeat;
      background-position: right 12px center;
      background-size: 20px;
      padding-right: 40px;
    }

    & input[type='checkbox'],
    & input[type='radio'] {
      width: auto;
      margin-right: 8px;
      cursor: pointer;
    }
  }

  & .form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 15px;

    @media (max-width: ${Sizes.mediaQueryBreak1}) {
      grid-template-columns: 1fr;
    }
  }

  & .qr-code-container {
    box-sizing: border-box;
    text-align: center;
    padding: 22px;
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid ${Colors.gold};
    border-radius: 8px;
    margin: 14px 0;
    max-width: 100%;
    overflow: hidden;

    & .qr-code-title {
      color: ${Colors.yellow};
      font-size: 14px;
      font-weight: bold;
      margin-bottom: 12px;
    }

    & img {
      display: block;
      margin: 0 auto;
      max-width: 260px;
      width: 100%;
      height: auto;
      border: 2px solid ${Colors.gold};
      border-radius: 8px;
      padding: 6px;
      background: white;
    }

    /* SVG do QR code (QRCodeSVG) */
    & .qr-svg {
      display: block;
      margin: 0 auto;
      max-width: 180px;
      width: 100%;
      height: auto;
      border: 2px solid ${Colors.gold};
      border-radius: 8px;
      padding: 6px;
      background: white;
    }

    @media (max-width: ${Sizes.mediaQueryBreak1}) {
      padding: 12px;
      & img { max-width: 220px; }
    }

    & .copy-code {
      margin-top: 15px;

      & .code-label {
        color: ${Colors.gold};
        font-size: 11px;
        margin-bottom: 8px;
      }

      & .code-box {
        display: flex;
        gap: 8px;
        align-items: center;

        & input {
          flex: 1;
          padding: 10px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid ${Colors.gold};
          border-radius: 6px;
          color: ${Colors.white};
          font-size: 11px;
          word-break: break-all;
          font-family: monospace;
        }

        & button {
          padding: 10px 16px;
          background: ${Colors.yellow};
          color: ${Colors.dark};
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-weight: bold;
          font-size: 12px;
          transition: all 0.3s ease;

          &:hover {
            background: ${Colors.gold};
          }
        }
      }
    }
  }

  & .payment-status {
    margin-top: 20px;
    padding: 15px;
    border-radius: 6px;
    font-size: 13px;
    text-align: center;

    &.loading {
      background: rgba(59, 130, 246, 0.1);
      border: 1px solid #3b82f6;
      color: #3b82f6;
    }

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
  }
`;

export const PaymentOptions = forwardRef(({
  onPixSelect,
  onCardSelect,
  onPaymentConfirm,
  isProcessing = false,
  qrCode = null,
  pixCopiaECola = null,
  paymentTxid = null,
  onCancelPayment = () => {},
  cartTotal = 0,
}, ref) => {
  const [selectedMethod, setSelectedMethod] = useState(null);
  const [pixData, setPixData] = useState({
    name: '',
    email: '',
    cpf: '',
  });
  const [cardData, setCardData] = useState({
    cardholderName: '',
    email: '',
    cpf: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardBrand: 'visa',
    installments: 1,
    phoneNumber: '',
  });

  const handlePixSelect = () => {
    setSelectedMethod('pix');
    onPixSelect();
  };

  const handleCardSelect = () => {
    setSelectedMethod('credit_card');
    onCardSelect();
  };

  const handlePixPayment = async () => {
    if (!pixData.name || !pixData.email || !pixData.cpf) {
      alert('Preencha todos os campos');
      return;
    }
    // Passar os dados com a estrutura esperada
    onPaymentConfirm('pix', {
      name: pixData.name,
      email: pixData.email,
      cpf: pixData.cpf,
      pixData, // Manter referência ao objeto completo também
    });
  };

  const handleCardPayment = async () => {
    if (
      !cardData.cardholderName ||
      !cardData.email ||
      !cardData.cpf ||
      !cardData.cardNumber ||
      !cardData.expiryDate ||
      !cardData.cvv
    ) {
      alert('Preencha todos os dados do cartão');
      return;
    }
    
    // Remover formatação do CPF antes de enviar (manter apenas números)
    const cleanCPF = cardData.cpf.replace(/\D/g, '');
    
    // Remover espaços do número do cartão
    const cleanCardNumber = cardData.cardNumber.replace(/\s/g, '');
    
    console.log('💳 [PaymentOptions] Enviando dados do cartão:');
    console.log('  - cardholderName:', cardData.cardholderName);
    console.log('  - email:', cardData.email);
    console.log('  - cpf (limpo):', cleanCPF);
    console.log('  - cardBrand:', cardData.cardBrand);
    console.log('  - installments:', cardData.installments);
    console.log('  - phoneNumber:', cardData.phoneNumber);
    
    onPaymentConfirm('credit_card', {
      ...cardData,
      cpf: cleanCPF,
      cardNumber: cleanCardNumber,
    });
  };

  const formatCPF = (value) => {
    if (!value) return '';
    const cleaned = value.replace(/\D/g, '');
    return cleaned
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d{1,2})$/, '$1-$2')
      .substring(0, 14);
  };

  const formatCardNumber = (value) => {
    if (!value) return '';
    return value.replace(/\D/g, '').replace(/(\d{4})/g, '$1 ').trim();
  };

  /**
   * Detecta a bandeira do cartão baseado no número
   * Retorna 'visa', 'mastercard', 'amex', 'discover', 'jcb', 'diners'
   */
  const detectCardBrand = (cardNumber) => {
    if (!cardNumber) return 'visa';
    
    const cleaned = cardNumber.replace(/\D/g, '');
    const firstDigit = cleaned.charAt(0);
    const firstTwoDigits = cleaned.substring(0, 2);
    const firstThreeDigits = cleaned.substring(0, 3);
    
    // Visa: começa com 4
    if (firstDigit === '4') return 'visa';
    
    // Mastercard: começa com 5 (51-55) ou 2 (2221-2720)
    if (firstDigit === '5' && /^5[1-5]/.test(cleaned)) return 'mastercard';
    if (/^2[2-7]/.test(cleaned)) return 'mastercard';
    
    // American Express: começa com 34 ou 37
    if (firstTwoDigits === '34' || firstTwoDigits === '37') return 'amex';
    
    // Discover: começa com 6 (6011, 622126-622925, 644, 645, 646, 647, 648, 649, 65)
    if (firstDigit === '6') {
      if (/^6(?:011|5)/.test(cleaned)) return 'discover';
      if (firstThreeDigits === '644' || firstThreeDigits === '645' || 
          firstThreeDigits === '646' || firstThreeDigits === '647' ||
          firstThreeDigits === '648' || firstThreeDigits === '649') return 'discover';
    }
    
    // JCB: começa com 3528-3589
    if (firstThreeDigits >= '352' && firstThreeDigits <= '358') return 'jcb';
    
    // Diners: começa com 36, 38 ou 300-305
    if (firstTwoDigits === '36' || firstTwoDigits === '38') return 'diners';
    if (/^30[0-5]/.test(cleaned)) return 'diners';
    
    // Padrão: retorna visa
    return 'visa';
  };

  const formatExpiryDate = (value) => {
    if (!value) return '';
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length >= 2) {
      return `${cleaned.substring(0, 2)}/${cleaned.substring(2, 4)}`;
    }
    return cleaned;
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert('Código PIX copiado!');
  };
  // handleCancelClick removido: cancelar agora é feito com o botão Voltar do fluxo

  return (
    <PaymentOptionsStyle ref={ref}>
      <div className="payment-methods">
        <div
          className={`payment-method ${selectedMethod === 'pix' ? 'active' : ''}`}
          onClick={handlePixSelect}
        >
          <div className="method-badge">Recomendado</div>
          <div className="method-header">
            <i className="icon fa-brands fa-pix"></i>
            <span>PIX</span>
          </div>
          <div className="method-description">
            Pagamento instantâneo via PIX. Rápido e seguro.
          </div>
        </div>

        <div
          className={`payment-method ${selectedMethod === 'credit_card' ? 'active' : ''}`}
          onClick={handleCardSelect}
        >
          <div className="method-header">
            <i className="icon fa-solid fa-credit-card"></i>
            <span>Cartão de Crédito</span>
          </div>
          <div className="method-description">
            Parcelado em até 12x.
          </div>
        </div>
      </div>

      {selectedMethod === 'pix' && (
        <div className="payment-form">
          <h4><i className="fa-brands fa-pix"></i> Dados para Pagamento PIX</h4>

          <div className="form-group">
            <label>Nome Completo</label>
            <input
              type="text"
              placeholder="Digite seu nome completo"
              value={pixData.name}
              onChange={(e) => setPixData({ ...pixData, name: e.target.value })}
              disabled={isProcessing}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                placeholder="seu.email@example.com"
                value={pixData.email}
                onChange={(e) => setPixData({ ...pixData, email: e.target.value })}
                disabled={isProcessing}
              />
            </div>

            <div className="form-group">
              <label>CPF</label>
              <input
                type="text"
                placeholder="000.000.000-00"
                inputMode="numeric"
                pattern="\d*"
                value={formatCPF(pixData.cpf)}
                onChange={(e) => setPixData({ ...pixData, cpf: e.target.value.replace(/\D/g, '') })}
                disabled={isProcessing}
                maxLength={14}
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
            <button
              style={{
                flex: 1,
                padding: '12px',
                background: Colors.yellow,
                color: Colors.dark,
                border: 'none',
                borderRadius: '6px',
                fontWeight: 'bold',
                cursor: isProcessing ? 'not-allowed' : 'pointer',
                opacity: isProcessing ? 0.5 : 1,
              }}
              onClick={handlePixPayment}
              disabled={isProcessing}
            >
              {isProcessing ? 'Processando...' : 'Gerar QR Code PIX'}
            </button>
            {/* botão Cancelar removido por solicitação */}
          </div>

          {qrCode && pixCopiaECola && (
            <div className="qr-code-container">
              <div className="qr-code-title">Escaneie o QR Code PIX</div>
              <div style={{ display: 'flex', justifyContent: 'center', padding: '10px' }}>
                <QRCodeSVG className="qr-svg" value={pixCopiaECola} size={180} level="H" />
              </div>
              <div className="copy-code">
                <div className="code-label">OU COPIE O CÓDIGO PIX:</div>
                <div className="code-box">
                  <input type="text" readOnly value={pixCopiaECola} />
                  <button onClick={() => copyToClipboard(pixCopiaECola)}>
                    Copiar
                  </button>
                </div>
              </div>
              {/* Removido botão "Cancelar Pagamento" — usar botão Voltar do fluxo para cancelar */}
            </div>
          )}
        </div>
      )}

      {selectedMethod === 'credit_card' && (
        <div className="payment-form">
          <h4><i className="fa-solid fa-credit-card"></i> Dados do Cartão de Crédito</h4>

          <div className="form-group">
            <label>Nome do Titular</label>
            <input
              type="text"
              placeholder="Nome como aparece no cartão"
              value={cardData.cardholderName}
              onChange={(e) =>
                setCardData({ ...cardData, cardholderName: e.target.value })
              }
              disabled={isProcessing}
            />
          </div>

          <div className="form-group">
            <label>E-mail</label>
            <input
              type="email"
              placeholder="seu.email@exemplo.com"
              value={cardData.email}
              onChange={(e) =>
                setCardData({ ...cardData, email: e.target.value })
              }
              disabled={isProcessing}
            />
          </div>

          <div className="form-group">
            <label>CPF</label>
            <input
              type="text"
              inputMode="numeric"
              pattern="\d*"
              placeholder="000.000.000-00"
              maxLength={14}
              value={formatCPF(cardData.cpf)}
              onChange={(e) =>
                setCardData({ ...cardData, cpf: e.target.value.replace(/\D/g, '') })
              }
              disabled={isProcessing}
            />
          </div>

          <div className="form-group">
            <label>Número do Cartão</label>
            <input
              type="text"
              inputMode="numeric"
              pattern="\d*"
              placeholder="0000 0000 0000 0000"
              maxLength={19}
              value={formatCardNumber(cardData.cardNumber)}
              onChange={(e) => {
                const cardNumber = e.target.value;
                const detectedBrand = detectCardBrand(cardNumber);
                setCardData({ 
                  ...cardData, 
                  cardNumber,
                  cardBrand: detectedBrand
                });
              }}
              disabled={isProcessing}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Data de Validade</label>
              <input
                type="text"
                inputMode="numeric"
                pattern="\d*"
                placeholder="MM/YY"
                maxLength={5}
                value={formatExpiryDate(cardData.expiryDate)}
                onChange={(e) =>
                  setCardData({ ...cardData, expiryDate: e.target.value })
                }
                disabled={isProcessing}
              />
            </div>

            <div className="form-group">
              <label>CVV</label>
              <input
                type="text"
                inputMode="numeric"
                pattern="\d*"
                placeholder="000"
                maxLength={4}
                value={cardData.cvv}
                onChange={(e) =>
                  setCardData({
                    ...cardData,
                    cvv: e.target.value.replace(/\D/g, ''),
                  })
                }
                disabled={isProcessing}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Parcelamento (Mínimo R$ 5,00 por parcela)</label>
            <select
              value={cardData.installments}
              onChange={(e) => {
                const newInstallments = parseInt(e.target.value);
                // Validar se parcela não fica abaixo de R$ 5 (500 centavos)
                const minInstallmentValue = 500; // R$ 5,00 em centavos
                const valuePerInstallment = cartTotal / newInstallments;
                
                if (valuePerInstallment >= minInstallmentValue) {
                  setCardData({
                    ...cardData,
                    installments: newInstallments,
                  });
                } else {
                  console.warn(`⚠️ Parcela de ${newInstallments}x resulta em R$ ${(valuePerInstallment / 100).toFixed(2)} por parcela (mínimo: R$ 5,00)`);
                  // Não atualizar se não atingir o mínimo
                }
              }}
              disabled={isProcessing}
            >
              {(() => {
                const minInstallmentValue = 500; // R$ 5,00 em centavos
                const maxInstallments = Math.min(
                  12,
                  Math.floor(cartTotal / minInstallmentValue)
                );
                const allowedInstallments = [1, 2, 3, 4, 6, 8, 10, 12].filter(
                  (n) => n <= maxInstallments
                );

                return allowedInstallments.map((n) => {
                  const valuePerInstallment = cartTotal / n;
                  return (
                    <option key={n} value={n}>
                      {n}x de R$ {(valuePerInstallment / 100).toFixed(2)}
                    </option>
                  );
                });
              })()}
            </select>
            {(() => {
              const minInstallmentValue = 500;
              const maxInstallments = Math.floor(cartTotal / minInstallmentValue);
              return maxInstallments < 12 ? (
                <div style={{
                  color: Colors.gold,
                  fontSize: '12px',
                  marginTop: '6px',
                  fontStyle: 'italic'
                }}>
                  ⓘ Máximo {maxInstallments}x com este valor
                </div>
              ) : null;
            })()}
          </div>

          <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
            <button
              style={{
                flex: 1,
                padding: '12px',
                background: Colors.yellow,
                color: Colors.dark,
                border: 'none',
                borderRadius: '6px',
                fontWeight: 'bold',
                cursor: isProcessing ? 'not-allowed' : 'pointer',
                opacity: isProcessing ? 0.5 : 1,
              }}
              onClick={handleCardPayment}
              disabled={isProcessing}
            >
              {isProcessing ? 'Processando...' : 'Confirmar Pagamento'}
            </button>
            {/* botão Cancelar removido por solicitação */}
          </div>
        </div>
      )}
    </PaymentOptionsStyle>
  );
});

PaymentOptions.displayName = 'PaymentOptions';

export default PaymentOptions;
