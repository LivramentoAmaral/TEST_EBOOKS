# Integração - Pagamento de eBooks (Frontend + Backend)

## 🎯 Status da Integração

### ✅ Backend - Pronto
- [x] Rotas PIX: POST `/api/pix/ebooks/gerar-qrcode` + GET `/api/pix/ebooks/status/:txid`
- [x] Rotas Cartão: POST `/api/card/ebooks/charge` + GET `/api/card/ebooks/status/:chargeId`
- [x] Entidades MongoDB: `EbookCharge`, `EbookCreditCardCharge`
- [x] Integrações: Email automático, notificações, etc

### ✅ Frontend - Integrado
- [x] `paymentService.js` - Atualizado com novos endpoints
- [x] `Checkout.js` - Integrado com PIX e Cartão de Crédito
- [x] `PaymentOptions.js` - Suporte para cartão (bandeira, telefone, etc)

## 📊 Fluxo de Pagamento - PIX

```
1. Cliente vai para /checkout
2. Preenche nome, email, CPF
3. Frontend chama paymentService.createPixCharge()
   └─ POST /api/pix/ebooks/gerar-qrcode
   └─ Retorna: txid, pixCopiaECola, ebooks
4. QR Code é exibido
5. Frontend inicia polling com waitForPaymentConfirmation()
   └─ GET /api/pix/ebooks/status/:txid (a cada 3s)
6. Cliente faz PIX
7. Pagamento confirmado
   └─ Emails enviados automaticamente
   └─ Usuário recebe acesso aos eBooks
```

## 💳 Fluxo de Pagamento - Cartão de Crédito

```
1. Cliente vai para /checkout
2. Preenche nome, email, CPF
3. Preenche dados do cartão
4. TODO: Gerar payment_token via EFI Pay JS (WebView)
5. Frontend chama paymentService.createCardCharge()
   └─ POST /api/card/ebooks/charge
   └─ Retorna: chargeId, status (new/approved/paid)
6. Se status = approved:
   └─ Pagamento confirmado imediatamente
   └─ Emails enviados
7. Se status = new/waiting:
   └─ Frontend inicia polling
   └─ GET /api/card/ebooks/status/:chargeId (a cada 3s)
8. Quando confirmar:
   └─ Emails enviados
   └─ Usuário recebe acesso aos eBooks
```

## 🔧 Configurações Necessárias

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:4000
# ou para produção:
# REACT_APP_API_URL=https://api.violaocatolico.com
```

### Backend (.env)
```env
BREVO_API_KEY=xxx
EMAIL_FROM_EMAIL=xxx@violaocatolico.com
ADMIN_EMAIL=admin@violaocatolico.com
EFIPAY_PIX_KEY=xxx
EFIPAY_CLIENT_ID=xxx
EFIPAY_CLIENT_SECRET=xxx
EFIPAY_WEBHOOK_URL=https://api.violaocatolico.com
```

## 📝 TODOs Pendentes

### Frontend
- [ ] Integrar EFI Pay JS para gerar payment_token
- [ ] Implementar validações de cartão (Luhn, etc)
- [ ] Exibir QR Code dinamicamente (biblioteca qrcode-react)
- [ ] Copiar/colar código PIX com UX melhorada
- [ ] Redirecionar para página de sucesso/erro
- [ ] Implementar retry automático para polling
- [ ] Salvar referência do pagamento no localStorage

### Backend
- [ ] Implementar sistema de delivery/unlock de eBooks
- [ ] Webhook para confirmar pagamento (já existe mas precisa testar)
- [ ] Anti-fraude básico (validações De CPF, email, etc)
- [ ] Limite de transações por minuto
- [ ] Logs estruturados de transações

## 🧪 Teste Manual - PIX

### 1. Backend rodando
```bash
cd cantate-api-railway
npm run dev  # Ou yarn dev
```

### 2. Frontend rodando
```bash
cd violaocatolico-ebooks
npm start   # Ou yarn start
```

### 3. Testar fluxo
1. Abrir http://localhost:3000
2. Ir até /checkout
3. Adicionar eBook ao carrinho
4. Clicar em PIX
5. Preencher dados: Nome, Email, CPF (teste com 12345678901)
6. Clicar em "Gerar QR Code PIX"
7. Verificar se QR Code aparece e email é enviado
8. Verificar logs do backend para confirmar criação da cobrança

### 4. Testar confirmação PIX
- No banco/app bancário, fazer transferência para a chave PIX do desenvolvedor
- OU simular webhook via `POST /webhook/debug/test-webhook` (desenvolvimento)
- Frontend deve detectar pagamento em ~3s

## 🧪 Teste Manual - Cartão

### 1. Gerar payment_token (TODO)
Necessário integrar com EFI Pay JS Library

### 2. Testar fluxo
1. Abrir http://localhost:3000
2. Ir até /checkout
3. Adicionar eBook ao carrinho
4. Clicar em "Cartão de Crédito"
5. Preencher dados do cartão
6. Clicar em "Pagar agora"
7. Verificar logs do backend para confirmar criação da cobrança
8. Verificar status em ~3s (webhook automático)

## 📚 Testes de Cartão (Valores)

### Cartão de teste EFI Pay:
- **Número**: 4111111111111111
- **CVV**: 123
- **Validade**: 12/2030

### Valores especiais:
- **1,00** → Aprovado
- **2,00** → Recusado com erro genérico
- Outros valores → Processados normalmente

## 📞 Suporte

### Documentação
- Backend: [EBOOK_PAYMENT_GUIDE.md](../../cantate-api-railway/docs/EBOOK_PAYMENT_GUIDE.md)
- API: [EfiPay Docs](https://dev.efipay.com.br)

### Problemas Comuns

**Erro: "EFIPAY_PIX_KEY não configurada"**
- [ ] Verificar se .env tem `EFIPAY_PIX_KEY`
- [ ] Reiniciar servidor backend

**Erro: "Erro ao conectar com o servidor"**
- [ ] Backend está rodando?
- [ ] CORS habilitado?
- [ ] REACT_APP_API_URL correto?

**QR Code não aparece**
- [ ] Verificar console do browser (F12)
- [ ] Verificar logs do backend
- [ ] Email foi enviado? Significa que funcionou
