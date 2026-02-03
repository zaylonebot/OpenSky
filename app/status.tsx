// app/status.tsx
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { collection, getDocs, query, where } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { auth, db } from './firebase';

type RequestStatusCounts = {
  total: number;
  pending: number;
  inProgress: number;
  completed: number;
};

export default function Status() {
  const router = useRouter();
  const [username, setUsername] = useState<string | null>(null);
  const [counts, setCounts] = useState<RequestStatusCounts>({
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0,
  });
  const [loading, setLoading] = useState(true);

  const fetchStatus = async () => {
    try {
      const user = auth.currentUser;
      if (!user) {
        router.replace('/'); // Not logged in
        return;
      }

      setUsername(user.displayName || user.email?.split('@')[0]);

      // Fetch requests for this user
      const requestsRef = collection(db, 'requests');
      const q = query(requestsRef, where('userId', '==', user.uid));
      const snapshot = await getDocs(q);

      let total = 0;
      let pending = 0;
      let inProgress = 0;
      let completed = 0;

      snapshot.forEach((doc) => {
        total += 1;
        const status = doc.data().status || 'pending';
        if (status === 'pending') pending += 1;
        else if (status === 'in_progress') inProgress += 1;
        else if (status === 'completed') completed += 1;
      });

      setCounts({ total, pending, inProgress, completed });
    } catch (err) {
      console.log('Error fetching status:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatus();
  }, []);

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#00FF00" />
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Header */}
      <Text style={styles.welcome}>Welcome {username || 'User'}!</Text>
      <Text style={styles.subtitle}>
        Manage your aerial survey requests and track their progress.
      </Text>

      {/* Status Cards */}
      <View style={styles.card}>
        <View>
          <Text style={styles.cardLabel}>Total Requests</Text>
          <Text style={styles.cardValue}>{counts.total}</Text>
        </View>
        <MaterialIcons name="assignment" size={26} color="#4DA3FF" />
      </View>

      <View style={styles.card}>
        <View>
          <Text style={styles.cardLabel}>Pending</Text>
          <Text style={styles.cardValue}>{counts.pending}</Text>
        </View>
        <MaterialIcons name="pending-actions" size={26} color="#FF5555" />
      </View>

      <View style={styles.card}>
        <View>
          <Text style={styles.cardLabel}>In Progress</Text>
          <Text style={styles.cardValue}>{counts.inProgress}</Text>
        </View>
        <MaterialIcons name="hourglass-top" size={26} color="#BBBBBB" />
      </View>

      <View style={styles.card}>
        <View>
          <Text style={styles.cardLabel}>Completed</Text>
          <Text style={styles.cardValue}>{counts.completed}</Text>
        </View>
        <MaterialIcons name="check-circle" size={26} color="#2AFF6A" />
      </View>

      {/* Map Card */}
      <View style={styles.mapCard}>
        <Text style={styles.mapTitle}>Stay Safe, Build Smart</Text>
        <Text style={styles.mapDesc}>
          Our Aerial Survey helps you identify geo-hazards before construction.
        </Text>

        {/* ✅ Map Button */}
        <TouchableOpacity
          style={styles.mapBtn}
          onPress={() => router.push('/map')}
        >
          <Text style={styles.mapBtnText}>View Map</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#0B0B0B',
    padding: 20,
  },
  welcome: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtitle: {
    color: '#9A9A9A',
    fontSize: 14,
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#161616',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#222',
  },
  cardLabel: {
    color: '#A0A0A0',
    fontSize: 13,
    marginBottom: 2,
  },
  cardValue: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: 'bold',
  },
  mapCard: {
    marginTop: 30,
    backgroundColor: '#161616',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#222',
  },
  mapTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  mapDesc: {
    color: '#9A9A9A',
    fontSize: 14,
    marginBottom: 16,
  },
  mapBtn: {
    backgroundColor: '#00ff00',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  mapBtnText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
