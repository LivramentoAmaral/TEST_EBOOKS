# 📥 Sistema de Download de eBooks com Mapeamento PDF

## 📋 Índice

1. [Visão Geral](#visão-geral)
2. [Arquivos Criados](#arquivos-criados)
3. [Mapeamento PDF](#mapeamento-pdf)
4. [Integração com Pagamento](#integração-com-pagamento)
5. [Uso do Serviço](#uso-do-serviço)
6. [Componentes React](#componentes-react)
7. [Exemplos Práticos](#exemplos-práticos)
8. [Testes](#testes)
9. [Troubleshooting](#troubleshooting)

---

## 🎯 Visão Geral

Sistema completo para:
- ✅ Mapear cada eBook com seu PDF correspondente
- ✅ Autorizar downloads após pagamento confirmado
- ✅ Gerenciar limite de downloads (10 downloads por autorização)
- ✅ Controlar expiração de acesso (30 dias)
- ✅ Registrar histórico e auditoria de downloads
- ✅ Interface React intuitiva para download

---

## 📁 Arquivos Criados

```
src/app/
├── utils/
│   └── ebookPdfMapping.js              # Mapeamento eBook → PDF
├── services/
│   └── ebookDownloadService.js         # Serviço de download
├── redux/slices/
│   └── ebookDownloadSlice.js           # Estado Redux
├── components/
│   └── EbookDownloadManager.js         # Componente UI
└── redux/
    └── store.js                         # Atualizado com novo slice
```

---

## 🔗 Mapeamento PDF

### Estrutura

Cada eBook é mapeado com:

```javascript
{
  id: 'cifras-advento',
  title: 'Cifras de Músicas - Advento',
  pdfPath: '/pdfs/cifras-advento.pdf',
  pdfFileName: 'Cifras-Advento.pdf',
  category: 'Litúrgico',
  fileSize: 2.1,  // MB
  description: 'Cifras especiais para o período do Advento'
}
```

### eBooks Mapeados

| eBook ID | Título | PDF | Tamanho |
|----------|--------|-----|---------|
| `colecao-completa-13-1` | COLEÇÃO COMPLETA: 13 EM 1 | `/pdfs/colecao-completa-13-em-1.pdf` | 25.5 MB |
| `cifras-advento` | Cifras de Músicas - Advento | `/pdfs/cifras-advento.pdf` | 2.1 MB |
| `cifras-natal` | Cifras de Músicas - Natal | `/pdfs/cifras-natal.pdf` | 2.3 MB |
| `cifras-quaresma` | Cifras de Músicas - Quaresma | `/pdfs/cifras-quaresma.pdf` | 2.0 MB |
| `cifras-pascoal` | Cifras de Músicas - Páscoa | `/pdfs/cifras-pascoal.pdf` | 2.2 MB |
| `cifras-tempo-comum` | Cifras de Músicas - Tempo Comum | `/pdfs/cifras-tempo-comum.pdf` | 3.5 MB |
| `cifras-partes-fixas` | Cifras de Músicas - Partes Fixas | `/pdfs/cifras-partes-fixas.pdf` | 1.8 MB |
| `cifras-adoracao` | Cifras de Músicas - Adoração | `/pdfs/cifras-adoracao.pdf` | 2.4 MB |
| `cifras-marianas` | Cifras de Músicas - Marianas | `/pdfs/cifras-marianas.pdf` | 2.1 MB |
| `cifras-que-nos-marcaram` | Cifras de Músicas que nos Marcaram | `/pdfs/cifras-que-nos-marcaram.pdf` | 2.7 MB |
| `cifras-grupos-oracao` | Cifras de Músicas - Grupos de Oração | `/pdfs/cifras-grupos-oracao.pdf` | 2.2 MB |
| `cifras-infantis` | Cifras de Músicas Infantis | `/pdfs/cifras-infantis.pdf` | 1.9 MB |

---

## 💳 Integração com Pagamento

### Passo 1: Após Pagamento Confirmado

No arquivo `Checkout.js`:

```javascript
import { ebookDownloadService } from '../services/ebookDownloadService';
import { authorizeMultipleDownloads } from '../redux/slices/ebookDownloadSlice';

// Quando pagamento é confirmado...
if (paymentConfirmed) {
  // 1. Liberar acesso ao eBook
  dispatch(grantEbookAccess({
    ebooks: cartItems,
    paymentInfo: { method: 'pix', txid: result.txid }
  }));

  // 2. Autorizar downloads
  dispatch(authorizeMultipleDownloads({
    ebooks: cartItems,
    paymentInfo: {
      method: paymentMethod, // 'pix' ou 'credit-card'
      transactionId: transactionId
    }
  }));

  // 3. Mostrar mensagem
  showSuccess('✅ eBooks liberados para download!');
}
```

### Passo 2: Registrar no Backend (Opcional)

```javascript
// Enviar para backend para auditoria
await fetch('/api/ebook-downloads/authorize', {
  method: 'POST',
  body: JSON.stringify({
    userId: user.id,
    ebooks: cartItems.map(e => e.id),
    paymentInfo: { method, transactionId },
    timestamp: new Date().toISOString()
  })
});
```

---

## 🛠️ Uso do Serviço

### Importar

```javascript
import { ebookDownloadService } from '../services/ebookDownloadService';
```

### Autorizar Download

```javascript
// Um único eBook
const result = ebookDownloadService.authorizeDownload(
  'cifras-advento',
  'Cifras de Músicas - Advento',
  { method: 'pix', transactionId: 'pix-123' }
);

if (result.success) {
  console.log('✅ Download autorizado!');
  console.log(result.downloadUrl); // '/pdfs/cifras-advento.pdf'
}
```

### Autorizar Múltiplos

```javascript
const result = ebookDownloadService.authorizeMultipleDownloads(
  [
    { id: 'cifras-advento', titulo: 'Cifras de Músicas - Advento' },
    { id: 'cifras-natal', titulo: 'Cifras de Músicas - Natal' }
  ],
  { method: 'credit-card', transactionId: 'card-456' }
);

console.log(result.authorizedEbooks); // Array de autorizados
console.log(result.failedEbooks);     // Array de falhados
```

### Executar Download

```javascript
const result = ebookDownloadService.downloadEbook(
  'cifras-advento',
  'Cifras de Músicas - Advento'
);

if (result.success) {
  console.log('📥 Download iniciado:', result.fileName);
}
```

### Verificar Autorização

```javascript
if (ebookDownloadService.hasDownloadAuthorization('cifras-advento')) {
  console.log('✅ Tem permissão para baixar');
} else {
  console.log('❌ Sem permissão');
}
```

### Obter Informações

```javascript
const info = ebookDownloadService.getDownloadInfo('cifras-advento');
console.log(info);
// {
//   authorized: true,
//   downloadCount: 2,
//   maxDownloads: 10,
//   downloadsRemaining: 8,
//   expiresAt: '2026-05-22T...'
// }
```

### Obter Estatísticas

```javascript
const stats = ebookDownloadService.getDownloadStats();
console.log(stats.message);
// "Total: 5 autorizados | Ativos: 4 | Expirados: 1 | Downloads: 12"
```

### Limpeza

```javascript
// Remover downloads expirados
const removed = ebookDownloadService.cleanupExpiredDownloads();
console.log(`${removed} downloads expirados removidos`);

// Limpar tudo
ebookDownloadService.clearAll();
```

---

## ⚛️ Componentes React

### Componente: EbookDownloadManager

Exibe interface completa de downloads.

**Uso:**

```jsx
import EbookDownloadManager from '../components/EbookDownloadManager';

export default function MyPage() {
  return (
    <div>
      <h1>Meus Downloads</h1>
      <EbookDownloadManager />
    </div>
  );
}
```

**Funcionalidades:**
- ✅ Listagem de eBooks disponíveis
- ✅ Botão de download
- ✅ Indicadores de expiração
- ✅ Contador de downloads
- ✅ Estatísticas
- ✅ Auto-refresh

### Redux State

```javascript
state.ebookDownload = {
  authorizedDownloads: [],      // Array de eBooks autorizados
  downloadStats: {
    totalAuthorized: 5,
    totalActive: 4,
    totalExpired: 1,
    totalDownloads: 12
  },
  downloadHistory: [],          // Log de downloads
  currentDownload: {
    inProgress: false,
    ebookId: null,
    progress: 0,
    error: null
  }
}
```

### Redux Actions

```javascript
import {
  authorizeDownload,
  authorizeMultipleDownloads,
  startDownload,
  completeDownload,
  failDownload,
  loadAuthorizedDownloads,
  updateDownloadStats,
  cleanupExpiredDownloads,
  clearAllDownloads
} from '../redux/slices/ebookDownloadSlice';
```

---

## 💡 Exemplos Práticos

### Exemplo 1: Integração Completa com Checkout

```javascript
// Em Checkout.js
import { dispatch } from 'redux';
import { authorizeMultipleDownloads } from '../redux/slices/ebookDownloadSlice';
import { grantEbookAccess } from '../redux/slices/ebookAccessSlice';

function handlePaymentSuccess(paymentResult) {
  const cartItems = getCartItems();
  const paymentInfo = {
    method: paymentResult.method, // 'pix' ou 'credit-card'
    transactionId: paymentResult.id
  };

  // 1. Liberar acesso
  dispatch(grantEbookAccess({
    ebooks: cartItems,
    paymentInfo
  }));

  // 2. Autorizar downloads
  dispatch(authorizeMultipleDownloads({
    ebooks: cartItems,
    paymentInfo
  }));

  // 3. Limpar carrinho
  dispatch(clearCart());

  // 4. Navegar para downloads
  navigate('/meus-downloads');
}
```

### Exemplo 2: Página "Meus Downloads"

```jsx
import EbookDownloadManager from '../components/EbookDownloadManager';

export default function MyDownloadsPage() {
  return (
    <PageContainer>
      <Title>📥 Meus eBooks</Title>
      <EbookDownloadManager />
    </PageContainer>
  );
}
```

### Exemplo 3: Verificar Acesso Antes de Mostrar Download

```jsx
import { ebookDownloadService } from '../services/ebookDownloadService';

function EbookCard({ ebookId }) {
  const canDownload = ebookDownloadService.hasDownloadAuthorization(ebookId);

  return (
    <div>
      <h3>Meu eBook</h3>
      {canDownload ? (
        <button onClick={() => downloadEbook(ebookId)}>
          📥 Baixar
        </button>
      ) : (
        <p>❌ Nenhum download disponível</p>
      )}
    </div>
  );
}
```

---

## 🧪 Testes

### No Console do Navegador

```javascript
// 1. Autorizar um download
ebookDownloadService.authorizeDownload(
  'cifras-advento',
  'Cifras de Músicas - Advento',
  { method: 'pix', transactionId: 'test-123' }
);

// 2. Verificar se tem autorização
console.log(ebookDownloadService.hasDownloadAuthorization('cifras-advento'));
// true

// 3. Obter informações
console.log(ebookDownloadService.getDownloadInfo('cifras-advento'));

// 4. Ver todos os autorizados
console.log(ebookDownloadService.getAuthorizedDownloads());

// 5. Estatísticas
console.log(ebookDownloadService.getDownloadStats());

// 6. Ver localStorage
console.log(localStorage.getItem('ebook_download_history'));
console.log(localStorage.getItem('ebook_download_log'));

// 7. Fazer download (vai começar download do PDF)
ebookDownloadService.downloadEbook('cifras-advento', 'Cifras de Músicas - Advento');

// 8. Limpar (para testes)
ebookDownloadService.clearAll();
```

---

## 🔍 Troubleshooting

### Problema: PDF não baixa

**Causa:** Arquivo PDF não existe em `/public/pdfs/`

**Solução:**
1. Colocar arquivo PDF em `public/pdfs/`
2. Verificar se o nome corresponde ao `pdfPath` em `ebookPdfMapping.js`
3. Verificar se o arquivo é um PDF válido

```bash
# Verificar arquivos
ls -la public/pdfs/
```

### Problema: Download autorizado mas não aparece em "Meus Downloads"

**Causa:** Estado Redux não sincronizado com localStorage

**Solução:**
```javascript
// Recarregar dados
dispatch(loadAuthorizedDownloads());
dispatch(updateDownloadStats());
```

### Problema: Limite de downloads atingido

**Causa:** Usuário já usou os 10 downloads permitidos

**Solução:**
1. Aguardar 30 dias para expiração automática
2. Ou deletar registro manualmente:
```javascript
ebookDownloadService.cleanupExpiredDownloads();
```

### Problema: Download expirado

**Causa:** Passaram 30 dias desde autorização

**Solução:**
Fazer nova compra para autorizar novamente

---

## 📊 Estrutura de Dados

### Download Record (localStorage)

```javascript
{
  ebookId: 'cifras-advento',
  ebookTitle: 'Cifras de Músicas - Advento',
  authorizedAt: '2026-04-22T10:30:00.000Z',
  expiresAt: '2026-05-22T10:30:00.000Z',
  paymentMethod: 'pix',
  transactionId: 'pix-abc123',
  downloadCount: 2,
  maxDownloads: 10,
  lastDownloadAt: '2026-04-22T15:45:00.000Z'
}
```

### Download Log Entry

```javascript
{
  ebookId: 'cifras-advento',
  ebookTitle: 'Cifras de Músicas - Advento',
  timestamp: '2026-04-22T15:45:00.000Z',
  userAgent: 'Mozilla/5.0...',
  ipInfo: 'Frontend only - sem informações de IP'
}
```

---

## 🔐 Segurança

### Implementado

- ✅ Limite de 10 downloads por autorização
- ✅ Expiração automática em 30 dias
- ✅ Log de auditoria completo
- ✅ Verificação de autorização antes de cada download
- ✅ localStorage para persistência

### Não Implementado (Frontend)

- ❌ Proteção contra modificação de localStorage
- ❌ Criptografia de dados locais
- ❌ Proteção contra print/screenshot
- ❌ Validação no servidor (backend needed)

### Recomendações

1. **Backend Validation**: Implementar validação de token no servidor
2. **Rate Limiting**: Limitar downloads por IP/usuário
3. **Encryption**: Usar HTTPS e criptografia ponto-a-ponto
4. **Watermarking**: Adicionar marca d'água nos PDFs
5. **DRM**: Considerar soluções de DRM se necessário

---

## 📈 Próximos Passos

- [ ] Adicionar PDFs em `public/pdfs/`
- [ ] Validar no backend
- [ ] Implementar notificação por email
- [ ] Adicionar estatísticas para admin
- [ ] Integrar com sistema de assinatura
- [ ] Implementar proteção de PDFs
- [ ] Multi-device sync

---

## 📞 Suporte

Para dúvidas:
1. Verificar localStorage: `localStorage.getItem('ebook_download_history')`
2. Verificar console para erros
3. Verificar arquivo `ebookDownloadService.js` para métodos disponíveis
4. Consultar documentação Redux em `ebookDownloadSlice.js`

