import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, Alert, ActivityIndicator
} from 'react-native';
import api from '../services/api';

export default function LoginScreen({ navigation }) {
  const [loginInput, setLoginInput] = useState('');
  const [password, setPassword]     = useState('');
  const [loading, setLoading]       = useState(false);

  async function handleLogin() {
    if (!loginInput || !password) {
      Alert.alert('Error', 'Please fill in all fields.');
      return;
    }
    setLoading(true);
    try {
      const response = await api.post('/login', {
        login_input: loginInput,
        password: password,
      });
      // TODO: Save token and navigate to Home
      Alert.alert('Success', 'Login successful!');
      navigation.navigate('Home');
    } catch (error) {
      Alert.alert('Error', 'Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Triple E & Fiel Collins</Text>
      <Text style={styles.subtitle}>General Merchandise</Text>

      <TextInput
        style={styles.input}
        placeholder="Email, Username, or Phone"
        value={loginInput}
        onChangeText={setLoginInput}
        autoCapitalize="none"
        keyboardType="email-address"
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity
        style={[styles.btn, (!loginInput || !password) && styles.btnDisabled]}
        onPress={handleLogin}
        disabled={!loginInput || !password || loading}
      >
        {loading
          ? <ActivityIndicator color="#fff" />
          : <Text style={styles.btnText}>LOG IN</Text>
        }
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Register')}>
        <Text style={styles.link}>No account yet? Sign Up</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container:  { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#f0fdf4' },
  title:      { fontSize: 24, fontWeight: '700', color: '#1a4731', textAlign: 'center', marginBottom: 4 },
  subtitle:   { fontSize: 13, color: '#4a7c59', textAlign: 'center', marginBottom: 32 },
  input:      { backgroundColor: '#fff', borderWidth: 1.5, borderColor: '#bbf7d0', borderRadius: 8, padding: 12, marginBottom: 14, fontSize: 14 },
  btn:        { backgroundColor: '#16a34a', borderRadius: 8, padding: 14, alignItems: 'center', marginTop: 4 },
  btnDisabled:{ backgroundColor: '#86efac' },
  btnText:    { color: '#fff', fontWeight: '700', fontSize: 14 },
  link:       { textAlign: 'center', marginTop: 16, color: '#16a34a', fontSize: 13 },
});