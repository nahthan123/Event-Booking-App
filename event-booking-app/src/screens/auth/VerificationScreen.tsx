import React, { useState, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, KeyboardAvoidingView, Platform, Switch, Image, Dimensions, Alert, ScrollView } from 'react-native';

import { globalStyles } from '../../constants/globalStyles';
import { Feather } from '@expo/vector-icons';

const VerificationScreen = ({ navigation }: any) => {
  const [code, setCode] = useState(['', '', '', '']);
  const inputRefs = useRef<Array<TextInput | null>>([]);

  const handleChange = (text: string, index: number) => {
    const newCode = [...code];
    newCode[index] = text;
    setCode(newCode);

    if (text && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <SafeAreaView style={globalStyles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <View style={globalStyles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={globalStyles.backButton}>
            <Feather name="arrow-left" size={24} color="#120D26" />
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <Text style={globalStyles.title}>Verification</Text>
          <Text style={globalStyles.subtitle}>We've send you the verification code on +1 2620 0323 7631</Text>

          <View style={styles.otpContainer}>
            {code.map((digit, index) => (
              <TextInput
                key={index}
                ref={(ref) => (inputRefs.current[index] = ref)}
                style={[
                  styles.otpInput,
                  { borderColor: digit ? '#5669FF' : '#E4DFDF' }
                ]}
                maxLength={1}
                keyboardType="number-pad"
                value={digit}
                onChangeText={(text) => handleChange(text, index)}
                onKeyPress={(e) => handleKeyPress(e, index)}
                placeholder="-"
                placeholderTextColor="#D4D4D4"
              />
            ))}
          </View>

          <TouchableOpacity style={globalStyles.primaryButton} onPress={() => navigation.navigate('LoginScreen')}>
            <View style={globalStyles.primaryButtonContent}>
              <Text style={globalStyles.primaryButtonText}>CONTINUE</Text>
              <View style={globalStyles.arrowIconContainer}>
                <Feather name="arrow-right" size={20} color="#FFFFFF" />
              </View>
            </View>
          </TouchableOpacity>

          <View style={styles.resendContainer}>
            <Text style={styles.resendText}>Re-send code in </Text>
            <Text style={styles.timerText}>0:20</Text>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 10,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#120D26',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 15,
    color: '#120D26',
    lineHeight: 25,
    marginBottom: 30,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 40,
    paddingHorizontal: 10,
  },
  otpInput: {
    width: 60,
    height: 60,
    borderWidth: 1,
    borderRadius: 12,
    fontSize: 24,
    textAlign: 'center',
    color: '#120D26',
    backgroundColor: '#FFFFFF',
  },
  primaryButton: {
    backgroundColor: '#5669FF',
    height: 56,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#5669FF',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 5,
  },
  primaryButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 1,
  },
  arrowIconContainer: {
    position: 'absolute',
    right: 16,
    width: 30,
    height: 30,
    backgroundColor: '#3D56F0',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  resendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  resendText: {
    fontSize: 15,
    color: '#120D26',
  },
  timerText: {
    fontSize: 15,
    color: '#5669FF',
  },
});

export default VerificationScreen;
