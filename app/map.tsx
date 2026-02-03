import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

const LegendItem = ({
  icon,
  label,
  color,
}: {
  icon: any;
  label: string;
  color: string;
}) => (
  <View style={styles.legendItem}>
    <MaterialIcons name={icon} size={18} color={color} />
    <Text style={styles.legendText}>{label}</Text>
  </View>
);

export default function Map() {
  return (
    <ScrollView contentContainerStyle={styles.scrollContent}>
      {/* Header */}
      <Text style={styles.title}>Hazard Map</Text>

      {/* Centered Map */}
      <View style={styles.centerWrapper}>
        <View style={styles.mapWrapper}>
          <Image
            source={require('../assets/images/geomap.png')}
            style={styles.mapImage}
            resizeMode="cover"
          />

          {/* Legend */}
          <View style={styles.legend}>
            <Text style={styles.legendTitle}>LEGEND</Text>

            <LegendItem icon="terrain" label="Landslide" color="#FF6B6B" />
            <LegendItem icon="water" label="Flood" color="#4DA3FF" />
            <LegendItem icon="timeline" label="Fault Line" color="#FFD93D" />
            <LegendItem icon="blur-on" label="Liquefaction" color="#C77DFF" />
            <LegendItem icon="local-fire-department" label="Volcanic" color="#FF922B" />
            <LegendItem icon="storm" label="Storm Surge" color="#63E6BE" />
          </View>
        </View>
      </View>

      {/* Disclaimer */}
      <View style={styles.disclaimerBox}>
        <Text style={styles.disclaimerText}>
          This map is for planning purposes only.
        </Text>
        <Text style={styles.sourceText}>
          Data Source: PHIVOLCS / MGB / LGU Hazard Maps
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    backgroundColor: '#0A0A0A',
    padding: 20,
  },

  title: {
    color: '#00FF00',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'left',
  },

  centerWrapper: {
    alignItems: 'center',
  },

  mapWrapper: {
    width: '100%',
    maxWidth: 380,
    height: 420,
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#1F1F1F',
    backgroundColor: '#111',
  },

  mapImage: {
    width: '100%',
    height: '100%',
  },

  legend: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    right: 12,
    backgroundColor: 'rgba(0,0,0,0.65)',
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: '#222',
  },

  legendTitle: {
    color: '#00FF00',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },

  legendText: {
    color: '#fff',
    fontSize: 13,
    marginLeft: 8,
  },

  disclaimerBox: {
    marginTop: 25,
    paddingHorizontal: 10,
  },

  disclaimerText: {
    color: '#aaa',
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 4,
  },

  sourceText: {
    color: '#666',
    fontSize: 11,
    textAlign: 'center',
  },
});
