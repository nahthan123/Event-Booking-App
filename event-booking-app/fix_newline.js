const fs = require('fs');
const filesToRefactor = [
  'src/screens/auth/LoginScreen.tsx',
  'src/screens/auth/SignUpScreen.tsx',
  'src/screens/auth/ResetPasswordScreen.tsx',
  'src/screens/auth/VerificationScreen.tsx'
];
filesToRefactor.forEach(path => {
  if (!fs.existsSync(path)) return;
  let data = fs.readFileSync(path, 'utf8');
  data = data.replace(/\\nimport/g, '\nimport');
  fs.writeFileSync(path, data, 'utf8');
});
