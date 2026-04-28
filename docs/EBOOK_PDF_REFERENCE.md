# 📊 Mapeamento de eBooks → PDFs - Tabela Referência

## 🎯 Tabela Completa de Mapeamento

| # | eBook ID | Título | PDF File | Size | Descrição |
|---|----------|--------|----------|------|-----------|
| 1 | `colecao-completa-13-1` | **COLEÇÃO COMPLETA: 13 EM 1** | `colecao-completa-13-em-1.pdf` | 25.5 MB | Todos os 13 eBooks em um único arquivo |
| 2 | `cifras-advento` | Cifras de Músicas - Advento | `cifras-advento.pdf` | 2.1 MB | Período do Advento |
| 3 | `cifras-natal` | Cifras de Músicas - Natal | `cifras-natal.pdf` | 2.3 MB | Músicas natalinas |
| 4 | `cifras-quaresma` | Cifras de Músicas - Quaresma | `cifras-quaresma.pdf` | 2.0 MB | Período da Quaresma |
| 5 | `cifras-pascoal` | Cifras de Músicas - Páscoa | `cifras-pascoal.pdf` | 2.2 MB | Músicas pascais |
| 6 | `cifras-tempo-comum` | Cifras de Músicas - Tempo Comum | `cifras-tempo-comum.pdf` | 3.5 MB | Tempo ordinário |
| 7 | `cifras-partes-fixas` | Cifras de Músicas - Partes Fixas | `cifras-partes-fixas.pdf` | 1.8 MB | Partes da missa |
| 8 | `cifras-adoracao` | Cifras de Músicas - Adoração | `cifras-adoracao.pdf` | 2.4 MB | Adoração e louvor |
| 9 | `cifras-marianas` | Cifras de Músicas - Marianas | `cifras-marianas.pdf` | 2.1 MB | Músicas marianas |
| 10 | `cifras-que-nos-marcaram` | Cifras de Músicas que nos Marcaram | `cifras-que-nos-marcaram.pdf` | 2.7 MB | Músicas marcantes |
| 11 | `cifras-grupos-oracao` | Cifras de Músicas - Grupos de Oração | `cifras-grupos-oracao.pdf` | 2.2 MB | Para grupos de oração |
| 12 | `cifras-infantis` | Cifras de Músicas Infantis | `cifras-infantis.pdf` | 1.9 MB | Músicas infantis |

---

## 📂 Estrutura de Pastas Esperada

```
public/
├── ebooks/
│   ├── image.png
│   ├── musicasAdvento.png
│   ├── musicasNatal.png
│   └── ...outras imagens
│
└── pdfs/                          👈 CRIAR ESTA PASTA
    ├── colecao-completa-13-em-1.pdf
    ├── cifras-advento.pdf
    ├── cifras-natal.pdf
    ├── cifras-quaresma.pdf
    ├── cifras-pascoal.pdf
    ├── cifras-tempo-comum.pdf
    ├── cifras-partes-fixas.pdf
    ├── cifras-adoracao.pdf
    ├── cifras-marianas.pdf
    ├── cifras-que-nos-marcaram.pdf
    ├── cifras-grupos-oracao.pdf
    └── cifras-infantis.pdf
```

---

## 🔍 Verificar Mapeamento

### Método 1: Console JavaScript

```javascript
// Importar mapeamento
import { EBOOK_PDF_MAPPING, getEbookPdfInfo } from '../utils/ebookPdfMapping';

// Ver todos os mapeamentos
console.table(Object.values(EBOOK_PDF_MAPPING));

// Ver um específico
console.log(getEbookPdfInfo('cifras-advento'));
// Retorna: { id, title, pdfPath, pdfFileName, category, fileSize, description }

// Verificar se tem PDF
import { hasPdf } from '../utils/ebookPdfMapping';
console.log(hasPdf('cifras-advento')); // true
```

### Método 2: Verificar Arquivo

Abrir no navegador e verificar Status:

```
http://localhost:3000/pdfs/cifras-advento.pdf
```

**Esperado:**
- ✅ Status 200 (Encontrado)
- ❌ Status 404 (Não encontrado - verificar pasta/nome)

---

## 🗺️ Fluxo de Download

```
┌─────────────────────────────┐
│  USUÁRIO COMPRA eBooks     │
└────────────┬────────────────┘
             │
             ▼
┌─────────────────────────────┐
│  PAGAMENTO CONFIRMADO       │
└────────────┬────────────────┘
             │
             ▼
┌─────────────────────────────┐
│  authorizeMultipleDownloads │ ◄─ ebookDownloadService
│  - Valida PDFs              │
│  - Cria registro de acesso  │
│  - Define expiração (30d)   │
└────────────┬────────────────┘
             │
             ▼
┌─────────────────────────────┐
│  SALVA em localStorage      │
│  - ebook_download_history   │
│  - ebook_download_log       │
└────────────┬────────────────┘
             │
             ▼
┌─────────────────────────────┐
│  REDUX STATE ATUALIZADO     │
│  ebookDownload.authorized   │
└────────────┬────────────────┘
             │
             ▼
┌─────────────────────────────┐
│  USUÁRIO NAVEGA             │
│  /meus-downloads            │
└────────────┬────────────────┘
             │
             ▼
┌─────────────────────────────┐
│  EbookDownloadManager       │
│  Mostra eBooks disponíveis  │
└────────────┬────────────────┘
             │
             ▼
┌─────────────────────────────┐
│  CLICA EM "BAIXAR"          │
└────────────┬────────────────┘
             │
             ▼
┌─────────────────────────────┐
│  downloadEbook()            │
│  - Valida autorização       │
│  - Verifica expiração       │
│  - Incrementa contador      │
│  - Registra em log          │
└────────────┬────────────────┘
             │
             ▼
┌─────────────────────────────┐
│  BROWSER INICIA DOWNLOAD    │
│  /pdfs/cifras-advento.pdf   │
└─────────────────────────────┘
```

---

## 🎯 Objetos de Dados

### EbookPdfInfo (Mapeamento)

```javascript
{
  id: 'cifras-advento',
  title: 'Cifras de Músicas - Advento',
  pdfPath: '/pdfs/cifras-advento.pdf',           // Usado para download
  pdfFileName: 'Cifras-Advento.pdf',             // Nome do arquivo baixado
  category: 'Litúrgico',
  fileSize: 2.1,                                  // MB
  description: 'Cifras especiais para o período do Advento'
}
```

### DownloadRecord (localStorage)

```javascript
{
  ebookId: 'cifras-advento',
  ebookTitle: 'Cifras de Músicas - Advento',
  authorizedAt: '2026-04-22T10:30:00.000Z',
  expiresAt: '2026-05-22T10:30:00.000Z',         // 30 dias depois
  paymentMethod: 'pix',
  transactionId: 'pix-abc123xyz789',
  downloadCount: 2,                               // Já baixou 2x
  maxDownloads: 10,                               // Máximo 10
  lastDownloadAt: '2026-04-22T15:45:00.000Z'
}
```

### DownloadInfo (Info de Acesso)

```javascript
{
  authorized: true,                              // Tem permissão?
  isExpired: false,
  downloadCount: 2,                              // Já usou 2
  maxDownloads: 10,                              // Total disponível
  downloadsRemaining: 8,                         // Restam 8
  expiresAt: '2026-05-22T10:30:00.000Z',
  authorizedAt: '2026-04-22T10:30:00.000Z',
  message: '✅ Autorizado (2/10 downloads usados)'
}
```

---

## 🔐 Limites e Restrições

| Parâmetro | Valor | Descrição |
|-----------|-------|-----------|
| Max Downloads | 10 | Por autorização |
| Expiração | 30 dias | Após autorização |
| Max Logs | 500 | Registros mantidos |
| File Size Limite | Ilimitado | No frontend |

---

## 📝 Checklist de Setup

### Backend/Server

- [ ] Criar pasta `public/pdfs/`
- [ ] Colocar PDFs nela
- [ ] Verificar permissões de leitura
- [ ] Testar acesso via URL

### Frontend

- [ ] ✅ `ebookPdfMapping.js` criado
- [ ] ✅ `ebookDownloadService.js` criado
- [ ] ✅ `ebookDownloadSlice.js` criado
- [ ] ✅ `EbookDownloadManager.js` criado
- [ ] ✅ `store.js` atualizado
- [ ] Integrar com `Checkout.js`
- [ ] Criar página `/meus-downloads`

### Testes

- [ ] Autorizar download no console
- [ ] Verificar localStorage
- [ ] Teste de download
- [ ] Verificar expiração
- [ ] Teste de limite

---

## 🚀 Comandos Rápidos

### Criar Pasta PDFs

```bash
mkdir -p public/pdfs
```

### Verificar Existência de PDFs

```bash
ls -la public/pdfs/
```

### Teste no Terminal

```bash
# Simular criar um PDF de teste
echo "%PDF-1.4" > public/pdfs/test.pdf
```

---

## 📞 Referência Rápida

### Obter Informação

```javascript
import { getEbookPdfInfo, getPdfPath, getPdfFileName } from '../utils/ebookPdfMapping';

// Info completa
getEbookPdfInfo('cifras-advento');

// Só o caminho
getPdfPath('cifras-advento');
// '/pdfs/cifras-advento.pdf'

// Só o nome
getPdfFileName('cifras-advento');
// 'Cifras-Advento.pdf'
```

### Autorizar Downloads

```javascript
import { ebookDownloadService } from '../services/ebookDownloadService';

// Um
ebookDownloadService.authorizeDownload(ebookId, title, paymentInfo);

// Vários
ebookDownloadService.authorizeMultipleDownloads(ebooks, paymentInfo);
```

### Baixar Arquivo

```javascript
ebookDownloadService.downloadEbook(ebookId, title);
```

### Verificar Status

```javascript
ebookDownloadService.getDownloadInfo(ebookId);
ebookDownloadService.getDownloadStats();
ebookDownloadService.getAuthorizedDownloads();
```

---

## 🎓 Exemplos Reais

### Exemplo 1: Simular Compra

```javascript
// Simular compra de 2 eBooks
ebookDownloadService.authorizeMultipleDownloads([
  { id: 'cifras-advento', titulo: 'Cifras de Músicas - Advento' },
  { id: 'cifras-natal', titulo: 'Cifras de Músicas - Natal' }
], {
  method: 'pix',
  transactionId: 'pix-12345'
});

// Verificar
console.log(ebookDownloadService.getAuthorizedDownloads());
```

### Exemplo 2: Baixar e Acompanhar

```javascript
const ebookId = 'cifras-advento';

// Verificar se pode baixar
if (ebookDownloadService.hasDownloadAuthorization(ebookId)) {
  // Fazer download
  const result = ebookDownloadService.downloadEbook(
    ebookId,
    'Cifras de Músicas - Advento'
  );
  
  if (result.success) {
    // Ver novo status
    const info = ebookDownloadService.getDownloadInfo(ebookId);
    console.log(`${info.downloadCount}/${info.maxDownloads} usados`);
  }
}
```

### Exemplo 3: Monitorar Expiração

```javascript
const authorized = ebookDownloadService.getAuthorizedDownloads();

authorized.forEach(ebook => {
  const info = ebookDownloadService.getDownloadInfo(ebook.ebookId);
  const daysLeft = Math.ceil(
    (new Date(info.expiresAt) - new Date()) / (1000 * 60 * 60 * 24)
  );
  
  console.log(`${ebook.ebookTitle}: ${daysLeft} dias restantes`);
});
```

---

## 💾 Arquivos Envolvidos

| Arquivo | Tipo | Descrição |
|---------|------|-----------|
| `ebookPdfMapping.js` | Util | Mapeamento eBook → PDF |
| `ebookDownloadService.js` | Service | Lógica de download |
| `ebookDownloadSlice.js` | Redux | Estado global |
| `EbookDownloadManager.js` | Component | UI de downloads |
| `store.js` | Redux | Store config |
| `Checkout.js` | Component | Integração pagamento |
| `EBOOK_DOWNLOAD_MAPPING.md` | Docs | Documentação |
| `EBOOK_DOWNLOAD_QUICK_SETUP.md` | Docs | Setup rápido |

---

**Pronto para usar!** 🚀

