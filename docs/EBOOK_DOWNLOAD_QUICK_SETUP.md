# 🎯 Guia Rápido: Integrar Downloads no Checkout

## ⚡ Em 3 Passos

### 1️⃣ Importar no Checkout.js

```javascript
import { authorizeMultipleDownloads } from '../redux/slices/ebookDownloadSlice';
import { grantEbookAccess } from '../redux/slices/ebookAccessSlice';
```

### 2️⃣ Após Pagamento Confirmado

```javascript
if (paymentConfirmed) {
  // Liberar downloads
  dispatch(authorizeMultipleDownloads({
    ebooks: cartItems,
    paymentInfo: {
      method: paymentMethod, // 'pix' ou 'credit-card'
      transactionId: transactionId
    }
  }));
}
```

### 3️⃣ Mostrar Link para Downloads

```jsx
<Link to="/meus-downloads">
  📥 Acessar meus eBooks
</Link>
```

---

## 📦 Estrutura Completa

### Arquivo: src/app/sections/Checkout.js

**Encontre:**
```javascript
if (paymentStatus === 'completed') {
  // Pagamento confirmado...
  dispatch(clearCart());
}
```

**Substitua por:**
```javascript
if (paymentStatus === 'completed') {
  // 1. Liberar acesso
  dispatch(grantEbookAccess({
    ebooks: cartItems,
    paymentInfo: { 
      method: paymentMethod,
      transactionId: paymentId 
    }
  }));

  // 2. Autorizar downloads
  dispatch(authorizeMultipleDownloads({
    ebooks: cartItems,
    paymentInfo: { 
      method: paymentMethod,
      transactionId: paymentId 
    }
  }));

  // 3. Limpar carrinho
  dispatch(clearCart());

  // 4. Mostrar mensagem
  setStatusMessage({
    type: 'success',
    title: '🎉 Pagamento Confirmado!',
    message: 'Seus eBooks foram liberados e estão prontos para download.',
    action: {
      label: '📥 Ir para Meus Downloads',
      href: '/meus-downloads'
    }
  });
}
```

---

## 🗂️ Arquivo: src/app/pages/MyDownloadsPage.js (Novo)

```jsx
import React from 'react';
import styled from 'styled-components';
import EbookDownloadManager from '../components/EbookDownloadManager';
import { Colors } from '../utils/colors';

const PageContainer = styled.div`
  width: 100%;
  min-height: 100vh;
  background: linear-gradient(135deg, ${Colors.background} 0%, ${Colors.surface} 100%);
  padding: 60px 20px;
`;

const Header = styled.div`
  max-width: 1200px;
  margin: 0 auto 40px;
  text-align: center;

  & h1 {
    color: ${Colors.yellow};
    font-size: 48px;
    margin: 0 0 10px 0;
  }

  & p {
    color: ${Colors.textSecondary};
    font-size: 16px;
  }
`;

export default function MyDownloadsPage() {
  return (
    <PageContainer>
      <Header>
        <h1>📥 Meus eBooks</h1>
        <p>Acesse e baixe seus eBooks comprados</p>
      </Header>

      <EbookDownloadManager />
    </PageContainer>
  );
}
```

---

## 🔗 Adicionar Rota (router)

```javascript
import MyDownloadsPage from '../pages/MyDownloadsPage';

const routes = [
  // ... outras rotas
  {
    path: '/meus-downloads',
    element: <MyDownloadsPage />
  }
];
```

---

## 📱 Adicionar Link no Menu

```jsx
<Link to="/meus-downloads">
  <Icon>📥</Icon>
  Meus Downloads
</Link>
```

---

## ✅ Checklist

- [ ] Importar ações Redux em Checkout
- [ ] Adicionar dispatch após pagamento
- [ ] Criar página MyDownloadsPage
- [ ] Importar EbookDownloadManager
- [ ] Adicionar rota
- [ ] Adicionar link no menu
- [ ] Testar fluxo completo
- [ ] Adicionar PDFs em `public/pdfs/`

---

## 🧪 Teste Rápido

1. Abrir DevTools (F12)
2. Ir para Console
3. Executar:

```javascript
// Simular pagamento
import { authorizeMultipleDownloads } from '../redux/slices/ebookDownloadSlice';

dispatch(authorizeMultipleDownloads({
  ebooks: [
    { id: 'cifras-advento', titulo: 'Cifras de Músicas - Advento' },
    { id: 'cifras-natal', titulo: 'Cifras de Músicas - Natal' }
  ],
  paymentInfo: { method: 'pix', transactionId: 'test-123' }
}));
```

4. Verificar localStorage:
```javascript
JSON.parse(localStorage.getItem('ebook_download_history'));
```

5. Navegar para `/meus-downloads` e ver eBooks aparecerem

---

## 📊 Exemplo Completo de Checkout

```jsx
// Em Checkout.js

import { useDispatch, useSelector } from 'react-redux';
import { clearCart } from '../redux/slices/cartSlice';
import { grantEbookAccess } from '../redux/slices/ebookAccessSlice';
import { authorizeMultipleDownloads } from '../redux/slices/ebookDownloadSlice';

export default function Checkout() {
  const dispatch = useDispatch();
  const cart = useSelector(state => state.cart.items);
  const [statusMessage, setStatusMessage] = useState(null);

  const handlePaymentSuccess = (paymentResult) => {
    try {
      const paymentInfo = {
        method: paymentResult.method,
        transactionId: paymentResult.id,
        timestamp: new Date().toISOString()
      };

      // 1. Liberar acesso aos eBooks
      dispatch(grantEbookAccess({
        ebooks: cart,
        paymentInfo
      }));

      // 2. Autorizar downloads
      dispatch(authorizeMultipleDownloads({
        ebooks: cart,
        paymentInfo
      }));

      // 3. Limpar carrinho
      dispatch(clearCart());

      // 4. Mostrar sucesso
      setStatusMessage({
        type: 'success',
        title: '✅ Pagamento Confirmado!',
        description: 'Seus eBooks foram liberados para download'
      });

      // 5. Redirecionar após 3 segundos
      setTimeout(() => {
        navigate('/meus-downloads');
      }, 3000);

    } catch (error) {
      console.error('Erro ao processar pagamento:', error);
      setStatusMessage({
        type: 'error',
        title: '❌ Erro',
        description: 'Houve um erro ao processar seu pagamento'
      });
    }
  };

  return (
    <div>
      {/* ... resto do checkout ... */}
      {statusMessage && <SuccessMessage {...statusMessage} />}
    </div>
  );
}
```

---

## 🎁 Bônus: Exibir Acesso em Card de Produto

```jsx
import { ebookDownloadService } from '../services/ebookDownloadService';

function ProductCard({ product }) {
  const downloadInfo = ebookDownloadService.getDownloadInfo(product.id);

  return (
    <Card>
      <img src={product.image} alt={product.title} />
      <h3>{product.title}</h3>
      <p>${(product.price / 100).toFixed(2)}</p>

      {downloadInfo.authorized ? (
        <Badge type="success">
          ✅ Acesso Liberado
        </Badge>
      ) : null}
    </Card>
  );
}
```

---

## 🚀 Próximas Melhorias

- [ ] Email com link de download
- [ ] QR code para mobile
- [ ] Limite de dispositivos
- [ ] Proteção de PDF
- [ ] Sincronização multi-device
- [ ] Dashboard admin
- [ ] Relatório de downloads

