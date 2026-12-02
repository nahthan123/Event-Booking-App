const fs = require('fs');
const files = [
  'src/screens/auth/LoginScreen.tsx',
  'src/screens/auth/SignUpScreen.tsx',
  'src/screens/auth/ResetPasswordScreen.tsx',
  'src/screens/auth/VerificationScreen.tsx'
];
files.forEach(path => {
  let data = fs.readFileSync(path, 'utf8');
  // Just manually rewrite the entire react-native import line to be safe
  data = data.replace(/import \{ View.*?\} from 'react-native'.*?;/g, "import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, KeyboardAvoidingView, Platform, Switch, Image, Dimensions, Alert, ScrollView } from 'react-native';");
  data = data.replace(/, ScrollView \} from 'react-native';, ScrollView \} from 'react-native';/g, ''); // Clean up previous mistakes if any
  fs.writeFileSync(path, data, 'utf8');
});
