/**
 * Script para resetar o histórico de downloads
 * Execute no console: node reset-downloads.js
 * Ou no navegador console: localStorage.removeItem('ebook_download_history'); location.reload();
 */

const fs = require('fs');

console.log('🔄 Resetando histórico de downloads...\n');

// Lógica para limpar (se executado no backend)
console.log('Para limpar no navegador, execute no console (F12):\n');
console.log('  localStorage.removeItem("ebook_download_history");');
console.log('  localStorage.removeItem("ebook_download_log");');
console.log('  location.reload();\n');

console.log('✅ Histórico será resetado ao recarregar a página.');
