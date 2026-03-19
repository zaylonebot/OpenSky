import React, { useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';

export default function Privacy() {
  const [adPersonalization, setAdPersonalization] = useState(false);
  const [locationSharing, setLocationSharing] = useState(true);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Privacy Settings</Text>

      {/* Ad Personalization */}
      <View style={styles.card}>
        <Text style={styles.label}>Ad Personalization</Text>
        <Switch
          value={adPersonalization}
          onValueChange={setAdPersonalization}
          thumbColor={adPersonalization ? '#00FF00' : '#fff'}
          trackColor={{ false: '#555', true: '#333' }}
        />
      </View>

      {/* Location Sharing */}
      <View style={styles.card}>
        <Text style={styles.label}>Location Sharing</Text>
        <Switch
          value={locationSharing}
          onValueChange={setLocationSharing}
          thumbColor={locationSharing ? '#00FF00' : '#fff'}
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