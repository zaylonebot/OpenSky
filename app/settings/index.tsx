// app/settings/index.tsx
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

// ✅ Import Firebase Auth if you want to actually sign out
import { auth } from '../firebase';

type SettingItem = {
  title: string;
  icon: keyof typeof MaterialIcons.glyphMap;
  route: string;
};

export default function SettingsIndex() {
  const router = useRouter();

  const userSettings: SettingItem[] = [
    { title: 'Personal Details', icon: 'person', route: '/settings/personal-details' },
    { title: 'Security', icon: 'lock', route: '/settings/security' },
    { title: 'Notification Preferences', icon: 'notifications', route: '/settings/notifications' },
  ];

  const adminSettings: SettingItem[] = [
    { title: 'Admin Dashboard', icon: 'dashboard', route: '/settings/admin-dashboard' },
  ];

  const appSettings: SettingItem[] = [
    { title: 'Terms of Service', icon: 'description', route: '/settings/terms' },
    { title: 'Privacy Policy', icon: 'policy', route: '/settings/privacy' },
  ];

  const renderSection = (title: string, items: SettingItem[]) => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>

      {items.map((item, index) => (
        <TouchableOpacity
          key={index}
          style={styles.item}
          onPress={() => router.push(item.route)}
        >
          <View style={styles.itemLeft}>
            <MaterialIcons name={item.icon} size={24} color="#00FF00" />
            <Text style={styles.itemText}>{item.title}</Text>
          </View>

          <MaterialIcons name="chevron-right" size={26} color="#555" />
        </TouchableOpacity>
      ))}
    </View>
  );

  // 🔴 Logout handler
  const handleLogout = async () => {
    try {
      // If using Firebase Auth
      if (auth) {
        await auth.signOut();
      }
      router.replace('/'); // route to main page before login
    } catch (error: any) {
      Alert.alert('Logout failed', error.message);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 40 }} // leave space for button
    >
      <Text style={styles.title}>Settings</Text>

      {renderSection('User', userSettings)}
      {renderSection('Admin', adminSettings)}
      {renderSection('Application', appSettings)}

      {/* 🔴 Logout Button */}
      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <MaterialIcons name="logout" size={20} color="#fff" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0A',
    padding: 20,
  },
  title: {
    color: '#00FF00',
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 25,
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    color: '#888',
    fontSize: 14,
    marginBottom: 10,
    marginLeft: 5,
  },
  item: {
    backgroundColor: '#1A1A1A',
    padding: 15,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemText: {
    color: '#fff',
    fontSize: 16,
    marginLeft: 15,
  },
  logoutBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FF3B30', // red
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 20,
  },
  logoutText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    marginLeft: 8,
  },
});
