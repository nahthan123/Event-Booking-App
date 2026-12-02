
const fs = require('fs');
let data = fs.readFileSync('src/navigators/TabNavigator.tsx', 'utf8');
data = data.replace(/<View style=\{\{[\s\S]*?width: 20,[\s\S]*?height: 20,[\s\S]*?backgroundColor: '#FFF',[\s\S]*?borderRadius: 5,[\s\S]*?justifyContent: 'center',[\s\S]*?alignItems: 'center'[\s\S]*?\}\}>[\s\S]*?<Ionicons name="add" size=\{24\} color="#5669FF" \/>[\s\S]*?<\/View>/g, '<View style={{ width: 18, height: 18, backgroundColor: \'#FFF\', borderRadius: 4, justifyContent: \'center\', alignItems: \'center\' }}><Text style={{ color: \'#5669FF\', fontSize: 16, fontWeight: \'bold\', marginTop: Platform.OS === \'ios\' ? -1 : -2 }}>+</Text></View>');
fs.writeFileSync('src/navigators/TabNavigator.tsx', data, 'utf8');

