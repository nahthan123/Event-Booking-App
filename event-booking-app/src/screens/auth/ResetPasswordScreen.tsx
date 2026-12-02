import React, { useState, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, KeyboardAvoidingView, Platform, Switch, Image, Dimensions, Alert, ScrollView } from 'react-native';

import { globalStyles } from '../../constants/globalStyles';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';

const ResetPasswordScreen = ({ navigation }: any) => {
  const [email, setEmail] = useState('');

  return (
    <SafeAreaView style={globalStyles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <View style={globalStyles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={globalStyles.backButton}>
            <Feather name="arrow-left" size={24} color="#120D26" />
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <Text style={globalStyles.title}>Reset Password</Text>
          <Text style={globalStyles.subtitle}>Please enter your email address to request a password reset</Text>

          <View style={styles.inputContainer}>
            <MaterialCommunityIcons name="email-outline" size={22} color="#807A7A" style={styles.inputIcon} />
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

          <TouchableOpacity style={globalStyles.primaryButton} onPress={() => navigation.navigate('VerificationScreen')}>
            <View style={globalStyles.primaryButtonContent}>
              <Text style={globalStyles.primaryButtonText}>SEND</Text>
              <View style={globalStyles.arrowIconContainer}>
                <Feather name="arrow-right" size={20} color="#FFFFFF" />
              </View>
            </View>
          </TouchableOpacity>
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
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 56,
    borderWidth: 1,
    borderColor: '#E4DFDF',
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 30,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: '#120D26',
  },
  primaryButton: {
    backgroundColor: '#5669FF',
    height: 56,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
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
});

export default ResetPasswordScreen;
