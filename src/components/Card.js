import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

export default function Card({
  image,
  title,
  tag,
  onPress,
  style,
  imageStyle,
  children,
}) {
  const theme = useTheme();
  const styles = createStyles(theme);

  if (children) {
    return (
      <TouchableOpacity
        style={[styles.card, style]}
        onPress={onPress}
        activeOpacity={0.8}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      style={[styles.card, style]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      {image && (
        <View style={styles.imageContainer}>
          <Image
            source={typeof image === 'string' ? { uri: image } : image}
            style={[styles.image, imageStyle]}
            resizeMode="cover"
          />
        </View>
      )}
      <View style={styles.content}>
        {tag && (
          <View style={styles.tag}>
            <Text style={styles.tagText}>{tag}</Text>
          </View>
        )}
        {title && (
          <Text style={styles.title} numberOfLines={2}>
            {title}
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
}

const createStyles = (theme) =>
  StyleSheet.create({
    card: {
      backgroundColor: theme.colors.white,
      borderRadius: 12,
      overflow: 'hidden',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 10,
      elevation: 3,
    },
    imageContainer: {
      width: '100%',
      aspectRatio: 16 / 9,
      overflow: 'hidden',
    },
    image: {
      width: '100%',
      height: '100%',
    },
    content: {
      padding: 14,
    },
    tag: {
      alignSelf: 'flex-start',
      backgroundColor: '#e6f3ec',
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 999,
      marginBottom: 8,
    },
    tagText: {
      fontSize: 12,
      fontWeight: '700',
      color: theme.colors.green,
    },
    title: {
      fontSize: 16,
      fontWeight: '600',
      color: theme.colors.text,
      lineHeight: 22,
    },
  });

