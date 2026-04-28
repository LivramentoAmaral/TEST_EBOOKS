/**
 * Script para copiar PDFs de src/ebbokspdfs para public/ebbokspdfs
 * Executado antes do build para garantir que os PDFs estejam disponíveis em produção
 */

const fs = require('fs');
const path = require('path');

const sourceDir = path.join(__dirname, 'src/ebbokspdfs');
const destDir = path.join(__dirname, 'public/ebbokspdfs');

console.log('📁 Copiando PDFs...');
console.log(`📂 De: ${sourceDir}`);
console.log(`📂 Para: ${destDir}`);

// Criar pasta de destino se não existir
if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
  console.log('✅ Pasta public/ebbokspdfs criada');
}

// Listar e copiar arquivos
let sourceExists = false;
try {
  const sourceFiles = fs.readdirSync(sourceDir);
  sourceExists = sourceFiles.length > 0;
} catch (e) {
  console.log('⚠️  Pasta src/ebbokspdfs não encontrada, usando PDFs existentes em public/ebbokspdfs');
}

if (sourceExists) {
  const files = fs.readdirSync(sourceDir);
  let copiedCount = 0;

  files.forEach((file) => {
    if (file.endsWith('.pdf')) {
      const sourcePath = path.join(sourceDir, file);
      const destPath = path.join(destDir, file);

      fs.copyFileSync(sourcePath, destPath);
      console.log(`✅ ${file}`);
      copiedCount++;
    }
  });

  console.log(`\n✨ ${copiedCount} PDFs copiados com sucesso!`);
}

// Listar arquivos no destino
const result = fs.readdirSync(destDir).filter(f => f.endsWith('.pdf'));
console.log(`\n📊 PDFs disponíveis em public/ebbokspdfs:`);
result.forEach((file) => {
  const stats = fs.statSync(path.join(destDir, file));
  const sizeMB = (stats.size / 1024 / 1024).toFixed(2);
  console.log(`  • ${file} (${sizeMB} MB)`);
});

console.log(`\n✅ Total: ${result.length} PDFs`);
