// app/module.tsx
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

// Local images
const placeholder1 = require('../assets/images/placeholder1.png');
const placeholder2 = require('../assets/images/placeholder2.png');
const placeholder3 = require('../assets/images/placeholder3.png');
const placeholder4 = require('../assets/images/placeholder4.png');

// Sample data for finished drone services
const DRONE_SERVICES = [
  { id: '1', title: 'House Construction Survey', image: placeholder1 },
  { id: '2', title: 'Land Mapping', image: placeholder2 },
  { id: '3', title: 'Aerial Photography', image: placeholder3 },
  { id: '4', title: 'Video Survey', image: placeholder4 },
];

export default function Module() {
  const router = useRouter();
  const insets = useSafeAreaInsets(); // Get device safe area

  const handleServicePress = (item: any) => {
    console.log('Selected service:', item.title);
    // 🔜 Navigate to service details later
  };

  const handleExploreModules = () => {
    console.log('Explore Modules pressed');
  };

  const handleMakeRequest = () => {
    router.push('/request'); // Navigate to request.tsx
  };

  const isEmpty = DRONE_SERVICES.length === 0;

  return (
    <SafeAreaView style={styles.safeContainer}>
      <View style={styles.container}>
        {/* Header */}
        <Text style={styles.title}>Modules</Text>

        {isEmpty ? (
          // Empty State
          <View style={styles.emptyContainer}>
            <MaterialIcons name="view-module" size={80} color="#333" />
            <Text style={styles.emptyTitle}>No Modules Available</Text>
            <Text style={styles.emptyText}>
              Modules will appear here once they are enabled for your account.
            </Text>

            <TouchableOpacity
              style={styles.createBtn}
              onPress={handleExploreModules}
            >
              <Text style={styles.createText}>Explore Modules</Text>
            </TouchableOpacity>
          </View>
        ) : (
          // Gallery Grid
          <FlatList
            data={DRONE_SERVICES}
            keyExtractor={(item) => item.id}
            numColumns={2}
            columnWrapperStyle={{ justifyContent: 'space-between' }}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: insets.bottom + 100 }} // leave space for button
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.card}
                onPress={() => handleServicePress(item)}
              >
                <Image source={item.image} style={styles.cardImage} />
                <Text style={styles.cardTitle}>{item.title}</Text>
              </TouchableOpacity>
            )}
          />
        )}

        {/* Sticky Make Request Button */}
        <View style={[styles.buttonWrapper, { bottom: insets.bottom + 30 }]}>
          <TouchableOpacity style={styles.requestBtn} onPress={handleMakeRequest}>
            <MaterialIcons name="add-circle-outline" size={20} color="#000" />
            <Text style={styles.requestText}>Make a Request</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: '#0A0A0A',
  },
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    color: '#00FF00',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
  },
  emptyText: {
    color: '#aaa',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 10,
    marginHorizontal: 30,
  },
  createBtn: {
    marginTop: 25,
    backgroundColor: '#00FF00',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 10,
  },
  createText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16,
  },

  // Gallery card
  card: {
    backgroundColor: '#121212',
    borderRadius: 14,
    marginBottom: 15,
    width: '48%',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#1F1F1F',
  },
  cardImage: {
    width: '100%',
    height: 100,
  },
  cardTitle: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    padding: 10,
  },

  // Sticky Make Request Button
  buttonWrapper: {
    position: 'absolute',
    left: 20,
    right: 20,
  },
  requestBtn: {
    backgroundColor: '#00FF00',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 14,
    borderRadius: 14,
  },
  requestText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16,
    marginLeft: 8,
  },
});
