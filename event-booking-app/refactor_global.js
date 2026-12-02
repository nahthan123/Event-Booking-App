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

  // Add import if not exists
  if (!data.includes('globalStyles')) {
    data = data.replace(/(import .* from 'react-native';)/, "\\nimport { globalStyles } from '../../constants/globalStyles';");
  }

  // Replace styles.xyz with globalStyles.xyz in JSX
  const stylesToReplace = [
    'container',
    'title',
    'primaryButton',
    'primaryButtonContent',
    'primaryButtonText',
    'arrowIconContainer'
  ];

  stylesToReplace.forEach(style => {
    const regex = new RegExp('styles\\.' + style, 'g');
    data = data.replace(regex, 'globalStyles.' + style);
  });

  // Specifically for ResetPassword and Verification, we can also replace subtitle, header, backButton
  if (path.includes('ResetPassword') || path.includes('Verification')) {
    const moreStyles = ['subtitle', 'header', 'backButton'];
    moreStyles.forEach(style => {
      const regex = new RegExp('styles\\.' + style, 'g');
      data = data.replace(regex, 'globalStyles.' + style);
    });
  }

  fs.writeFileSync(path, data, 'utf8');
});
