# Guia de Integração - Checkout de eBooks com EFIPay

## 📋 Estrutura Criada

### Componentes React
- **Cart.tsx** - Carrinho com itens, quantidades e total
- **PaymentOptions.tsx** - Seleção de método de pagamento (PIX e Cartão de Crédito)
- **EbookCard.tsx** - Card de exibição individual de eBooks
- **EbooksSection.tsx** - Seção de produtos com filtros

### Seções/Páginas
- **Checkout.tsx** - Página de checkout completa
- **EbooksSection.tsx** - Página de exibição de eBooks

### Serviços
- **paymentService.ts** - Integração com API de pagamentos

### Redux
- **cartSlice.ts** - Gerenciamento de estado do carrinho
- **cartMiddleware.ts** - Persistência do carrinho no localStorage

---

## 🔧 Configuração Inicial

### 1. Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
REACT_APP_API_URL=http://localhost:4000
REACT_APP_ENV=development
```

Para produção:

```env
REACT_APP_API_URL=https://api.violaocatolico.com
REACT_APP_ENV=production
```

### 2. Redux Store

Atualize seu `store.js`:

```javascript
import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './slices/cartSlice';
import { cartMiddleware } from './middleware/cartMiddleware';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(cartMiddleware),
});
```

### 3. Rotas no App

Adicione as rotas no seu App.js ou App.tsx:

```jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import EbooksSection from './app/sections/EbooksSection';
import Checkout from './app/sections/Checkout';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/ebooks" element={<EbooksSection />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>
    </Router>
  );
}

export default App;
```

---

## 💳 Fluxo de Pagamento

### 1. PIX (Recomendado)

#### Fluxo:
1. Usuário adiciona eBooks ao carrinho
2. Va para checkout
3. Seleciona PIX
4. Preenche: Nome, Email, CPF
5. Clica em "Gerar QR Code PIX"
6. Sistema chama `/api/pix/gerar-qrcode` na API Cantate
7. QR Code é exibido
8. Usuário escaneia com app bancário
9. Pagamento confirmado

#### Integração:

```typescript
const paymentService = new PaymentService();

const result = await paymentService.createPixCharge({
  ebookId: 'ebook-001',
  ebookTitle: 'Viola Católica: História e Tradição',
  amount: 3990, // em centavos
  customerName: 'João Silva',
  customerEmail: 'joao@example.com',
  customerCpf: '12345678900',
});

// result.success === true
// result.pixQrCode = imagem do QR code
// result.pixCopiaECola = código para copiar e colar
```

### 2. Cartão de Crédito

#### Fluxo:
1. Usuário seleciona Cartão de Crédito
2. Preenche dados: Nome, Número, Validade, CVV
3. Escolhe parcelamento (1-12x)
4. Clica em "Confirmar Pagamento"
5. Sistema tokeniza o cartão
6. Chama `/api/card/charge` na API Cantate
7. Pagamento processado

#### Integração:

```typescript
const result = await paymentService.createCardCharge(userId, {
  ebookId: 'ebook-001',
  ebookTitle: 'Viola Católica',
  amount: 3990,
  paymentToken: 'token_gerado_pelo_gateway',
  cardBrand: 'visa',
  customerName: 'João Silva',
  customerEmail: 'joao@example.com',
  installments: 3,
});
```

---

## 📱 Componentes Principais

### Cart.tsx

Permite o usuário:
- Ver itens no carrinho
- Modificar quantidades (+ e -)
- Remover itens
- Ver total

```jsx
<Cart
  items={cartItems}
  onRemove={handleRemoveFromCart}
  onUpdateQuantity={handleUpdateQuantity}
  totalPrice={cartTotal}
/>
```

### PaymentOptions.tsx

Oferece escolha entre PIX e Cartão:
- Exibe QR Code para PIX
- Formulário para dados do cartão
- Validações e formatações de entrada

### EbookCard.tsx

Card individual com:
- Imagem do eBook
- Título, autor, descrição
- Preço
- Botão "Adicionar ao Carrinho"

### EbooksSection.tsx

Página principal com:
- Grid de eBooks
- Filtros por categoria
- Indicador de itens no carrinho
- Botão para ir ao checkout

---

## 🎨 Personalização de Temas

### Cores (utils/colors.js)

```javascript
export const Colors = {
  yellow: '#ffc10d',      // Primária
  black: '#000',          // Preto
  dark: '#141414',        // Fundo escuro
  white: 'white',         // Branco
  white2: '#ffffff',      // Branco alternativo
  gold: '#745b13',        // Ouro/Gold
}
```

### Tamanhos (utils/sizes.js)

Adjust breakpoints conforme necessário:

```javascript
export const Sizes = {
  mediaQueryBreak1: '768px',
  mediaQueryBreak2: '992px',
  // ... outros
}
```

---

## 🔐 Segurança

### Boas Práticas Implementadas

1. **Token Storage**: Access tokens salvos no localStorage
2. **Authorization Header**: Enviado em requisições autenticadas
3. **CPF Formatting**: Limpeza de formatação antes de enviar
4. **Card Data**: Não é salvo locally (apenas token)
5. **HTTPS**: Recomendado em produção

### Melhorias Futuras

1. Implementar validação de CPF (Dígito verificador)
2. Usar biblioteca de tokenização (Stripe, Square)
3. Implementar 3D Secure para cartão
4. Adicionar retry logic para falhas
5. Implementar webhooks para status de pagamento

---

## 📊 Redux State Structure

```typescript
{
  cart: {
    items: [
      {
        id: 'ebook-001',
        title: 'Viola Católica',
        author: 'Padre João',
        price: 3990,
        quantity: 2,
        addedAt: 1713192000000,
      },
      // ... mais itens
    ],
    totalItems: 2,
    totalPrice: 7980,
  }
}
```

---

## API Endpoints Utilizados

### PIX Simples (Para compra única)

```http
POST /api/pix/gerar-qrcode
Content-Type: application/json

{
  "cpf": "12345678900",
  "nome": "João Silva",
  "valor": "39.90",
  "descricao": "Compra de eBook",
  "referencia": "ebook-001"
}

Response:
{
  "qrcode": "data:image/png;base64,...",
  "copiaECola": "00020126580014...",
  "txid": "xxxxxxx"
}
```

### Cartão de Crédito

```http
POST /api/card/charge
Content-Type: application/json
Authorization: Bearer {token}

{
  "userId": "user123",
  "paymentToken": "tok_xxxx",
  "cardBrand": "visa",
  "planType": "ebook",
  "amount": 3990,
  "installments": 1,
  "customer": {
    "name": "João Silva",
    "email": "joao@example.com"
  }
}

Response:
{
  "chargeId": 12345,
  "status": "approved",
  "message": "Pagamento processado com sucesso"
}
```

---

## 🚀 Deploy

### Variáveis de Ambiente para Produção

```env
REACT_APP_API_URL=https://api.violaocatolico.com
REACT_APP_ENV=production
REACT_APP_DEBUG=false
```

### Build

```bash
npm run build
```

### Testing Checklist

- [ ] Adicionar/remover itens do carrinho
- [ ] PIX: Gerar QR Code com dados válidos
- [ ] PIX: Copiar código
- [ ] Cartão: Validar formatação de número
- [ ] Cartão: Validar data de validade
- [ ] Carrinho persiste no localStorage
- [ ] Redirecionamento correto pós-pagamento
- [ ] Mensagens de erro adequadas
- [ ] Responsividade em mobile

---

## 📚 Próximas Melhorias

1. **Histórico de Págamentos**: Página user para ver compras
2. **Email de Confirmação**: Enviar recibo após pagamento
3. **Download Automático**: Link para download do eBook
4. **Cupons de Desconto**: Sistema de códigos promocionais
5. **Wishlist**: Salvar eBooks para depois
6. **Recomendações**: Sistema de sugestões baseado em categoria
7. **Reviews**: Sistema de comentários e avaliações
8. **Carrinho Persistente**: Sincronizar entre dispositivos (backend)
9. **Webhook Integration**: Atualizar status instantaneamente
10. **Analytics**: Rastrear conversões e comportamento

---

## 📞 Suporte

Para dúvidas na integração com a API EFIPay:
- Documentação: https://dev.efipay.com.br/docs
- SDK Node.js: https://github.com/efipay/sdk-node-apis-efi

Para problemas com React/Redux:
- React Docs: https://react.dev
- Redux Docs: https://redux.js.org
- Redux Toolkit: https://redux-toolkit.js.org
