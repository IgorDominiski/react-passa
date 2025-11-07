import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ScrollView,
  Image,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import { LinearGradient } from 'expo-linear-gradient';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CAROUSEL_HEIGHT = Dimensions.get('window').height * 0.7;

export default function Carousel({ slides = [], autoPlayDelay = 5000 }) {
  const theme = useTheme();
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollViewRef = useRef(null);
  const autoPlayTimer = useRef(null);

  const styles = createStyles(theme);

  useEffect(() => {
    if (slides.length > 0) {
      startAutoPlay();
    }
    return () => {
      if (autoPlayTimer.current) {
        clearInterval(autoPlayTimer.current);
      }
    };
  }, [currentIndex, slides.length]);

  const startAutoPlay = () => {
    if (autoPlayTimer.current) {
      clearInterval(autoPlayTimer.current);
    }
    autoPlayTimer.current = setInterval(() => {
      const nextIndex = (currentIndex + 1) % slides.length;
      goToSlide(nextIndex);
    }, autoPlayDelay);
  };

  const goToSlide = (index) => {
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo({
        x: index * SCREEN_WIDTH,
        animated: true,
      });
      setCurrentIndex(index);
    }
  };

  const handleScroll = (event) => {
    const contentOffsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(contentOffsetX / SCREEN_WIDTH);
    if (index !== currentIndex) {
      setCurrentIndex(index);
    }
  };

  const nextSlide = () => {
    const nextIndex = (currentIndex + 1) % slides.length;
    goToSlide(nextIndex);
  };

  const prevSlide = () => {
    const prevIndex = currentIndex === 0 ? slides.length - 1 : currentIndex - 1;
    goToSlide(prevIndex);
  };

  if (slides.length === 0) {
    return null;
  }

  return (
    <View style={styles.container}>
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        style={styles.scrollView}
      >
        {slides.map((slide, index) => (
          <View key={index} style={styles.slide}>
            <Image
              source={typeof slide.image === 'string' ? { uri: slide.image } : slide.image}
              style={styles.slideImage}
              resizeMode="cover"
            />
            <LinearGradient
              colors={['transparent', 'rgba(0,0,0,0.7)']}
              style={styles.gradient}
            />
            <View style={styles.slideContent}>
              {slide.category && (
                <View style={styles.categoryBadge}>
                  <Text style={styles.categoryText}>{slide.category}</Text>
                </View>
              )}
              <Text style={styles.slideTitle}>{slide.title}</Text>
              {slide.subtitle && (
                <Text style={styles.slideSubtitle}>{slide.subtitle}</Text>
              )}
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Navegação */}
      <View style={styles.navigation}>
        <TouchableOpacity style={styles.navButton} onPress={prevSlide}>
          <Text style={styles.navButtonText}>‹</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navButton} onPress={nextSlide}>
          <Text style={styles.navButtonText}>›</Text>
        </TouchableOpacity>
      </View>

      {/* Indicadores */}
      <View style={styles.indicators}>
        {slides.map((_, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.indicator,
              index === currentIndex && styles.indicatorActive,
            ]}
            onPress={() => goToSlide(index)}
          />
        ))}
      </View>
    </View>
  );
}

const createStyles = (theme) =>
  StyleSheet.create({
    container: {
      height: CAROUSEL_HEIGHT,
      position: 'relative',
    },
    scrollView: {
      flex: 1,
    },
    slide: {
      width: SCREEN_WIDTH,
      height: CAROUSEL_HEIGHT,
      position: 'relative',
    },
    slideImage: {
      width: '100%',
      height: '100%',
    },
    gradient: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      height: '50%',
    },
    slideContent: {
      position: 'absolute',
      bottom: 80,
      left: 40,
      right: 40,
      zIndex: 2,
    },
    categoryBadge: {
      backgroundColor: theme.colors.secondary,
      paddingHorizontal: 16,
      paddingVertical: 6,
      borderRadius: 4,
      alignSelf: 'flex-start',
      marginBottom: 20,
    },
    categoryText: {
      color: theme.colors.primary,
      fontSize: 12,
      fontWeight: '700',
      textTransform: 'uppercase',
    },
    slideTitle: {
      fontSize: 28,
      fontWeight: '700',
      color: theme.colors.white,
      marginBottom: 12,
      textShadowColor: 'rgba(0, 0, 0, 0.5)',
      textShadowOffset: { width: 0, height: 2 },
      textShadowRadius: 4,
    },
    slideSubtitle: {
      fontSize: 16,
      color: theme.colors.white,
      opacity: 0.9,
      lineHeight: 24,
      textShadowColor: 'rgba(0, 0, 0, 0.5)',
      textShadowOffset: { width: 0, height: 1 },
      textShadowRadius: 2,
    },
    navigation: {
      position: 'absolute',
      bottom: 30,
      right: 30,
      flexDirection: 'row',
      gap: 10,
    },
    navButton: {
      width: 50,
      height: 50,
      borderRadius: 25,
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
      justifyContent: 'center',
      alignItems: 'center',
    },
    navButtonText: {
      color: theme.colors.white,
      fontSize: 24,
      fontWeight: 'bold',
    },
    indicators: {
      position: 'absolute',
      bottom: 30,
      left: 40,
      flexDirection: 'row',
      gap: 8,
    },
    indicator: {
      width: 30,
      height: 4,
      borderRadius: 2,
      backgroundColor: 'rgba(255, 255, 255, 0.3)',
    },
    indicatorActive: {
      backgroundColor: theme.colors.secondary,
      width: 40,
    },
  });

