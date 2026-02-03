// app/onboarding.tsx
import { useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const { width } = Dimensions.get('window');

const slides = [
  {
    key: '1',
    title: 'Welcome to OpenSky',
    description: 'Your aerial guide to a safer community.',
    image: require('../assets/images/onboarding1.png'),
  },
  {
    key: '2',
    title: 'Request Your Own Mission',
    description: 'Get reliable aerial insights for your property.',
    image: require('../assets/images/onboarding2.png'),
  },
  {
    key: '3',
    title: 'Smart Maps For Your Safety',
    description: 'Visualize risks with a tap.',
    image: require('../assets/images/onboarding3.png'),
  },
  {
    key: '4',
    title: 'Stay Informed, Build Securely',
    description: 'Monitor progress and receive alerts.',
    image: require('../assets/images/onboarding4.png'),
  },
];

export default function Onboarding() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollX = useRef(new Animated.Value(0)).current;
  const flatListRef = useRef<FlatList>(null);

  const handleSkip = () => {
    router.push('/home');
  };

  const handleGetStarted = () => {
    router.push('/home');
  };

  const onViewableItemsChanged = useRef(({ viewableItems }: any) => {
    if (viewableItems.length > 0) setCurrentIndex(viewableItems[0].index);
  }).current;

  return (
    <View style={styles.container}>
      {/* Skip Button */}
      {currentIndex < slides.length - 1 && (
        <TouchableOpacity style={styles.skipBtn} onPress={handleSkip}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      )}

      {/* Slides */}
      <Animated.FlatList
        data={slides}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        ref={flatListRef}
        keyExtractor={(item) => item.key}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false }
        )}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width }]}>
            <Image source={item.image} style={styles.image} resizeMode="contain" />
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.desc}>{item.description}</Text>

            {/* Get Started Button on last slide */}
            {currentIndex === slides.length - 1 && (
              <TouchableOpacity style={styles.getStartedBtn} onPress={handleGetStarted}>
                <Text style={styles.getStartedText}>Let's Get Started</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      />

      {/* Animated Dots */}
      <View style={styles.dotsContainer}>
        {slides.map((_, index) => {
          const dotWidth = scrollX.interpolate({
            inputRange: [
              (index - 1) * width,
              index * width,
              (index + 1) * width,
            ],
            outputRange: [10, 20, 10],
            extrapolate: 'clamp',
          });

          const dotColor = scrollX.interpolate({
            inputRange: [
              (index - 1) * width,
              index * width,
              (index + 1) * width,
            ],
            outputRange: ['#555', '#00FF00', '#555'],
            extrapolate: 'clamp',
          });

          return (
            <Animated.View
              key={index}
              style={[styles.dot, { width: dotWidth, backgroundColor: dotColor }]}
            />
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A0A' },
  skipBtn: {
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 10,
  },
  skipText: { color: '#00FF00', fontSize: 16, fontWeight: 'bold' },
  slide: { justifyContent: 'center', alignItems: 'center', padding: 20, flex: 1 },
  image: { width: '80%', height: 300, marginBottom: 30 },
  title: { color: '#00FF00', fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  desc: { color: '#fff', fontSize: 16, textAlign: 'center', marginBottom: 20 },
  getStartedBtn: {
    backgroundColor: '#00FF00',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    marginTop: 20,
  },
  getStartedText: { color: '#000', fontWeight: 'bold', fontSize: 16 },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },
  dot: {
    height: 10,
    borderRadius: 5,
    marginHorizontal: 5,
  },
});
