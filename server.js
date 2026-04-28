const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

console.log('🚀 Starting server...');
console.log('📂 __dirname:', __dirname);
console.log('📦 PORT:', PORT);
console.log('🌍 NODE_ENV:', process.env.NODE_ENV);

// Verificar se a pasta build existe
const fs = require('fs');
const buildPath = path.join(__dirname, 'build');
if (fs.existsSync(buildPath)) {
  console.log('✅ Build folder exists');
  const files = fs.readdirSync(buildPath);
  console.log(`📄 Files in build: ${files.slice(0, 5).join(', ')}...`);
} else {
  console.error('❌ Build folder NOT found!');
  process.exit(1);
}

// Parser JSON
app.use(express.json());

// ===== ROTA EXPLÍCITA PARA PDFS =====
app.get('/ebbokspdfs/:filename', (req, res) => {
  const filename = req.params.filename;
  
  console.log(`📥 Requisição de PDF: ${filename}`);
  
  // Tentar encontrar o arquivo em várias localizações
  const possiblePaths = [
    path.join(__dirname, 'build', 'ebbokspdfs', filename),
    path.join(__dirname, 'public', 'ebbokspdfs', filename),
    path.join(__dirname, 'src', 'ebbokspdfs', filename),
  ];
  
  let filePath = null;
  for (const p of possiblePaths) {
    if (fs.existsSync(p)) {
      filePath = p;
      break;
    }
  }
  
  if (!filePath) {
    // Tentar correspondência mais flexível: procurar por arquivos parecidos (normalizando acentos/minúsculas)
    const searchDirs = [path.join(__dirname, 'build', 'ebbokspdfs'), path.join(__dirname, 'public', 'ebbokspdfs'), path.join(__dirname, 'src', 'ebbokspdfs')];
    const normalize = (s) => s.normalize && s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
    const target = normalize(filename);

    for (const dir of searchDirs) {
      if (!fs.existsSync(dir)) continue;
      const items = fs.readdirSync(dir);
      const match = items.find((it) => normalize(it) === target || normalize(it).includes(target) || target.includes(normalize(it)));
      if (match) {
        filePath = path.join(dir, match);
        break;
      }
    }

    if (!filePath) {
      console.error(`❌ PDF não encontrado em nenhuma pasta: ${filename}`);
      console.log(`   Procurou em: ${possiblePaths.join(', ')}`);
      return res.status(404).send('PDF não encontrado');
    }
  }
  
  console.log(`✅ Servindo PDF: ${filename} de ${filePath}`);
  
  // Configurar headers corretos
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
  res.setHeader('Cache-Control', 'public, max-age=3600');
  
  // Enviar arquivo
  res.sendFile(filePath);
});

// Servir arquivos estáticos - build primeiro, depois public
app.use(express.static(path.join(__dirname, 'build')));
app.use(express.static(path.join(__dirname, 'public')));

// ===== ROTA PROTEGIDA DE DOWNLOAD =====
app.get('/api/download/:ebookId', (req, res) => {
  const { ebookId } = req.params;
  const authToken = req.query.token || req.headers['x-auth-token'];

  console.log(`📥 Requisição de download: ${ebookId}`);
  console.log(`   Token: ${authToken ? 'Presente' : 'Ausente'}`);

  // Validar token (pode ser um hash MD5 simples do ebookId + timestamp)
  // Em produção, usar JWT ou session storage
  if (!authToken) {
    console.warn(`❌ Acesso negado: sem autenticação`);
    return res.status(401).json({ 
      error: 'Não autorizado',
      message: 'Token de autenticação ausente' 
    });
  }

  // Mapa de PDFs com nomes codificados
  const EBOOK_FILES = {
    'colecao-completa-13-1': 'COLEÇÃO COMPLETA - 13 em 1 - pdf.pdf',
    'cifras-advento': '1. ADVENTO - pdf.pdf',
    'cifras-natal': '2. NATAL - pdf.pdf',
    'cifras-quaresma': '3. QUARESMA - pdf.pdf',
    'cifras-pascoal': '4. PÁSCOA - pdf.pdf',
    'cifras-tempo-comum': '5. TEMPO COMUM - pdf.pdf',
    'cifras-partes-fixas': '6. PARTES FIXAS - pdf.pdf',
    'cifras-adoracao': '8. ADORAÇÃO - pdf.pdf',
    'cifras-marianas': '7. MARIANAS - pdf.pdf',
    'cifras-que-nos-marcaram': '11. MARCANTES - pdf.pdf',
    'cifras-mais-conhecidas': '10. MAIS CONHECIDAS - pdf.pdf',
    'cifras-grupos-oracao': '9. GRUPO DE ORAÇÃO - pdf.pdf',
    'cifras-infantis': '12. INFANTIS - pdf.pdf',
    'cifras-fingerstyle': 'FINGERSTYLE.pdf',
    'cifras-musicas-extras': '13-EXTRA.pdf',
  };

  const fileName = EBOOK_FILES[ebookId];
  
  if (!fileName) {
    console.warn(`❌ eBook não encontrado: ${ebookId}`);
    return res.status(404).json({ 
      error: 'eBook não encontrado',
      ebookId 
    });
  }

  // Caminho do PDF (em public para produção, ou src para desenvolvimento)
  let filePath = path.join(__dirname, 'build', 'ebbokspdfs', fileName);
  
  // Fallback para desenvolvimento
  if (!fs.existsSync(filePath)) {
    filePath = path.join(__dirname, 'public', 'ebbokspdfs', fileName);
  }

  // Última tentativa
  if (!fs.existsSync(filePath)) {
    // Procurar por correspondência tolerante (removendo acentos/minúsculas)
    const searchDirs = [path.join(__dirname, 'build', 'ebbokspdfs'), path.join(__dirname, 'public', 'ebbokspdfs')];
    const normalize = (s) => s && s.normalize ? s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase() : (s || '').toLowerCase();
    const target = normalize(fileName);
    let found = null;
    for (const dir of searchDirs) {
      if (!fs.existsSync(dir)) continue;
      const items = fs.readdirSync(dir);
      const match = items.find((it) => normalize(it) === target || normalize(it).includes(target) || target.includes(normalize(it)));
      if (match) {
        found = path.join(dir, match);
        break;
      }
    }

    if (!found) {
      console.error(`❌ Arquivo não encontrado: ${filePath}`);
      return res.status(404).json({ 
        error: 'Arquivo não encontrado',
        requested: fileName 
      });
    }
    filePath = found;
  }

  console.log(`✅ Servindo PDF: ${fileName}`);

  // Headers para download seguro
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename*=UTF-8''${encodeURIComponent(fileName)}`);
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');

  res.sendFile(filePath, (err) => {
    if (err) {
      console.error(`❌ Erro ao servir PDF: ${err.message}`);
      if (!res.headersSent) {
        res.status(500).json({ error: 'Erro ao servir arquivo' });
      }
    } else {
      console.log(`✅ PDF enviado com sucesso: ${fileName}`);
    }
  });
});

// Health check endpoint para Railway
app.get('/health', (req, res) => {
  res.status(200).json({ 
    status: 'ok', 
    port: PORT,
    timestamp: new Date().toISOString()
  });
});

// Para qualquer requisição não correspondida, retornar o index.html (SPA fallback)
// Exceto para rotas de API e arquivos estáticos conhecidos
app.use((req, res) => {
  // Rotas que devem retornar 404
  const apiRoutes = ['/ebbokspdfs/', '/api/', '/health'];
  const isApiRoute = apiRoutes.some(route => req.url.startsWith(route));
  
  if (isApiRoute) {
    return res.status(404).send('Recurso não encontrado');
  }
  
  // Para outras rotas, servir index.html (SPA)
  res.sendFile(path.join(__dirname, 'build', 'index.html'));
});

// Bind em 0.0.0.0 para aceitar conexões externas
const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Server is running on port ${PORT}`);
  console.log(`🌐 Access: http://0.0.0.0:${PORT}`);
  console.log(`📦 NODE_ENV: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🚀 Ready to accept connections`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('⚠️ SIGTERM received, closing server...');
  server.close(() => {
    console.log('✅ Server closed');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('⚠️ SIGINT received, closing server...');
  server.close(() => {
    console.log('✅ Server closed');
    process.exit(0);
  });
});
