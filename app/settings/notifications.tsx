import React, { useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';

export default function Notifications() {
  const [pushNotifications, setPushNotifications] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(false);
  const [smsNotifications, setSmsNotifications] = useState(false);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Notification Settings</Text>

      {/* Push Notifications */}
      <View style={styles.card}>
        <Text style={styles.label}>Push Notifications</Text>
        <Switch
          value={pushNotifications}
          onValueChange={setPushNotifications}
          thumbColor={pushNotifications ? '#00FF00' : '#fff'}
          trackColor={{ false: '#555', true: '#333' }}
        />
      </View>

      {/* Email Notifications */}
      <View style={styles.card}>
        <Text style={styles.label}>Email Notifications</Text>
        <Switch
          value={emailNotifications}
          onValueChange={setEmailNotifications}
          thumbColor={emailNotifications ? '#00FF00' : '#fff'}
          trackColor={{ false: '#555', true: '#333' }}
        />
      </View>

      {/* SMS Notifications */}
      <View style={styles.card}>
        <Text style={styles.label}>SMS Notifications</Text>
        <Switch
          value={smsNotifications}
          onValueChange={setSmsNotifications}
          thumbColor={smsNotifications ? '#00FF00' : '#fff'}
          trackColor={{ false: '#555', true: '#333' }}
        />
      </View>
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
});