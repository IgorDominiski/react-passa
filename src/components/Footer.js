import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';
import { useNavigation } from '@react-navigation/native';

export default function Footer() {
  const theme = useTheme();
  const navigation = useNavigation();
  const styles = createStyles(theme);

  const socialLinks = [
    { name: 'Instagram', icon: 'logo-instagram', url: 'https://www.instagram.com/passabola' },
    { name: 'YouTube', icon: 'logo-youtube', url: 'https://www.youtube.com/@passabola' },
    { name: 'Twitter', icon: 'logo-twitter', url: 'https://www.twitter.com/passabola' },
    { name: 'Facebook', icon: 'logo-facebook', url: 'https://www.facebook.com/passabola' },
  ];

  const navigationLinks = [
    { name: 'Início', screen: 'Home' },
    { name: 'Times', screen: 'Times' },
    { name: 'Jogos', screen: 'Jogos' },
    { name: 'Torneios', screen: 'Torneios' },
    { name: 'Comunidade', screen: 'Comunidade' },
  ];

  const resourceLinks = [
    { name: 'Loja', screen: 'Loja' },
    { name: 'Notícias', screen: 'Noticias' },
    { name: 'Quadras', screen: 'Quadras' },
  ];

  const handleSocialPress = async (url) => {
    try {
      await Linking.openURL(url);
    } catch (error) {
      console.error('Erro ao abrir link:', error);
    }
  };

  return (
    <View style={styles.footer}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Logo e Descrição */}
        <View style={styles.brand}>
          <Text style={styles.brandTitle}>Passa a Bola</Text>
          <Text style={styles.brandDescription}>
            A plataforma definitiva para o futebol feminino brasileiro. Conectamos jogadoras,
            torcedoras e entusiastas em uma comunidade apaixonada pelo esporte.
          </Text>
          <View style={styles.socialLinks}>
            {socialLinks.map((link) => (
              <TouchableOpacity
                key={link.name}
                style={styles.socialButton}
                onPress={() => handleSocialPress(link.url)}
              >
                <Ionicons name={link.icon} size={20} color={theme.colors.primary} />
                <Text style={styles.socialText}>{link.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Links de Navegação */}
        <View style={styles.linksContainer}>
          <View style={styles.linkColumn}>
            <Text style={styles.linkTitle}>Navegação</Text>
            {navigationLinks.map((link) => (
              <TouchableOpacity
                key={link.name}
                onPress={() => navigation.navigate(link.screen)}
              >
                <Text style={styles.linkText}>{link.name}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.linkColumn}>
            <Text style={styles.linkTitle}>Recursos</Text>
            {resourceLinks.map((link) => (
              <TouchableOpacity
                key={link.name}
                onPress={() => navigation.navigate(link.screen)}
              >
                <Text style={styles.linkText}>{link.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Copyright */}
        <View style={styles.bottom}>
          <Text style={styles.copyright}>
            © 2025 Passa a Bola. Todos os direitos reservados.
          </Text>
          <Text style={styles.motto}>
            "Conectando o futebol feminino brasileiro"
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const createStyles = (theme) =>
  StyleSheet.create({
    footer: {
      backgroundColor: theme.colors.gray.light,
      padding: 20,
    },
    brand: {
      marginBottom: 30,
    },
    brandTitle: {
      fontSize: 24,
      fontWeight: '800',
      color: theme.colors.primary,
      marginBottom: 12,
    },
    brandDescription: {
      fontSize: 14,
      color: theme.colors.textLight,
      lineHeight: 20,
      marginBottom: 20,
    },
    socialLinks: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 10,
    },
    socialButton: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      backgroundColor: theme.colors.white,
      paddingHorizontal: 16,
      paddingVertical: 12,
      borderRadius: 25,
      marginRight: 10,
      marginBottom: 10,
    },
    socialText: {
      fontSize: 14,
      fontWeight: '600',
      color: theme.colors.primary,
    },
    linksContainer: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      marginBottom: 30,
    },
    linkColumn: {
      flex: 1,
    },
    linkTitle: {
      fontSize: 16,
      fontWeight: '700',
      color: theme.colors.text,
      marginBottom: 12,
    },
    linkText: {
      fontSize: 14,
      color: theme.colors.textLight,
      marginBottom: 8,
    },
    bottom: {
      borderTopWidth: 1,
      borderTopColor: theme.colors.gray.light,
      paddingTop: 20,
      alignItems: 'center',
    },
    copyright: {
      fontSize: 12,
      color: theme.colors.textLight,
      marginBottom: 8,
    },
    motto: {
      fontSize: 12,
      fontStyle: 'italic',
      color: theme.colors.textLight,
    },
  });

