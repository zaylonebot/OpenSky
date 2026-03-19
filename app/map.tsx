import { MaterialIcons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function Map() {
  const router = useRouter();
  const [selectedLocation, setSelectedLocation] = useState<any>(null);
  const [address, setAddress] = useState<string>('');
  const [hasLocationPermission, setHasLocationPermission] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [locationDisabledModal, setLocationDisabledModal] = useState(false);

  const scaleAnim = useRef(new Animated.Value(0)).current;

  // Request location permission and check if location services are enabled
  useEffect(() => {
    (async () => {
      const servicesEnabled = await Location.hasServicesEnabledAsync();
      if (!servicesEnabled) {
        // Location services are disabled
        setLocationDisabledModal(true);
        return;
      }

      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setLocationDisabledModal(true);
      } else {
        setHasLocationPermission(true);
      }
    })();
  }, []);

  const animateMarker = () => {
    scaleAnim.setValue(0);
    Animated.timing(scaleAnim, {
      toValue: 1,
      duration: 400,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start();
  };

  const reverseGeocode = async (lat: number, lng: number) => {
    if (!hasLocationPermission) return;
    try {
      const result = await Location.reverseGeocodeAsync({ latitude: lat, longitude: lng });
      if (result.length > 0) {
        const place = result[0];
        const fullAddress = `${place.name || ''} ${place.street || ''}, ${place.city || ''}`;
        setAddress(fullAddress);
      }
    } catch (error) {
      console.log('Geocode error:', error);
    }
  };

  const handleMapPress = async (event: any) => {
    const coordinate = event.nativeEvent.coordinate;
    setSelectedLocation(coordinate);
    animateMarker();
    await reverseGeocode(coordinate.latitude, coordinate.longitude);
  };

  const confirmLocation = () => {
    if (!selectedLocation) {
      Alert.alert('Select Location', 'Please select a location first.');
      return;
    }
    setModalVisible(true);
  };

  const goToRequest = () => {
    if (!selectedLocation) return;
    const queryString = `/request?latitude=${selectedLocation.latitude}&longitude=${selectedLocation.longitude}&address=${encodeURIComponent(address)}`;
    router.push(queryString);
    setModalVisible(false);
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <Text style={styles.title}>Hazard Map</Text>

        {hasLocationPermission && (
          <View style={styles.mapWrapper}>
            <MapView
              style={styles.map}
              mapType="hybrid"
              showsPointsOfInterest={false}
              showsUserLocation
              onPress={handleMapPress}
              initialCamera={{
                center: { latitude: 10.367787, longitude: 123.636106 },
                pitch: 50,
                heading: 0,
                altitude: 900,
                zoom: 16,
              }}
            >
              {selectedLocation && (
                <Marker coordinate={selectedLocation}>
                  <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
                    <MaterialIcons name="place" size={40} color="#FF3B30" />
                  </Animated.View>
                </Marker>
              )}
            </MapView>

            {selectedLocation && (
              <View style={styles.addressBox}>
                <Text style={styles.addressText}>{address || 'Loading address...'}</Text>
              </View>
            )}

            {selectedLocation && (
              <TouchableOpacity style={styles.fab} onPress={confirmLocation}>
                <Text style={styles.fabText}>Request Aerial Service</Text>
              </TouchableOpacity>
            )}
          </View>
        )}

        {/* Confirm Location Modal */}
        <Modal
          transparent
          visible={modalVisible}
          animationType="fade"
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Confirm Location</Text>
              <Text style={styles.modalAddress}>{address}</Text>

              <View style={styles.modalButtons}>
                <TouchableOpacity
                  style={[styles.modalBtn, { backgroundColor: '#FF5555' }]}
                  onPress={() => setModalVisible(false)}
                >
                  <Text style={styles.modalBtnText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.modalBtn, { backgroundColor: '#00FF00' }]}
                  onPress={goToRequest}
                >
                  <Text style={styles.modalBtnText}>Confirm</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

        {/* Location Disabled Modal */}
        <Modal
          transparent
          visible={locationDisabledModal}
          animationType="fade"
          onRequestClose={() => setLocationDisabledModal(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Location Services Disabled</Text>
              <Text style={[styles.modalAddress, { marginBottom: 20 }]}>
                Please enable location services in your phone settings to use the map features.
              </Text>
              <TouchableOpacity
                style={[styles.modalBtn, { backgroundColor: '#00FF00', marginHorizontal: 0 }]}
                onPress={() => setLocationDisabledModal(false)}
              >
                <Text style={styles.modalBtnText}>OK</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#0A0A0A' },
  title: { color: '#00FF00', fontSize: 16, fontWeight: 'bold', padding: 15 },
  mapWrapper: { flex: 1 },
  map: { flex: 1 },
  addressBox: {
    position: 'absolute',
    top: 15,
    left: 15,
    right: 15,
    backgroundColor: 'rgba(0,0,0,0.7)',
    padding: 8,
    borderRadius: 10,
  },
  addressText: { color: '#fff', fontSize: 12 },
  fab: {
    position: 'absolute',
    bottom: 30,
    alignSelf: 'center',
    backgroundColor: '#00FF00',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 30,
  },
  fabText: { color: '#000', fontWeight: 'bold', fontSize: 14 },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '85%',
    backgroundColor: '#121212',
    borderRadius: 16,
    padding: 20,
  },
  modalTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  modalAddress: { color: '#fff', fontSize: 14 },
  modalButtons: { flexDirection: 'row', justifyContent: 'space-between' },
  modalBtn: {
    flex: 1,
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  modalBtnText: { color: '#000', fontWeight: 'bold', fontSize: 16 },
});