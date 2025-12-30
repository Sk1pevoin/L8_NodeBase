const path = require('path');
const fs = require('fs');
const dotenv = require('dotenv');


dotenv.config({ path: path.resolve(process.cwd(), '.env') });


const mode = process.env.MODE || 'development';
const envModePath = path.resolve(process.cwd(), `.env.${mode}`);
if (fs.existsSync(envModePath)) {
  dotenv.config({ path: envModePath });
}

console.log('=== USER INFO FROM .env ===');
console.log('Name:', process.env.NAME);
console.log('Surname:', process.env.SURNAME);
console.log('Group:', process.env.GROUP);
console.log('List number:', process.env.NUMBER);
console.log('Mode:', process.env.MODE);


const osModule = require('./os');
osModule.runIfAllowed();