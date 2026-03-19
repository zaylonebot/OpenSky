// app/aerialSample.tsx
import React from 'react';
import {
  FlatList,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Local aerial images with location, safety, and analysis
const aerialImages = [
  {
    src: require('../assets/images/aerial1.jpg'),
    location: 'San Roque',
    safety: 'Recommended',
    analysis: 'Area is clear and suitable for residents, no immediate hazards detected.',
  },
  {
    src: require('../assets/images/aerial2.jpg'),
    location: 'San Jar Iaqna',
    safety: 'Caution',
    analysis: 'Minor erosion observed; residents should exercise caution during heavy rain.',
  },
  {
    src: require('../assets/images/aerial3.jpg'),
    location: 'San Danique',
    safety: 'High-Risk',
    analysis: 'Flood-prone zone; relocation recommended during typhoon season.',
  },
  {
    src: require('../assets/images/aerial4.jpg'),
    location: 'San Lorenzo',
    safety: 'Recommended',
    analysis: 'Stable terrain and low risk for natural hazards.',
  },
];

export default function AerialSample() {
  const insets = useSafeAreaInsets();

  return (
    <SafeAreaView style={[styles.safeContainer, { paddingTop: insets.top }]}>
      <View style={styles.container}>
        <Text style={styles.title}>Aerial Photography</Text>

        <FlatList
          data={aerialImages}
          keyExtractor={(_, index) => index.toString()}
          numColumns={2}
          columnWrapperStyle={{ justifyContent: 'space-between' }}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
          renderItem={({ item }) => (
            <View style={styles.imageCard}>
              <Image source={item.src} style={styles.image} />
              <View style={styles.infoBox}>
                <Text style={styles.locationText}>{item.location}</Text>
                <View
                  style={[
                    styles.safetyBadge,
                    {
                      backgroundColor:
                        item.safety === 'Recommended'
                          ? '#2AFF6A'
                          : item.safety === 'Caution'
                          ? '#FFC107'
                          : '#FF5555',
                    },
                  ]}
                >
                  <Text style={styles.safetyText}>{item.safety}</Text>
                </View>
                <Text style={styles.analysisText}>{item.analysis}</Text>
              </View>
            </View>
          )}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeContainer: { flex: 1, backgroundColor: '#0A0A0A' },
  container: { flex: 1, padding: 20 },
  title: { color: '#00FF00', fontSize: 24, fontWeight: 'bold', marginBottom: 20 },

  imageCard: {
    width: '48%',
    borderRadius: 14,
    overflow: 'hidden',
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#1F1F1F',
    backgroundColor: '#121212',
    // Shadow for iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
    // Elevation for Android
    elevation: 5,
  },
  image: { width: '100%', height: 150, resizeMode: 'cover' },

  infoBox: { padding: 8, backgroundColor: '#1A1A1A' },
  locationText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
  safetyBadge: {
    marginTop: 4,
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  safetyText: { color: '#000', fontWeight: 'bold', fontSize: 12 },
  analysisText: { color: '#aaa', fontSize: 12, marginTop: 4 },
});