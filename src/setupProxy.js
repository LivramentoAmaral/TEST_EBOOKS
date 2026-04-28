/**
 * Proxy para servir PDFs com autenticação durante desenvolvimento
 */

const path = require('path');
const fs = require('fs');

module.exports = (app) => {
  // Mapa de PDFs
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
    'cifras-grupos-oracao': '9. GRUPO DE ORAÇÃO - pdf.pdf',
    'cifras-infantis': '12. INFANTIS - pdf.pdf',
    'cifras-fingerstyle': 'FINGERSTYLE.pdf',
    'cifras-musicas-extras': '13-EXTRA.pdf',
  };

  // ===== ROTA DIRETA PARA PDFS (para downloads gratuitos) =====
  app.get('/ebbokspdfs/:filename', (req, res) => {
    const filename = req.params.filename;
    
    console.log(`📥 [DEV] Requisição de PDF direto: ${filename}`);
    
    // Procurar arquivo em public/ebbokspdfs
    const filePath = path.join(__dirname, '..', 'public', 'ebbokspdfs', filename);

    if (!fs.existsSync(filePath)) {
      console.error(`❌ [DEV] Arquivo não encontrado: ${filePath}`);
      return res.status(404).send('PDF não encontrado');
    }

    console.log(`✅ [DEV] Servindo PDF direto: ${filename}`);

    // Headers para download seguro
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.setHeader('Cache-Control', 'public, max-age=3600');

    res.sendFile(filePath, (err) => {
      if (err) {
        console.error(`❌ [DEV] Erro ao servir PDF: ${err.message}`);
        if (!res.headersSent) {
          res.status(500).send('Erro ao servir arquivo');
        }
      } else {
        console.log(`✅ [DEV] PDF enviado com sucesso: ${filename}`);
      }
    });
  });

  // Rota protegida de download durante desenvolvimento
  app.get('/api/download/:ebookId', (req, res) => {
    const { ebookId } = req.params;
    const token = req.query.token || req.headers['x-auth-token'];

    console.log(`📥 [DEV] Requisição de download protegido: ${ebookId}`);
    console.log(`   Token: ${token ? 'Presente' : 'Ausente'}`);

    // Validar token
    if (!token) {
      console.warn(`❌ Acesso negado: sem autenticação`);
      return res.status(401).json({ 
        error: 'Não autorizado',
        message: 'Token de autenticação ausente' 
      });
    }

    const fileName = EBOOK_FILES[ebookId];
    
    if (!fileName) {
      console.warn(`❌ eBook não encontrado: ${ebookId}`);
      return res.status(404).json({ 
        error: 'eBook não encontrado',
        ebookId 
      });
    }

    // Procurar arquivo em public/ebbokspdfs
    const filePath = path.join(__dirname, '..', 'public', 'ebbokspdfs', fileName);

    if (!fs.existsSync(filePath)) {
      console.error(`❌ Arquivo não encontrado: ${filePath}`);
      return res.status(404).json({ 
        error: 'Arquivo não encontrado',
        requested: fileName,
        path: filePath
      });
    }

    console.log(`✅ [DEV] Servindo PDF protegido: ${fileName}`);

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
        console.log(`✅ [DEV] PDF enviado com sucesso: ${fileName}`);
      }
    });
  });
};

