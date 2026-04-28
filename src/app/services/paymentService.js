/**
 * Serviço de Pagamento para eBooks - Integração com APIs Cantate
 * Suporta PIX e Cartão de Crédito
 */

// API Configuration
const API_BASE_URL =
  typeof window !== 'undefined' && window.__REACT_APP_API_URL
    ? window.__REACT_APP_API_URL
    : process.env.REACT_APP_API_URL || 'http://localhost:4000';

console.log('🔧 [Payment Service] API URL configurada:', API_BASE_URL);

class PaymentService {
  /**
   * PIX - Gera QR Code para pagamento de eBooks
   *
   * @param {Object} data
   * @returns {Promise<{success: boolean, txid?: string, pixCopiaECola?: string, ...}>}
   */
  async createPixCharge(data) {
    try {
      console.log('📱 [Payment Service] Gerando QR Code PIX...');
      console.log('📱 [Payment Service] URL:', `${API_BASE_URL}/api/pix/ebooks/gerar-qrcode`);

      // Converter array de eBooks para o formato esperado pela API
      const ebooks = Array.isArray(data.ebooks)
        ? data.ebooks
        : [
            {
              ebookId: data.ebookId || 'unknown',
              titulo: data.ebookTitle || 'eBook',
              preco: data.amount || 0,
            },
          ];

      const response = await fetch(`${API_BASE_URL}/api/pix/ebooks/gerar-qrcode`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: data.userId || 'temp-user',
          cpf: data.cpf || data.customerCpf,
          nome: data.nome || data.customerName,
          email: data.email || data.customerEmail,
          ebooks,
        }),
      });

      console.log('📱 [Payment Service] Response status:', response.status);

      if (!response.ok) {
        const error = await response.json();
        console.error('❌ [Payment Service] Erro ao gerar QR Code:', error);
        return {
          success: false,
          error: error.error || error.message || 'Erro ao criar cobrança PIX',
        };
      }

      const result = await response.json();
      console.log('✅ [Payment Service] QR Code PIX gerado:', result.txid);

      return {
        success: true,
        txid: result.txid,
        idEnvio: result.idEnvio,
        pixCopiaECola: result.pixCopiaECola,
        valor: result.valor,
        ebooks: result.ebooks,
        message: result.message,
      };
    } catch (error) {
      console.error('❌ [Payment Service] Erro na requisição PIX:', error);
      console.error('❌ [Payment Service] Cheque se:');
      console.error('   1. Backend está rodando em:', API_BASE_URL);
      console.error('   2. CORS está habilitado');
      console.error('   3. A API está acessível');
      return {
        success: false,
        error: error.message || 'Erro na requisição de pagamento PIX',
        details: error.toString(),
      };
    }
  }

  /**
   * PIX - Verifica o status de uma cobrança
   *
   * @param {string} txid - ID da transação PIX
   * @returns {Promise<{success: boolean, pago: boolean, status: string, ...}>}
   */
  async checkPixStatus(txid) {
    try {
      console.log('🔍 [Payment Service] Consultando status PIX:', txid);

      const response = await fetch(`${API_BASE_URL}/api/pix/ebooks/status/${txid}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        console.warn('⚠️ [Payment Service] Erro ao consultar PIX:', response.status);
        return { success: false, pago: false, status: 'unknown' };
      }

      const result = await response.json();
      console.log('✅ [Payment Service] Status PIX:', result.status);

      return {
        success: true,
        pago: result.pago,
        status: result.status,
        txid: result.txid,
        valor: result.valor,
        pagoEm: result.pagoEm,
      };
    } catch (error) {
      console.error('❌ [Payment Service] Erro ao consultar PIX:', error.message);
      return { success: false, pago: false, status: 'error' };
    }
  }

  /**
   * Cartão de Crédito - Processa pagamento com cartão de crédito
   *
   * @param {Object} data
   * @returns {Promise<{success: boolean, chargeId?: number, status?: string, ...}>}
   */
  async createCardCharge(data) {
    try {
      console.log('💳 [Payment Service] Processando pagamento com cartão...');

      // Converter array de eBooks para o formato esperado pela API
      const ebooks = Array.isArray(data.ebooks)
        ? data.ebooks
        : [
            {
              ebookId: data.ebookId || 'unknown',
              titulo: data.ebookTitle || 'eBook',
              preco: data.amount || 0,
            },
          ];

      console.log('💳 [Payment Service] Enviando dados:', JSON.stringify({
        userId: data.userId,
        paymentToken: data.paymentToken ? data.paymentToken.substring(0, 10) + '...' : 'null',
        cardBrand: data.cardBrand,
        ebooks: ebooks.length,
        customer: data.customer,
        installments: data.installments,
      }, null, 2));

      const response = await fetch(`${API_BASE_URL}/api/card/ebooks/charge`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: data.userId || 'temp-user',
          paymentToken: data.paymentToken,
          cardBrand: data.cardBrand || 'visa',
          ebooks: ebooks,
          installments: data.installments || 1,
          customer: data.customer || {
            name: data.name || data.cardholderName || data.customerName || '',
            cpf: data.cpf || data.customerCpf || '',
            email: data.email || data.customerEmail || '',
            phone_number: data.phone_number || data.phoneNumber || '11999999999',
          },
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        console.error('❌ [Payment Service] Erro ao processar cartão:', error);
        return {
          success: false,
          error: error.error || error.message || 'Erro ao processar cartão de crédito',
        };
      }

      const result = await response.json();
      console.log('✅ [Payment Service] Cartão processado:', result.chargeId);

      return {
        success: true,
        chargeId: result.chargeId,
        status: result.status,
        valor: result.valor,
        parcelas: result.parcelas,
        ebooks: result.ebooks,
        message: result.message,
      };
    } catch (error) {
      console.error('❌ [Payment Service] Erro na requisição Cartão:', error.message);
      return {
        success: false,
        error: error.message || 'Erro na requisição de pagamento com cartão',
      };
    }
  }

  /**
   * Cartão de Crédito - Verifica o status de uma cobrança
   *
   * @param {number} chargeId - ID da cobrança
   * @returns {Promise<{success: boolean, pago: boolean, status: string, ...}>}
   */
  async checkCardStatus(chargeId) {
    try {
      console.log('🔍 [Payment Service] Consultando status cartão:', chargeId);

      const response = await fetch(`${API_BASE_URL}/api/card/ebooks/status/${chargeId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        console.warn('⚠️ [Payment Service] Erro ao consultar cartão:', response.status);
        return { success: false, pago: false, status: 'unknown' };
      }

      const result = await response.json();
      console.log('✅ [Payment Service] Status cartão:', result.status);

      return {
        success: true,
        pago: result.pago,
        status: result.status,
        chargeId: result.chargeId,
        valor: result.valor,
        pagoEm: result.pagoEm,
      };
    } catch (error) {
      console.error('❌ [Payment Service] Erro ao consultar cartão:', error.message);
      return { success: false, pago: false, status: 'error' };
    }
  }

  /**
   * Aguarda a confirmação do pagamento (com polling)
   *
   * @param {Object} options
   * @returns {Promise<{success: boolean, pago: boolean, ...}>}
   */
  async waitForPaymentConfirmation(options) {
    const {
      method = 'pix',
      txid,
      chargeId,
      timeout = 15 * 60 * 1000, // 15 minutos
      interval = 3000, // 3 segundos
      onStatusChange = () => {},
    } = options;

    console.log(`⏳ [Payment Service] Aguardando confirmação de ${method}...`);

    const startTime = Date.now();
    const checkFn =
      method === 'pix'
        ? () => this.checkPixStatus(txid)
        : () => this.checkCardStatus(chargeId);

    return new Promise((resolve) => {
      const poll = async () => {
        const elapsed = Date.now() - startTime;

        if (elapsed >= timeout) {
          console.warn('⏱️ [Payment Service] Timeout aguardando confirmação');
          resolve({
            success: false,
            pago: false,
            error: 'Timeout aguardando confirmação de pagamento',
            timeout: true,
          });
          return;
        }

        const result = await checkFn();

        if (result.success) {
          onStatusChange(result);

          if (result.pago) {
            console.log('✅ [Payment Service] Pagamento confirmado!');
            resolve({
              success: true,
              pago: true,
              ...result,
            });
            return;
          }
        }

        // Agendar próxima verificação
        setTimeout(poll, interval);
      };

      poll();
    });
  }

  /**
   * PIX - Cancela um QR Code de pagamento
   *
   * @param {string} txid - ID da transação
   * @returns {Promise<{success: boolean, ...}>}
   */
  async cancelPixCharge(txid) {
    try {
      if (!txid) {
        throw new Error('txid é obrigatório para cancelar o pagamento');
      }

      console.log('🚫 [Payment Service] Cancelando pagamento PIX...');
      console.log('🚫 [Payment Service] TXID:', txid);

      const response = await fetch(`${API_BASE_URL}/api/pix/ebooks/cancelar/${txid}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const result = await response.json();

      if (response.ok && result.success) {
        console.log('✅ [Payment Service] Pagamento cancelado com sucesso');
        return {
          success: true,
          ...result,
        };
      } else {
        console.error('❌ [Payment Service] Erro ao cancelar:', result.error || 'Erro desconhecido');
        return {
          success: false,
          error: result.error || 'Erro ao cancelar pagamento',
          ...result,
        };
      }
    } catch (error) {
      console.error('❌ [Payment Service] Erro de rede:', error.message);
      return {
        success: false,
        error: error.message,
      };
    }
  }
}

export const paymentService = new PaymentService();
