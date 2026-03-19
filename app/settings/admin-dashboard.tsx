import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

import { setAdvisory } from '../utils/advisoryStore';

export default function AdminDashboard() {
  const router = useRouter();

  const [showAdvisoryBox, setShowAdvisoryBox] = useState(false);
  const [message, setMessage] = useState('');

  const sendAdvisory = () => {
    if (message.trim() === '') {
      Alert.alert('Error', 'Please enter advisory message');
      return;
    }

    setAdvisory(message);
    Alert.alert('Advisory Sent', message);

    setMessage('');
    setShowAdvisoryBox(false);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView contentContainerStyle={styles.container}>

        {/* Header */}
        <Text style={styles.title}>BARANGAY ADMIN DASHBOARD</Text>
        <Text style={styles.subtitle}>Manage requests, users, and advisories</Text>

        {/* Admin Info */}
        <View style={styles.profileCard}>
          <MaterialIcons name="account-circle" size={56} color="#888" />
          <View>
            <Text style={styles.welcome}>WELCOME ADMIN</Text>
            <Text style={styles.adminName}>Admin104BRGY</Text>
          </View>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>TOTAL REQUESTS</Text>
            <Text style={styles.statValue}>147</Text>
            <View style={styles.statHint}>
              <MaterialIcons name="trending-up" size={16} color="#00FF00" />
              <Text style={styles.statHintText}>3% New This Week</Text>
            </View>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statLabel}>PENDING</Text>
            <Text style={styles.statValue}>12</Text>
            <MaterialIcons name="warning" size={18} color="#FFC107" />
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statLabel}>COMPLETED</Text>
            <Text style={styles.statValue}>85</Text>
            <MaterialIcons name="check-circle" size={18} color="#2AFF6A" />
          </View>
        </View>

        {/* Recent Requests */}
        <Text style={styles.sectionTitle}>RECENT REQUESTS</Text>

        <View style={styles.requestCard}>
          <MaterialIcons name="home" size={22} color="#aaa" />
          <View style={styles.requestInfo}>
            <Text style={styles.requestTitle}>Project Malabuyoc</Text>
            <Text style={styles.requestSub}>Requested by James Bond</Text>
          </View>
          <View style={styles.badgePending}>
            <Text style={styles.badgeText}>Pending</Text>
          </View>
        </View>

        <View style={styles.requestCard}>
          <MaterialIcons name="place" size={22} color="#aaa" />
          <View style={styles.requestInfo}>
            <Text style={styles.requestTitle}>Project San Jar Iaqna</Text>
            <Text style={styles.requestSub}>Requested by Juan Luna</Text>
          </View>
          <TouchableOpacity style={styles.viewBtn}>
            <Text style={styles.viewText}>View</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.requestCard}>
          <MaterialIcons name="engineering" size={22} color="#aaa" />
          <View style={styles.requestInfo}>
            <Text style={styles.requestTitle}>Project San Danique</Text>
            <Text style={styles.requestSub}>Requested by Henry Ortega</Text>
          </View>
          <View style={styles.badgeProgress}>
            <Text style={styles.badgeText}>In Progress</Text>
          </View>
        </View>

        {/* Admin Tools */}
        <Text style={styles.sectionTitle}>ADMIN TOOLS</Text>

        <View style={styles.toolsRow}>
          {/* ADD ADVISORY BUTTON */}
          <TouchableOpacity
            style={styles.toolCard}
            onPress={() => setShowAdvisoryBox(true)}
          >
            <MaterialIcons name="add-alert" size={26} color="#fff" />
            <Text style={styles.toolText}>Add Advisory</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.toolCard}>
            <MaterialIcons name="people" size={26} color="#fff" />
            <Text style={styles.toolText}>Manage Users</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.toolCard}>
            <MaterialIcons name="bar-chart" size={26} color="#fff" />
            <Text style={styles.toolText}>View Reports</Text>
          </TouchableOpacity>
        </View>

        {/* ADVISORY INPUT PANEL */}
        {showAdvisoryBox && (
          <View style={styles.advisoryPanel}>
            <Text style={styles.panelTitle}>Create Advisory</Text>

            <TextInput
              placeholder="Type advisory message..."
              placeholderTextColor="#888"
              style={styles.input}
              multiline
              value={message}
              onChangeText={setMessage}
            />

            <TouchableOpacity style={styles.sendBtn} onPress={sendAdvisory}>
              <Text style={styles.sendText}>Send Advisory</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Save */}
        <TouchableOpacity style={styles.saveBtn}>
          <Text style={styles.saveText}>SAVE CHANGES</Text>
        </TouchableOpacity>

        {/* Sign out */}
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.signOut}>Sign Out</Text>
        </TouchableOpacity>

        <Text style={styles.version}>App Version: 1.0.0</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#0B0B0B',
    padding: 20
  },
  title: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  subtitle: { color: '#aaa', marginBottom: 20 },
  profileCard: { flexDirection: 'row', gap: 12, backgroundColor: '#161616', padding: 16, borderRadius: 14, alignItems: 'center', marginBottom: 20 },
  welcome: { color: '#aaa', fontSize: 12 },
  adminName: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 24 },
  statCard: { flex: 1, backgroundColor: '#161616', borderRadius: 14, padding: 14, alignItems: 'center' },
  statLabel: { color: '#aaa', fontSize: 11 },
  statValue: { color: '#fff', fontSize: 26, fontWeight: 'bold', marginVertical: 4 },
  statHint: { flexDirection: 'row', gap: 4, alignItems: 'center' },
  statHintText: { color: '#00FF00', fontSize: 11 },
  sectionTitle: { color: '#fff', fontSize: 16, fontWeight: 'bold', marginBottom: 10 },
  requestCard: { backgroundColor: '#161616', borderRadius: 14, padding: 14, flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  requestInfo: { flex: 1, marginLeft: 10 },
  requestTitle: { color: '#fff', fontWeight: 'bold' },
  requestSub: { color: '#aaa', fontSize: 12 },
  badgePending: { backgroundColor: '#FFC107', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  badgeProgress: { backgroundColor: '#4DA3FF', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  badgeText: { color: '#000', fontSize: 12, fontWeight: 'bold' },
  viewBtn: { backgroundColor: '#222', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10 },
  viewText: { color: '#fff', fontSize: 12 },
  toolsRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  toolCard: { flex: 1, backgroundColor: '#161616', borderRadius: 14, padding: 16, alignItems: 'center', gap: 6 },
  toolText: { color: '#fff', fontSize: 12 },
  advisoryPanel: { backgroundColor: '#161616', padding: 16, borderRadius: 14, marginBottom: 20 },
  panelTitle: { color: '#fff', fontSize: 16, fontWeight: 'bold', marginBottom: 10 },
  input: { borderWidth: 1, borderColor: '#333', borderRadius: 10, padding: 10, color: '#fff', minHeight: 80, textAlignVertical: 'top' },
  sendBtn: { backgroundColor: '#FFC107', padding: 12, borderRadius: 10, marginTop: 10 },
  sendText: { textAlign: 'center', fontWeight: 'bold' },
  saveBtn: { backgroundColor: '#2AFF6A', padding: 14, borderRadius: 14, alignItems: 'center', marginBottom: 10 },
  saveText: { color: '#000', fontWeight: 'bold' },
  signOut: { color: '#FF5555', textAlign: 'center', marginTop: 10 },
  version: { color: '#666', textAlign: 'center', marginTop: 6, fontSize: 12 }
});