// app/register.tsx
import { useRouter } from 'expo-router';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import React, { useState } from 'react';
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
} from 'react-native';

// ✅ Correctly import both auth and db
import { auth, db } from './firebase';

export default function Register() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = async () => {
    if (!username || !email || !password) {
      Alert.alert('Missing fields', 'Please fill in all fields');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Weak password', 'Password must be at least 6 characters');
      return;
    }

    try {
      // 🔐 Create user in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      const user = userCredential.user;

      // 🧾 Save user profile to Firestore
      await setDoc(doc(db, 'users', user.uid), {
        username,
        email,
        createdAt: serverTimestamp(),
      });

      console.log('User registered:', user.uid);

      // ✅ Go to onboarding after successful register
      router.replace('/onboarding');
    } catch (error: any) {
      // ✅ Friendly error messages
      if (error.code === 'auth/email-already-in-use') {
        Alert.alert('Registration failed', 'This email is already registered.');
      } else if (error.code === 'auth/invalid-email') {
        Alert.alert('Registration failed', 'Invalid email address.');
      } else if (error.code === 'auth/weak-password') {
        Alert.alert(
          'Registration failed',
          'Password must be at least 6 characters.'
        );
      } else {
        Alert.alert('Registration failed', error.message);
      }
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        {/* Logo */}
        <Image
          source={require('../assets/images/opensky-logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />

        {/* Username Input */}
        <TextInput
          style={styles.input}
          placeholder="Username"
          placeholderTextColor="#ccc"
          value={username}
          onChangeText={setUsername}
        />

        {/* Email Input */}
        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="#ccc"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
        />

        {/* Password Input */}
        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#ccc"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        {/* Register Button */}
        <TouchableOpacity style={styles.registerBtn} onPress={handleRegister}>
          <Text style={styles.registerText}>REGISTER</Text>
        </TouchableOpacity>

        {/* Go Back to Login */}
        <TouchableOpacity onPress={() => router.push('/')}>
          <Text style={styles.loginText}>Already have an account? Login</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// =========================
// STYLES (UNCHANGED)
// =========================
const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#0A0A0A',
  },
  logo: {
    width: '70%',
    height: 150,
    marginBottom: 40,
  },
  input: {
    width: '100%',
    maxWidth: 500,
    backgroundColor: '#1A1A1A',
    color: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  registerBtn: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#00FF00',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    alignItems: 'center',
  },
  registerText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16,
  },
  loginText: {
    color : 'white',
    textDecorationLine: 'underline',
    marginTop: 15,
  }
});
