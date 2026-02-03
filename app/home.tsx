// app/home.tsx
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Platform, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Home() {
  const router = useRouter();

  // Example community stats
  const totalSurveys = 124;
  const areasMapped = 37;
  const activeUsers = 56;

  // FAQ data
  const FAQS = [
    {
      question: 'How do I request an aerial survey?',
      answer: 'Tap "Make Your First Request", fill out your details, and submit your request.',
    },
    {
      question: 'Can I view survey results?',
      answer: 'Yes! Navigate to the GeoHazard Map to see completed surveys and mapped areas.',
    },
    {
      question: 'Is my data safe?',
      answer: 'Absolutely. All survey data is securely stored and managed through our platform.',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        {/* Top Navbar */}
        <View style={styles.navbar}>
          <TouchableOpacity style={styles.navItem} onPress={() => router.push('/home')}>
            <MaterialIcons name="home" size={28} color="#00FF00" />
            <Text style={styles.navText}>Home</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItem} onPress={() => router.push('/module')}>
            <MaterialIcons name="view-module" size={28} color="#fff" />
            <Text style={styles.navText}>Module</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItem} onPress={() => router.push('/request')}>
            <MaterialIcons name="add-box" size={28} color="#fff" />
            <Text style={styles.navText}>Request</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItem} onPress={() => router.push('/status')}>
            <MaterialIcons name="assignment" size={28} color="#fff" />
            <Text style={styles.navText}>Status</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItem} onPress={() => router.push('/map')}>
            <MaterialIcons name="map" size={28} color="#fff" />
            <Text style={styles.navText}>Map</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItem} onPress={() => router.push('/settings')}>
            <MaterialIcons name="settings" size={28} color="#fff" />
            <Text style={styles.navText}>Settings</Text>
          </TouchableOpacity>
        </View>

        {/* Content */}
        <View style={styles.content}>
          <Text style={styles.welcomeText}>Welcome to OpenSky!</Text>
          <Text style={styles.infoText}>
            OpenSky is a community-based aerial survey platform. Explore surveys, map areas, and make requests.
          </Text>

          {/* Community Stats */}
          <View style={styles.statsContainer}>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{totalSurveys}</Text>
              <Text style={styles.statLabel}>Surveys Completed</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{areasMapped}</Text>
              <Text style={styles.statLabel}>Areas Mapped</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{activeUsers}</Text>
              <Text style={styles.statLabel}>Active Users</Text>
            </View>
          </View>

          {/* Friendly Getting Started Section */}
          <Text style={styles.getStartedTitle}>Let's Get Started</Text>
          <View style={styles.getStartedContainer}>
            <TouchableOpacity
              style={styles.getStartedCard}
              onPress={() => router.push('/request')}
            >
              <MaterialIcons name="add-circle-outline" size={28} color="#000" />
              <Text style={styles.getStartedText}>Make Your First Request</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.getStartedCard}
              onPress={() => router.push('/map')}
            >
              <MaterialIcons name="map" size={28} color="#000" />
              <Text style={styles.getStartedText}>Check the GeoHazard Map</Text>
            </TouchableOpacity>
          </View>

          {/* FAQ Section */}
          <Text style={styles.faqTitle}>Frequently Asked Questions</Text>
          {FAQS.map((faq, index) => (
            <View key={index} style={styles.faqCard}>
              <Text style={styles.faqQuestion}>{faq.question}</Text>
              <Text style={styles.faqAnswer}>{faq.answer}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A0A' },
  content: { padding: 20 },
  welcomeText: { color: '#00FF00', fontSize: 26, fontWeight: 'bold', marginBottom: 10 },
  infoText: { color: '#fff', fontSize: 16, marginBottom: 25 },
  statsContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 25 },
  statCard: { backgroundColor: '#121212', borderRadius: 12, padding: 15, alignItems: 'center', width: '30%' },
  statNumber: { color: '#00FF00', fontSize: 20, fontWeight: 'bold' },
  statLabel: { color: '#fff', fontSize: 12, marginTop: 5, textAlign: 'center' },
  getStartedTitle: { color: '#00FF00', fontSize: 20, fontWeight: 'bold', marginBottom: 15 },
  getStartedContainer: { marginBottom: 25 },
  getStartedCard: {
    backgroundColor: '#00FF00',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
  },
  getStartedText: { color: '#000', fontSize: 16, fontWeight: 'bold', marginLeft: 10 },
  faqTitle: { color: '#00FF00', fontSize: 20, fontWeight: 'bold', marginBottom: 15 },
  faqCard: { backgroundColor: '#1A1A1A', padding: 15, borderRadius: 12, marginBottom: 10 },
  faqQuestion: { color: '#fff', fontWeight: 'bold', marginBottom: 5 },
  faqAnswer: { color: '#ccc', fontSize: 14, lineHeight: 18 },
  navbar: { flexDirection: 'row', justifyContent: 'space-around', backgroundColor: '#1A1A1A', paddingVertical: 10, paddingTop: Platform.OS === 'android' ? 30 : 0, marginTop: Platform.OS === 'ios' ? 20 : 0, borderBottomLeftRadius: 12, borderBottomRightRadius: 12 },
  navItem: { justifyContent: 'center', alignItems: 'center' },
  navText: { color: '#fff', fontSize: 12, marginTop: 2 },
});
