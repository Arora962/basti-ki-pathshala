// Minimal seed script to create an admin record placeholder (no auth system implemented)
const fs = require('fs');
const path = require('path');

const out = {
  email: process.env.ADMIN_EMAIL || 'admin@example.com',
  password: process.env.ADMIN_PASSWORD || 'changeme'
};

const file = path.resolve(__dirname, '..', 'ADMIN.json');
fs.writeFileSync(file, JSON.stringify(out, null, 2));
console.log('Wrote', file);
