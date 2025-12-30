const fs = require('fs');
const path = require('path');

function ensureDirSync(dirPath) {
  if (!fs.existsSync(dirPath)) fs.mkdirSync(dirPath, { recursive: true });
}

function writeFileSync(filePath, content) {
  ensureDirSync(path.dirname(filePath));
  fs.appendFileSync(filePath, String(content), 'utf8');
}

function readFileSync(filePath) {
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, 'utf8') : null;
}

function overwriteFileSync(filePath, content) {
  ensureDirSync(path.dirname(filePath));
  fs.writeFileSync(filePath, String(content), 'utf8');
}

function deleteFileSync(filePath) {
  if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
}

function cleanFileSync(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, 'utf8');
  const cleaned = content.replace(/\d+/g, '').toLowerCase();
  fs.writeFileSync(filePath, cleaned, 'utf8');
}

function copyFileSync(src, dest) {
  ensureDirSync(path.dirname(dest));
  fs.copyFileSync(src, dest);
}

function createFolderSync(dirPath) {
  ensureDirSync(dirPath);
}

function removeFolderSync(dirPath) {
  if (fs.existsSync(dirPath)) fs.rmSync(dirPath, { recursive: true, force: true });
}

function listAllFilesSync(root = process.cwd(), exclude = ['node_modules', '.git', '.env', '.env.*']) {
  const results = [];
  function walk(dir) {
    const items = fs.readdirSync(dir);
    for (const item of items) {
      if (exclude.some(ex => item === ex || item.startsWith(ex.replace(/\*$/, '')))) continue;
      const full = path.join(dir, item);
      const stat = fs.statSync(full);
      if (stat.isDirectory()) walk(full);
      else results.push(full);
    }
  }
  walk(root);
  return results;
}

function cleanProjectSync(root = process.cwd(), exclude = ['node_modules', '.git', '.env', '.env.*']) {
  const items = fs.readdirSync(root);
  for (const item of items) {
    if (exclude.some(ex => item === ex || item.startsWith(ex.replace(/\*$/, '')))) continue;
    const full = path.join(root, item);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) fs.rmSync(full, { recursive: true, force: true });
    else fs.unlinkSync(full);
  }
}

module.exports = {
  writeFileSync,
  readFileSync,
  overwriteFileSync,
  deleteFileSync,
  cleanFileSync,
  copyFileSync,
  createFolderSync,
  removeFolderSync,
  listAllFilesSync,
  cleanProjectSync
};