import React from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';

export default function Terms() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Terms & Conditions</Text>
      <Text style={styles.text}>
        Welcome to our app. By using this app, you agree to the following terms and conditions.
        {'\n\n'}
        1. The app is for demonstration purposes only. 
        {'\n'}
        2. We do not collect personal data in this demo. 
        {'\n'}
        3. The features shown in the app may not function fully.
        {'\n'}
        4. You agree to use the app at your own risk.
        {'\n\n'}
        Thank you for trying our app.
      </Text>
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
  text: {
    color: '#fff',
    fontSize: 16,
    lineHeight: 24,
  },
});