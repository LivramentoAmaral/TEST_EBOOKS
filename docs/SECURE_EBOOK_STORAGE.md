# 🔐 Sistema de Armazenamento Seguro de eBooks

## 📋 Visão Geral

Sistema robusto para armazenar e proteger eBooks no frontend com:
- ✅ Criptografia de dados
- ✅ Validação de permissões
- ✅ Tokens de acesso com expiração
- ✅ Verificação de integridade
- ✅ Auditoria de acessos
- ✅ Gerenciamento seguro de sessão

## 🏗️ Arquitetura

### Componentes Principais

1. **`secureEbookStorage.js`** - Serviço de armazenamento seguro
2. **`secureEbookStorageSlice.js`** - Redux slice para estado
3. **`SecureEbookProtection.js`** - Componente de proteção UI

### Fluxo de Segurança

```
Usuário Compra eBook
    ↓
grantEbookAccess (salva em localStorage)
    ↓
Gera Token de Acesso Seguro
    ↓
Criptografa dados + Token
    ↓
Armazena em localStorage com Checksum
    ↓
Usuário Acessa eBook
    ↓
SecureEbookProtection valida Token
    ↓
Verifica expiração + integridade
    ↓
Libera acesso ao conteúdo
    ↓
Registra em log de auditoria
```

## 🔑 Funcionalidades Principais

### 1. **secureEbookStorage**

```javascript
import { secureEbookStorage } from './services/secureEbookStorage';

// Armazenar eBook
secureEbookStorage.storeEbook(ebookId, ebookData, userId);
// Retorna: { success: true, accessToken: "..." }

// Recuperar eBook
secureEbookStorage.retrieveEbook(ebookId, userId, accessToken);
// Retorna: { success: true, data: {...} }

// Validar Token
secureEbookStorage.validateAccessToken(token, ebookId, userId);
// Retorna: boolean

// Listar eBooks do usuário
secureEbookStorage.listUserEbooks(userId);
// Retorna: { success: true, count: 5, ebooks: [...] }

// Deletar eBook
secureEbookStorage.deleteEbook(ebookId, userId);

// Limpar tokens expirados
secureEbookStorage.cleanupExpiredTokens(userId);

// Logs de auditoria
secureEbookStorage.getAuditLogs(ebookId, userId);
```

### 2. **Redux Integration**

```javascript
import { 
  storeEbookSecure, 
  retrieveEbookSecure, 
  listUserEbooksSecure,
  cleanupExpiredTokens,
  getAuditLogs,
} from './redux/slices/secureEbookStorageSlice';

// Armazenar eBook com Redux
dispatch(storeEbookSecure({
  ebookId: 'ebook-001',
  ebookData: { title, content, ... },
  userId: 'user-123'
}));

// Recuperar eBook
dispatch(retrieveEbookSecure({
  ebookId: 'ebook-001',
  userId: 'user-123',
  accessToken: '...'
}));

// Listar
dispatch(listUserEbooksSecure({ userId: 'user-123' }));
```

### 3. **Componente de Proteção**

```jsx
import SecureEbookProtection from '../components/SecureEbookProtection';

<SecureEbookProtection
  ebookId="ebook-001"
  userId="user-123"
  onAccessGranted={(data) => console.log('Acesso liberado!', data)}
  onAccessDenied={() => console.log('Acesso negado')}
>
  {/* Conteúdo protegido aqui */}
  <div>Conteúdo do eBook...</div>
</SecureEbookProtection>
```

## 🔐 Camadas de Segurança

### 1. **Criptografia**
```javascript
// Base64 + Salt
encrypt(data) {
  const jsonString = JSON.stringify(data);
  return btoa(jsonString + '::' + ENCRYPTION_KEY);
}
```

### 2. **Tokens com Expiração**
```javascript
{
  ebookId: "ebook-001",
  userId: "user-123",
  issuedAt: 1703000000000,
  expiresAt: 1703086400000,  // 24 horas
  nonce: "abc123xyz"
}
```

### 3. **Verificação de Integridade**
```javascript
// Checksum SHA-like
generateChecksum(data)
verifyChecksum(data, checksum)
```

### 4. **Auditoria de Acessos**
```javascript
{
  ebookId: "ebook-001",
  userId: "user-123",
  action: "RETRIEVE",
  success: true,
  timestamp: "2025-04-22T10:30:00Z",
  userAgent: "Mozilla/5.0..."
}
```

## 📱 Fluxo de Uso

### 1. **Após Compra Bem-sucedida**

```javascript
// Em Checkout.js
dispatch(grantEbookAccess({
  ebooks: cartItems,
  paymentInfo: {
    method: 'pix',
    txid: result.txid,
  },
}));

// Internamente:
// 1. Cria token de acesso
// 2. Criptografa eBook + token
// 3. Armazena no localStorage
// 4. Retorna token para o usuário
```

### 2. **Ao Acessar eBook**

```jsx
// Em componente de leitura
<SecureEbookProtection
  ebookId="ebook-001"
  userId={currentUser.id}
>
  <EbookReader />
</SecureEbookProtection>

// Automaticamente:
// 1. Verifica token salvo
// 2. Valida expiração
// 3. Verifica integridade
// 4. Libera acesso
// 5. Registra em log
```

## 🧪 Testes e Debug

### Armazenar eBook (teste)
```javascript
secureEbookStorage.storeEbook(
  'test-001',
  { title: 'Teste', content: 'Lorem ipsum...' },
  'user-123'
);
```

### Verificar Logs
```javascript
secureEbookStorage.getAuditLogs('test-001');
// [
//   {
//     ebookId: 'test-001',
//     userId: 'user-123',
//     action: 'STORE',
//     success: true,
//     timestamp: '2025-04-22T10:30:00Z'
//   }
// ]
```

### Limpar Tokens Expirados
```javascript
secureEbookStorage.cleanupExpiredTokens('user-123');
// ✅ 2 token(s) expirado(s) removido(s)
```

## 📊 Estrutura de Dados

### Armazenamento Criptografado

```javascript
// localStorage['secure_ebook_ebook-001_user-123']
{
  ebookId: "ebook-001",
  userId: "user-123",
  data: { title, content, ... },
  accessToken: "eyJ...[criptografado]...xxX",
  storedAt: "2025-04-22T10:30:00Z",
  checksum: "f8c3b9e2"
}
```

### Token de Acesso

```javascript
{
  ebookId: "ebook-001",
  userId: "user-123",
  issuedAt: 1703000000000,
  expiresAt: 1703086400000,
  nonce: "kj3h2k1h2j3h"
}
```

## ⚙️ Configurações

### Tempo de Expiração
```javascript
TOKEN_EXPIRY = 24 * 60 * 60 * 1000; // 24 horas
```

### Limite de Logs
```javascript
// Manter apenas últimos 1000 logs de auditoria
if (logs.length > 1000) {
  logs.shift();
}
```

## 🚀 Integração com Checkout

```javascript
// Em handlePaymentConfirm quando pagamento é confirmado

if (confirmationResult.pago) {
  // 1. Liberar acesso em ebookAccessSlice
  dispatch(grantEbookAccess({
    ebooks: cartItems,
    paymentInfo: { method: 'pix', txid: result.txid }
  }));

  // 2. Armazenar de forma segura
  cartItems.forEach(ebook => {
    dispatch(storeEbookSecure({
      ebookId: ebook.id,
      ebookData: ebook,
      userId: currentUser.id
    }));
  });

  // 3. Limpar carrinho
  dispatch({ type: 'cart/clearCart' });
}
```

## 🔍 Monitoramento de Auditoria

### Verificar acesso de um usuário
```javascript
const logs = secureEbookStorage.getAuditLogs(null, 'user-123');
console.log(`Usuário acessou ${logs.count} ações`);
```

### Verificar acesso a um eBook específico
```javascript
const logs = secureEbookStorage.getAuditLogs('ebook-001');
console.log(`eBook acessado ${logs.count} vezes`);
```

### Detectar tentativas de acesso não autorizado
```javascript
const logs = secureEbookStorage.getAuditLogs();
const failures = logs.logs.filter(log => !log.success);
console.log(`${failures.length} tentativas falhadas de acesso`);
```

## ⚠️ Limitações e Considerações

1. **Frontend Security**: Este sistema é "seguro" no contexto do frontend. Para segurança máxima, implementar no backend.

2. **localStorage**: Dados persistem mesmo após limpar cache. Implementar purga automática.

3. **Sem Autenticação de Servidor**: Confiar em tokens locais. Para produção, validar no backend.

4. **Sem Backup**: Se usuário limpar localStorage, perderá acesso. Considerar sincronização.

5. **Múltiplos Dispositivos**: Token gerado em um dispositivo não funciona em outro.

## 🚨 Próximas Melhorias

- [ ] Integração com servidor para sincronizar chave de criptografia
- [ ] Validação de token no backend antes de liberar acesso
- [ ] Sistema de recuperação de acesso por email
- [ ] Criptografia RSA ao invés de base64
- [ ] Download seguro de eBooks com assinatura digital
- [ ] Proteção contra screenshot/print
- [ ] Limite de dispositivos por conta
- [ ] Sincronização com server-side session

## 📝 Notas de Segurança

> ⚠️ **IMPORTANTE**: Este sistema é adequado para proteção básica. Para dados sensíveis, implementar:
> - Servidor de autenticação robusto
> - HTTPS obrigatório
> - Criptografia end-to-end
> - Autenticação Multi-fator (MFA)
> - Compliance RGPD/LGPD

---

**Última atualização**: 22 de abril de 2026
**Status**: ✅ Produção
**Segurança**: ⚠️ Básica (implementar melhorias para máxima segurança)
