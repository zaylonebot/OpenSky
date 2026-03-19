import { MaterialIcons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { auth, db } from './firebase';

type Option = { label: string; value: string };

const REQUEST_TYPES: Option[] = [
  { label: 'House Construction Planning', value: 'house_planning' },
  { label: 'Relocation Assessment', value: 'relocation' },
  { label: 'Land Safety Check', value: 'land_safety' },
];

const AERIAL_SERVICES: Option[] = [
  { label: 'Drone Mapping', value: 'drone_mapping' },
  { label: 'Aerial Photography', value: 'aerial_photo' },
  { label: 'Video Survey', value: 'video_survey' },
  { label: 'Hazard Assessment', value: 'hazard' },
];

export default function Request() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const [fullName, setFullName] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [requestType, setRequestType] = useState<string | null>(null);
  const [aerialService, setAerialService] = useState<string | null>(null);
  const [notes, setNotes] = useState('');

  const [pinLatitude, setPinLatitude] = useState<number | null>(null);
  const [pinLongitude, setPinLongitude] = useState<number | null>(null);
  const [pinAddress, setPinAddress] = useState<string>('');

  // ✅ Correct way for expo-router
  useEffect(() => {
    if (params.latitude && params.longitude) {
      setPinLatitude(Number(params.latitude));
      setPinLongitude(Number(params.longitude));
    }

    if (params.address && typeof params.address === 'string') {
      setPinAddress(decodeURIComponent(params.address));
    }
  }, [params]);

  const submitRequest = async () => {
    if (!fullName || !contactNumber || !requestType || !aerialService) {
      Alert.alert('Incomplete', 'Please fill in all required fields.');
      return;
    }

    if (pinLatitude === null || pinLongitude === null) {
      Alert.alert('Location Missing', 'Please select a location on the map.');
      return;
    }

    try {
      const user = auth.currentUser;
      if (!user) {
        Alert.alert('Error', 'User not logged in.');
        return;
      }

      await addDoc(collection(db, 'aerialRequests'), {
        userId: user.uid,
        fullName,
        contactNumber,
        requestType,
        aerialService,
        notes,
        status: 'pending',
        createdAt: serverTimestamp(),
        latitude: pinLatitude,
        longitude: pinLongitude,
        address: pinAddress,
      });

      Alert.alert('Request Submitted', 'Your request has been sent.', [
        { text: 'OK', onPress: () => router.push('/status') },
      ]);

    } catch (error: any) {
      Alert.alert('Submission Failed', error.message);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.title}>Request Aerial Service</Text>

          {/* Full Name */}
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Full Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your full name"
              placeholderTextColor="#777"
              value={fullName}
              onChangeText={setFullName}
            />
          </View>

          {/* Contact Number */}
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Contact Number</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your phone number"
              placeholderTextColor="#777"
              keyboardType="phone-pad"
              value={contactNumber}
              onChangeText={setContactNumber}
            />
          </View>

          {/* Request Type */}
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Purpose of Request</Text>
            <View style={styles.pickerWrapper}>
              <Picker
                selectedValue={requestType}
                onValueChange={(value) => setRequestType(value)}
                style={styles.picker}
              >
                <Picker.Item label="Select Request Type..." value={null} />
                {REQUEST_TYPES.map((item) => (
                  <Picker.Item key={item.value} label={item.label} value={item.value} />
                ))}
              </Picker>
            </View>
          </View>

          {/* Aerial Services */}
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Aerial Service Needed</Text>
            <View style={styles.pickerWrapper}>
              <Picker
                selectedValue={aerialService}
                onValueChange={(value) => setAerialService(value)}
                style={styles.picker}
              >
                <Picker.Item label="Select Service..." value={null} />
                {AERIAL_SERVICES.map((item) => (
                  <Picker.Item key={item.value} label={item.label} value={item.value} />
                ))}
              </Picker>
            </View>
          </View>

          {/* Selected Location */}
          {pinLatitude !== null && pinLongitude !== null && (
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>Selected Location</Text>
              <Text style={{ color: '#fff' }}>
                {pinAddress || 'Coordinates'}:
              </Text>
              <Text style={{ color: '#00FF00', marginTop: 5 }}>
                {pinLatitude}, {pinLongitude}
              </Text>
            </View>
          )}

          {/* Notes */}
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Additional Notes (Optional)</Text>
            <TextInput
              style={styles.textArea}
              placeholder="Enter details..."
              placeholderTextColor="#777"
              multiline
              value={notes}
              onChangeText={setNotes}
            />
          </View>

          {/* Submit */}
          <TouchableOpacity style={styles.submitBtn} onPress={submitRequest}>
            <MaterialIcons name="send" size={20} color="#000" />
            <Text style={styles.submitText}>Submit Request</Text>
          </TouchableOpacity>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#0A0A0A', padding: 20 },
  title: { color: '#00FF00', fontSize: 24, fontWeight: 'bold', marginBottom: 25 },
  card: {
    backgroundColor: '#121212',
    borderRadius: 14,
    padding: 16,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#1F1F1F',
  },
  sectionTitle: { color: '#fff', fontSize: 16, fontWeight: 'bold', marginBottom: 12 },
  input: { backgroundColor: '#0E0E0E', color: '#fff', borderRadius: 10, padding: 12 },
  pickerWrapper: { backgroundColor: '#0E0E0E', borderRadius: 10 },
  picker: { color: '#fff' },
  textArea: {
    backgroundColor: '#0E0E0E',
    color: '#fff',
    minHeight: 90,
    borderRadius: 10,
    padding: 12,
    textAlignVertical: 'top',
  },
  submitBtn: {
    marginTop: 10,
    backgroundColor: '#00FF00',
    paddingVertical: 14,
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  submitText: { color: '#000', fontSize: 16, fontWeight: 'bold', marginLeft: 8 },
});