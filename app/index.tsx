import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  ScrollView,
  Animated,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const { width, height } = Dimensions.get('window');

const SLIDES = [
  {
    id: 1,
    icon: 'book-open',
    title: 'Ribuan Koleksi Buku',
    subtitle: 'Akses ke ribuan buku dari berbagai genre dan kategori. Temukan buku favorit Anda dengan mudah.',
    color: '#D97706',
  },
  {
    id: 2,
    icon: 'clock',
    title: 'Peminjaman Mudah & Cepat',
    subtitle: 'Proses peminjaman yang simpel dan efisien. Ajukan peminjaman kapan saja hanya dengan beberapa tap.',
    color: '#F59E0B',
  },
  {
    id: 3,
    icon: 'smartphone',
    title: 'Akses Dimana Saja',
    subtitle: 'Kelola peminjaman Anda dari mana saja. Pantau riwayat dan status peminjaman dengan mudah.',
    color: '#FBBF24',
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);
  const scrollX = useRef(new Animated.Value(0)).current;

  const handleNext = () => {
    if (currentIndex < SLIDES.length - 1) {
      const nextIndex = currentIndex + 1;
      scrollViewRef.current?.scrollTo({
        x: width * nextIndex,
        animated: true,
      });
      setCurrentIndex(nextIndex);
    } else {
      // Last slide, go to register
      router.push('/register');
    }
  };

  const handleSkip = () => {
    router.push('/register');
  };

  const handleScroll = (event: any) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / width);
    setCurrentIndex(index);
  };

  return (
    <View style={styles.container}>
      {/* Background Gradient */}
      <View style={styles.gradientTop} />
      <View style={styles.gradientBottom} />

      {/* Skip Button */}
      <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
        <Text style={styles.skipText}>Lewati</Text>
      </TouchableOpacity>

      {/* Slides */}
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        style={styles.scrollView}
      >
        {SLIDES.map((slide, index) => (
          <View key={slide.id} style={styles.slide}>
            {/* Icon Section */}
            <View style={styles.iconSection}>
              <View style={[styles.iconContainer, { backgroundColor: slide.color }]}>
                <View style={[styles.iconGlow, { backgroundColor: slide.color }]} />
                <Feather name={slide.icon as any} size={80} color="#FFF" />
              </View>
              <View style={[styles.decorativeCircle1, { backgroundColor: slide.color }]} />
              <View style={[styles.decorativeCircle2, { backgroundColor: slide.color }]} />
            </View>

            {/* Text Section */}
            <View style={styles.textSection}>
              <Text style={styles.title}>{slide.title}</Text>
              <Text style={styles.subtitle}>{slide.subtitle}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Bottom Section */}
      <View style={styles.bottomSection}>
        {/* Pagination Dots */}
        <View style={styles.pagination}>
          {SLIDES.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                index === currentIndex && styles.dotActive,
              ]}
            />
          ))}
        </View>

        {/* Next/Get Started Button */}
        <TouchableOpacity
          style={styles.nextButton}
          onPress={handleNext}
          activeOpacity={0.8}
        >
          <Text style={styles.nextButtonText}>
            {currentIndex === SLIDES.length - 1 ? 'Mulai Sekarang' : 'Lanjut'}
          </Text>
          <Feather name="arrow-right" size={20} color="#FFF" />
        </TouchableOpacity>

        {/* Login Link */}
        {currentIndex === SLIDES.length - 1 && (
          <View style={styles.loginSection}>
            <Text style={styles.loginText}>Sudah punya akun? </Text>
            <TouchableOpacity onPress={handleSkip}>
              <Text style={styles.loginLink}>Masuk di sini</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* Decorative Elements */}
      <View style={styles.decorativeElement1} />
      <View style={styles.decorativeElement2} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111827',
    position: 'relative',
    overflow: 'hidden',
  },
  gradientTop: {
    position: 'absolute',
    top: -100,
    left: -100,
    width: 400,
    height: 400,
    backgroundColor: '#D97706',
    borderRadius: 200,
    opacity: 0.1,
  },
  gradientBottom: {
    position: 'absolute',
    bottom: -150,
    right: -150,
    width: 500,
    height: 500,
    backgroundColor: '#F59E0B',
    borderRadius: 250,
    opacity: 0.08,
  },
  skipButton: {
    position: 'absolute',
    top: 50,
    right: 24,
    zIndex: 10,
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
  },
  skipText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  slide: {
    width: width,
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 100,
    justifyContent: 'center',
  },
  iconSection: {
    alignItems: 'center',
    marginBottom: 60,
    position: 'relative',
  },
  iconContainer: {
    width: 160,
    height: 160,
    borderRadius: 80,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
    position: 'relative',
    zIndex: 10,
  },
  iconGlow: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    opacity: 0.3,
    zIndex: -1,
  },
  decorativeCircle1: {
    position: 'absolute',
    top: -20,
    right: 60,
    width: 60,
    height: 60,
    borderRadius: 30,
    opacity: 0.2,
  },
  decorativeCircle2: {
    position: 'absolute',
    bottom: -10,
    left: 50,
    width: 40,
    height: 40,
    borderRadius: 20,
    opacity: 0.25,
  },
  textSection: {
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#FFF',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 40,
  },
  subtitle: {
    fontSize: 16,
    color: '#D1D5DB',
    textAlign: 'center',
    lineHeight: 26,
    paddingHorizontal: 10,
  },
  bottomSection: {
    paddingHorizontal: 24,
    paddingBottom: 40,
    alignItems: 'center',
  },
  pagination: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 32,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  dotActive: {
    width: 24,
    backgroundColor: '#D97706',
  },
  nextButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#D97706',
    paddingVertical: 18,
    paddingHorizontal: 40,
    borderRadius: 16,
    width: '100%',
    shadowColor: '#D97706',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 6,
  },
  nextButtonText: {
    fontSize: 17,
    fontWeight: '700',
    color: '#FFF',
  },
  loginSection: {
    flexDirection: 'row',
    marginTop: 20,
  },
  loginText: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  loginLink: {
    fontSize: 14,
    color: '#FCD34D',
    fontWeight: '700',
  },
  decorativeElement1: {
    position: 'absolute',
    top: 120,
    right: 30,
    width: 80,
    height: 80,
    backgroundColor: '#FCD34D',
    borderRadius: 40,
    opacity: 0.08,
  },
  decorativeElement2: {
    position: 'absolute',
    bottom: 200,
    left: 20,
    width: 60,
    height: 60,
    backgroundColor: '#F59E0B',
    borderRadius: 30,
    opacity: 0.1,
  },
});