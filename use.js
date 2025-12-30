const { loadData } = require('./modules/loader');
const { sortIgnoringSpaces } = require('./modules/sorter');
const fs = require('./fs-module'); 
const path = require('path');

(async function main() {
  const url = 'https://jsonplaceholder.typicode.com/users';
  console.log('Loading users...');
  const res = await loadData(url);
  if (res.error) {
    console.error('Error loading users:', res.error);
    return;
  }
  const users = res.data;
  const names = users.map(u => u.name);
  const emails = users.map(u => u.email);

  const sortedNames = sortIgnoringSpaces(names);

  const base = path.join(process.cwd(), 'users');
  await fs.createFolderAsync(base);

  const namesPath = path.join(base, 'names.txt');
  const emailsPath = path.join(base, 'emails.txt');

  await fs.overwriteFileAsync(namesPath, sortedNames.join('\n'));
  await fs.overwriteFileAsync(emailsPath, emails.join('\n'));

  console.log('Created users/names.txt and users/emails.txt');
})();