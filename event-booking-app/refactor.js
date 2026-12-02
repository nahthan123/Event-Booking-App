const fs = require('fs');

function refactorFile(path) {
  let data = fs.readFileSync(path, 'utf8');

  // Specific size change for HomeScreen
  if (path.includes('HomeScreen')) {
    data = data.replace(/categoryIcon: \{ width: 125, height: 48 \}/g, 'categoryIcon: { width: 145, height: 55 }');
  }

  // Add import if not exists
  if (!data.includes('appColor')) {
    // try finding the relative path
    let relative = '../../constants/appColor';
    if (path.includes('TabNavigator')) relative = '../constants/appColor';
    
    data = data.replace(/(import .* from 'react-native';)/, "\\nimport { appColor } from '" + relative + "';");
  }

  // Replace colors
  const colorMap = {
    "'#5669FF'": "appColor.primary",
    "'#FFFFFF'": "appColor.white",
    "'#120D26'": "appColor.text",
    "'#747688'": "appColor.grayText",
    "'#00F8FF15'": "appColor.cyanBg",
    "'#00F8FF'": "appColor.cyan",
    "'#D3D4E2'": "appColor.shadow",
    "'#000000'": "appColor.black",
    "'#000'": "appColor.black",
    "'#F0635A'": "appColor.red"
  };

  for (const [hex, constant] of Object.entries(colorMap)) {
    // Regex to match case-insensitive color codes inside single quotes
    const regex = new RegExp(hex, "gi");
    data = data.replace(regex, constant);
  }

  fs.writeFileSync(path, data, 'utf8');
}

refactorFile('src/screens/home/HomeScreen.tsx');
refactorFile('src/navigators/TabNavigator.tsx');
