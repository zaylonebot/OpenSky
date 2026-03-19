import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';

export default function Security() {
  const [twoFA, setTwoFA] = useState(false);

  const handleChangePassword = () => {
    Alert.alert('Change Password', 'This is just a demo, password change is not connected.');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Security Settings</Text>

      {/* Two-Factor Authentication */}
      <View style={styles.card}>
        <Text style={styles.label}>Two-Factor Authentication</Text>
        <Switch
          value={twoFA}
          onValueChange={setTwoFA}
          thumbColor={twoFA ? '#00FF00' : '#fff'}
          trackColor={{ false: '#555', true: '#333' }}
        />
      </View>

      {/* Change Password */}
      <TouchableOpacity style={styles.card} onPress={handleChangePassword}>
        <Text style={styles.label}>Change Password</Text>
      </TouchableOpacity>

      {/* Logout Button */}
      <TouchableOpacity
        style={[styles.card, styles.logoutBtn]}
        onPress={() => Alert.alert('Logout', 'This is just a demo logout.')}
      >
        <Text style={[styles.label, { color: '#FF5555' }]}>Logout</Text>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    color: '#fff',
    fontSize: 16,
  },
  logoutBtn: {
    justifyContent: 'center',
  },
});