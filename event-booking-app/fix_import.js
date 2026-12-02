const fs = require('fs');

function fix(path) {
  let data = fs.readFileSync(path, 'utf8');
  data = data.replace(/\\nimport/g, '\nimport');
  fs.writeFileSync(path, data, 'utf8');
}

fix('src/screens/home/HomeScreen.tsx');
fix('src/navigators/TabNavigator.tsx');
