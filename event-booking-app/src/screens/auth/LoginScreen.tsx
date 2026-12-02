import React, { useState, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, KeyboardAvoidingView, Platform, Switch, Image, Dimensions, Alert, ScrollView } from 'react-native';

import { globalStyles } from '../../constants/globalStyles';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const LoginScreen = ({ navigation }: any) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleLogin = () => {
    // Temporary logic for Ashfak Sayem
    if (email === 'ashfak@email.com' && password === '123456') {
      navigation.replace('DrawerNavigator'); // Navigate to Main App
    } else {
      Alert.alert('Login Failed', 'Tài khoản hoặc mật khẩu không đúng. Vui lòng dùng ashfak@email.com / 123456');
    }
  };

  return (
    <SafeAreaView style={globalStyles.container}>
      <KeyboardAvoidingView 
        style={{ flex: 1 }} 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
          {/* Logo Section */}
          <View style={styles.logoContainer}>
            <Image 
              source={require('../../assets/images/text-logo.png')} 
              style={styles.logo}
              resizeMode="contain"
            />
          </View>

          <Text style={globalStyles.title}>Sign in</Text>

          {/* Email Input */}
          <View style={styles.inputContainer}>
            <MaterialCommunityIcons name="email-outline" size={22} color="#747688" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="abc@email.com"
              placeholderTextColor="#747688"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          {/* Password Input */}
          <View style={styles.inputContainer}>
            <Feather name="lock" size={22} color="#747688" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Your password"
              placeholderTextColor="#747688"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!isPasswordVisible}
            />
            <TouchableOpacity onPress={() => setIsPasswordVisible(!isPasswordVisible)}>
              <Feather name={isPasswordVisible ? "eye" : "eye-off"} size={20} color="#747688" />
            </TouchableOpacity>
          </View>

          {/* Options */}
          <View style={styles.optionsContainer}>
            <View style={styles.rememberMeContainer}>
              <Switch
                value={rememberMe}
                onValueChange={setRememberMe}
                trackColor={{ false: '#E4DFDF', true: '#5669FF' }}
                thumbColor={'#FFFFFF'}
              />
              <Text style={styles.rememberText}>Remember Me</Text>
            </View>
            <TouchableOpacity onPress={() => navigation.navigate('ResetPasswordScreen')}>
              <Text style={styles.forgotText}>Forgot Password?</Text>
            </TouchableOpacity>
          </View>

          {/* Sign In Button */}
          <TouchableOpacity style={globalStyles.primaryButton} onPress={handleLogin}>
            <View style={globalStyles.primaryButtonContent}>
              <Text style={globalStyles.primaryButtonText}>SIGN IN</Text>
              <View style={globalStyles.arrowIconContainer}>
                <Feather name="arrow-right" size={20} color="#FFFFFF" />
              </View>
            </View>
          </TouchableOpacity>

          <Text style={styles.orText}>OR</Text>

          {/* Social Login */}
          <TouchableOpacity style={styles.socialButton}>
            <Image source={require('../../assets/images/GG.png')} style={styles.socialIcon} resizeMode="contain" />
            <Text style={styles.socialText}>Login with Google</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.socialButton}>
            <Image source={require('../../assets/images/FB.png')} style={styles.socialIcon} resizeMode="contain" />
            <Text style={styles.socialText}>Login with Facebook</Text>
          </TouchableOpacity>

          {/* Sign Up Link */}
          <View style={styles.footerContainer}>
            <Text style={styles.footerText}>Don't have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('SignUpScreen')}>
              <Text style={styles.footerLink}>Sign up</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  scrollContainer: { paddingHorizontal: 28, paddingTop: 40, paddingBottom: 40, flexGrow: 1 },
  logoContainer: { alignItems: 'center', marginBottom: 40, marginTop: 20 },
  logo: { width: 150, height: 150 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#120D26', marginBottom: 20 },
  inputContainer: { flexDirection: 'row', alignItems: 'center', height: 56, borderWidth: 1, borderColor: '#E4DFDF', borderRadius: 12, paddingHorizontal: 16, marginBottom: 16 },
  inputIcon: { marginRight: 12 },
  input: { flex: 1, fontSize: 14, color: '#120D26' },
  optionsContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 },
  rememberMeContainer: { flexDirection: 'row', alignItems: 'center' },
  rememberText: { marginLeft: 8, fontSize: 14, color: '#120D26' },
  forgotText: { fontSize: 14, color: '#120D26' },
  primaryButton: { backgroundColor: '#5669FF', height: 56, borderRadius: 14, justifyContent: 'center', alignItems: 'center', marginBottom: 24, shadowColor: '#5669FF', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.25, shadowRadius: 10, elevation: 5 },
  primaryButtonContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', width: '100%' },
  primaryButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600', letterSpacing: 1 },
  arrowIconContainer: { position: 'absolute', right: 16, width: 30, height: 30, backgroundColor: '#3D56F0', borderRadius: 15, justifyContent: 'center', alignItems: 'center' },
  orText: { textAlign: 'center', fontSize: 16, color: '#9D9898', fontWeight: '500', marginBottom: 24 },
  socialButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', height: 56, backgroundColor: '#FFFFFF', borderRadius: 12, marginBottom: 16, shadowColor: '#D3D4E2', shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.3, shadowRadius: 10, elevation: 3 },
  socialIcon: { width: 26, height: 26, position: 'absolute', left: 20 },
  socialText: { fontSize: 16, color: '#120D26', fontWeight: '500' },
  footerContainer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 10 },
  footerText: { fontSize: 15, color: '#120D26' },
  footerLink: { fontSize: 15, color: '#5669FF', fontWeight: '500' },
});

export default LoginScreen;

