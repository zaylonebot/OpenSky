import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import {
    updateEmail,
    updateProfile,
} from 'firebase/auth';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { auth } from '../firebase';

export default function PersonalDetails() {
  const router = useRouter();
  const user = auth.currentUser;

  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user) {
      router.replace('/');
      return;
    }

    setDisplayName(user.displayName || '');
    setEmail(user.email || '');
  }, []);

  const handleSave = async () => {
    if (!user) return;

    if (!displayName || !email) {
      Alert.alert('Incomplete', 'Please fill in all fields.');
      return;
    }

    try {
      setLoading(true);

      // Update display name
      if (displayName !== user.displayName) {
        await updateProfile(user, {
          displayName,
        });
      }

      // Update email
      if (email !== user.email) {
        await updateEmail(user, email);
      }

      Alert.alert('Success', 'Personal details updated successfully.');
    } catch (error: any) {
      Alert.alert(
        'Update Failed',
        error.message || 'Please re-login and try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return null;
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Personal Details</Text>

      {/* Username */}
      <View style={styles.card}>
        <Text style={styles.label}>Username</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter username"
          placeholderTextColor="#777"
          value={displayName}
          onChangeText={setDisplayName}
        />
      </View>

      {/* Email */}
      <View style={styles.card}>
        <Text style={styles.label}>Email Address</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter email"
          placeholderTextColor="#777"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />
      </View>

      {/* Save Button */}
      <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
        {loading ? (
          <ActivityIndicator color="#000" />
        ) : (
          <>
            <MaterialIcons name="save" size={20} color="#000" />
            <Text style={styles.saveText}>Save Changes</Text>
          </>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#0A0A0A',
    padding: 20,
  },
  title: {
    color: '#00FF00',
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 25,
  },
  card: {
    backgroundColor: '#121212',
    borderRadius: 14,
    padding: 16,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#1F1F1F',
  },
  label: {
    color: '#A0A0A0',
    fontSize: 14,
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#0E0E0E',
    color: '#fff',
    borderRadius: 10,
    padding: 12,
    fontSize: 15,
  },
  saveBtn: {
    marginTop: 10,
    backgroundColor: '#00FF00',
    paddingVertical: 14,
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveText: {
    color: '#000',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});
