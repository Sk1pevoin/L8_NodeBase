const fs = require('fs/promises');
const path = require('path');
const { existsSync } = require('fs');

async function ensureDir(dirPath) {
  if (!existsSync(dirPath)) await fs.mkdir(dirPath, { recursive: true });
}

async function writeFileAsync(filePath, content) {
  await ensureDir(path.dirname(filePath));
  await fs.appendFile(filePath, String(content), 'utf8');
}

async function readFileAsync(filePath) {
  try {
    return await fs.readFile(filePath, 'utf8');
  } catch (e) {
    return null;
  }
}

async function overwriteFileAsync(filePath, content) {
  await ensureDir(path.dirname(filePath));
  await fs.writeFile(filePath, String(content), 'utf8');
}

async function deleteFileAsync(filePath) {
  try { await fs.unlink(filePath); } catch (e) {}
}

async function cleanFileAsync(filePath) {
  try {
    const content = await fs.readFile(filePath, 'utf8');
    const cleaned = content.replace(/\d+/g, '').toLowerCase();
    await fs.writeFile(filePath, cleaned, 'utf8');
  } catch (e) {}
}

async function copyFileAsync(src, dest) {
  await ensureDir(path.dirname(dest));
  await fs.copyFile(src, dest);
}

async function createFolderAsync(dirPath) {
  await fs.mkdir(dirPath, { recursive: true });
}

async function removeFolderAsync(dirPath) {
  try { await fs.rm(dirPath, { recursive: true, force: true }); } catch (e) {}
}

async function listAllFilesAsync(root = process.cwd(), exclude = ['node_modules', '.git', '.env', '.env.*']) {
  const results = [];
  async function walk(dir) {
    const items = await fs.readdir(dir);
    for (const item of items) {
      if (exclude.some(ex => item === ex || item.startsWith(ex.replace(/\*$/, '')))) continue;
      const full = path.join(dir, item);
      const stat = await fs.stat(full);
      if (stat.isDirectory()) await walk(full);
      else results.push(full);
    }
  }
  await walk(root);
  return results;
}

async function cleanProjectAsync(root = process.cwd(), exclude = ['node_modules', '.git', '.env', '.env.*']) {
  const items = await fs.readdir(root);
  for (const item of items) {
    if (exclude.some(ex => item === ex || item.startsWith(ex.replace(/\*$/, '')))) continue;
    const full = path.join(root, item);
    const stat = await fs.stat(full);
    if (stat.isDirectory()) await fs.rm(full, { recursive: true, force: true });
    else await fs.unlink(full);
  }
}

module.exports = {
  writeFileAsync,
  readFileAsync,
  overwriteFileAsync,
  deleteFileAsync,
  cleanFileAsync,
  copyFileAsync,
  createFolderAsync,
  removeFolderAsync,
  listAllFilesAsync,
  cleanProjectAsync
};