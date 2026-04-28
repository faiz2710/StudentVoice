import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  KeyboardAvoidingView, 
  Platform 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Mail, Lock, Eye, HeartPulse, ArrowRight } from 'lucide-react-native';
import { useRouter } from 'expo-router';

export default function LoginScreen() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Validasi
  const isEmailValid = email.endsWith('@gmail.com');
  const isPasswordValid = password.length >= 8;
  const isFormValid = isEmailValid && isPasswordValid;

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.content}
      >
        {/* Header */}
        <View style={styles.headerContainer}>
          <View style={styles.logoCircle}>
            <HeartPulse color="#FFF" size={48} strokeWidth={2.5} />
          </View>
          <Text style={styles.title}>Student Voice</Text>
          <Text style={styles.subtitle}>Digital Curator Experience</Text>
        </View>

        {/* Form */}
        <View style={styles.formContainer}>

          {/* Email */}
          <View style={styles.inputWrapper}>
            <Text style={styles.label}>Surel</Text>
            <View style={styles.inputField}>
              <Mail color="#64748b" size={20} style={styles.inputIcon} />
              <TextInput 
                placeholder="nama@gmail.com"
                placeholderTextColor="#94a3b8"
                style={styles.input}
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
              />
            </View>

            {!isEmailValid && email.length > 0 && (
              <Text style={styles.errorText}>
                Email harus menggunakan @gmail.com
              </Text>
            )}
          </View>

          {/* Password */}
          <View style={styles.inputWrapper}>
            <Text style={styles.label}>Kata Sandi</Text>
            <View style={styles.inputField}>
              <Lock color="#64748b" size={20} style={styles.inputIcon} />
              <TextInput 
                placeholder="••••••••"
                placeholderTextColor="#94a3b8"
                style={styles.input}
                secureTextEntry
                value={password}
                onChangeText={setPassword}
              />
              <TouchableOpacity>
                <Eye color="#64748b" size={20} />
              </TouchableOpacity>
            </View>

            {!isPasswordValid && password.length > 0 && (
              <Text style={styles.errorText}>
                Password minimal 8 karakter
              </Text>
            )}
          </View>

          <TouchableOpacity style={styles.forgotPassword}>
            <Text style={styles.forgotText}>Lupa sandi?</Text>
          </TouchableOpacity>

          {/* Button */}
          <TouchableOpacity 
            disabled={!isFormValid}
            onPress={() => router.push('/(tabs)')}
            style={[
              styles.loginButton,
              { backgroundColor: isFormValid ? '#5d5fef' : '#cbd5e1' }
            ]}
          >
            <Text style={styles.loginButtonText}>Masuk</Text>
          </TouchableOpacity>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>Belum punya akun?</Text>
            <TouchableOpacity 
              onPress={() => router.push('/register')} 
              style={styles.registerButton}
            >
              <Text style={styles.registerButtonText}>Daftar Sekarang</Text>
              <ArrowRight color="#4f46e5" size={18} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Version */}
        <View style={styles.versionContainer}>
          <View style={styles.line} />
          <Text style={styles.versionText}>EDITORIAL V1.0</Text>
          <View style={styles.line} />
        </View>

      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  content: {
    flex: 1,
    paddingHorizontal: 30,
    justifyContent: 'center',
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#5d5fef',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    elevation: 10,
    shadowColor: '#5d5fef',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#4338ca',
  },
  subtitle: {
    fontSize: 16,
    color: '#64748b',
    marginTop: 4,
  },
  formContainer: {
    width: '100%',
  },
  inputWrapper: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 8,
  },
  inputField: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f1f5f9',
    borderRadius: 25,
    paddingHorizontal: 15,
    height: 55,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    color: '#1e293b',
  },
  errorText: {
    color: 'red',
    fontSize: 12,
    marginTop: 5,
    marginLeft: 5,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: 30,
  },
  forgotText: {
    color: '#475569',
    fontSize: 14,
  },
  loginButton: {
    height: 55,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
  },
  footer: {
    alignItems: 'center',
    marginTop: 25,
  },
  footerText: {
    color: '#64748b',
    marginBottom: 10,
  },
  registerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e2e8f0',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  registerButtonText: {
    color: '#4f46e5',
    fontWeight: '700',
    marginRight: 8,
  },
  versionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'absolute',
    bottom: 40,
    left: 30,
    right: 30,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#cbd5e1',
  },
  versionText: {
    marginHorizontal: 10,
    fontSize: 10,
    color: '#94a3b8',
    fontWeight: '700',
  },
});