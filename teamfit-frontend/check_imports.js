import fs from 'fs';

const files = [
  'src/components/common/Navbar.tsx',
  'src/components/common/Layout.tsx',
  'src/pages/Dashboard.tsx'
];

files.forEach(file => {
  console.log(`\n=== ${file} ===`);
  try {
    const content = fs.readFileSync(file, 'utf8');
    const imports = content.match(/import .* from .*/g);
    if (imports) {
      imports.forEach(imp => console.log(imp));
    }
  } catch(e) {
    console.log('Error:', e.message);
  }
});
