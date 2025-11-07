import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  TextInput,
  Modal,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

export default function Header({ showSearch = true }) {
  const navigation = useNavigation();
  const { user, isAuthenticated } = useAuth();
  const theme = useTheme();
  const [searchVisible, setSearchVisible] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [drawerVisible, setDrawerVisible] = useState(false);

  const styles = createStyles(theme);

  const handleLoginPress = () => {
    if (isAuthenticated) {
      navigation.navigate('Perfil');
    } else {
      navigation.navigate('Login');
    }
  };

  const menuItems = [
    { name: 'Times', screen: 'Times', icon: 'people-outline' },
    { name: 'Jogos', screen: 'Jogos', icon: 'football-outline' },
    { name: 'Comunidade', screen: 'Comunidade', icon: 'chatbubbles-outline' },
    { name: 'Torneios', screen: 'Torneios', icon: 'trophy-outline' },
    { name: 'Quadras', screen: 'Quadras', icon: 'location-outline' },
    { name: 'Loja', screen: 'Loja', icon: 'storefront-outline' },
    { name: 'Notícias', screen: 'Noticias', icon: 'newspaper-outline' },
  ];

  return (
    <>
      <View style={styles.header}>
        <View style={styles.nav}>
          {/* Menu Hambúrguer */}
          <TouchableOpacity
            style={styles.hamburger}
            onPress={() => setDrawerVisible(true)}
            accessibilityLabel="Abrir menu"
          >
            <Ionicons name="menu" size={24} color={theme.colors.white} />
          </TouchableOpacity>

          {/* Logo */}
          <TouchableOpacity
            style={styles.logo}
            onPress={() => navigation.navigate('Home')}
          >
            <Image
              source={require('../../assets/imgs/logo.png')}
              style={styles.logoImage}
              resizeMode="contain"
            />
          </TouchableOpacity>

          {/* Ações do Header */}
          <View style={styles.headerActions}>
            {/* Busca */}
            {showSearch && (
              <TouchableOpacity
                style={styles.searchButton}
                onPress={() => setSearchVisible(true)}
                accessibilityLabel="Buscar"
              >
                <Ionicons name="search" size={20} color={theme.colors.white} />
              </TouchableOpacity>
            )}

            {/* Login/Perfil */}
            <TouchableOpacity
              style={[styles.loginButton, isAuthenticated && styles.loginButtonActive]}
              onPress={handleLoginPress}
            >
              <Ionicons
                name={isAuthenticated ? 'person' : 'person-outline'}
                size={18}
                color={theme.colors.white}
              />
              {isAuthenticated && user && (
                <Text style={styles.loginText} numberOfLines={1}>
                  {user.name}
                </Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Modal de Busca */}
      <Modal
        visible={searchVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setSearchVisible(false)}
      >
        <View style={styles.searchModal}>
          <View style={styles.searchContainer}>
            <View style={styles.searchInputContainer}>
              <Ionicons name="search" size={20} color={theme.colors.gray.medium} />
              <TextInput
                style={styles.searchInput}
                placeholder="Buscar..."
                placeholderTextColor={theme.colors.gray.medium}
                value={searchText}
                onChangeText={setSearchText}
                autoFocus
              />
              <TouchableOpacity onPress={() => setSearchVisible(false)}>
                <Ionicons name="close" size={24} color={theme.colors.gray.medium} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Drawer Menu */}
      <Modal
        visible={drawerVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setDrawerVisible(false)}
      >
        <View style={styles.drawerOverlay}>
          <View style={styles.drawer}>
            <View style={styles.drawerHeader}>
              <Text style={styles.drawerTitle}>Menu</Text>
              <TouchableOpacity onPress={() => setDrawerVisible(false)}>
                <Ionicons name="close" size={28} color={theme.colors.white} />
              </TouchableOpacity>
            </View>
            <ScrollView style={styles.drawerContent}>
              {menuItems.map((item) => (
                <TouchableOpacity
                  key={item.name}
                  style={styles.drawerItem}
                  onPress={() => {
                    navigation.navigate(item.screen);
                    setDrawerVisible(false);
                  }}
                >
                  <Ionicons
                    name={item.icon}
                    size={20}
                    color={theme.colors.white}
                    style={styles.drawerIcon}
                  />
                  <Text style={styles.drawerItemText}>{item.name}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </>
  );
}

const createStyles = (theme) =>
  StyleSheet.create({
    header: {
      backgroundColor: theme.colors.primary,
      paddingTop: 10,
      paddingBottom: 10,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 10,
      elevation: 5,
    },
    nav: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 16,
      minHeight: 60,
    },
    hamburger: {
      padding: 8,
    },
    logo: {
      position: 'absolute',
      left: '50%',
      transform: [{ translateX: -28 }],
    },
    logoImage: {
      height: 56,
      width: 56,
    },
    headerActions: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    searchButton: {
      padding: 8,
    },
    loginButton: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      paddingHorizontal: 12,
      paddingVertical: 8,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: 'rgba(255, 255, 255, 0.3)',
    },
    loginButtonActive: {
      backgroundColor: 'rgba(255, 255, 255, 0.15)',
      borderColor: 'rgba(255, 255, 255, 0.4)',
    },
    loginText: {
      color: theme.colors.white,
      fontSize: 14,
      fontWeight: '500',
      maxWidth: 100,
    },
    searchModal: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      justifyContent: 'flex-start',
      paddingTop: 100,
    },
    searchContainer: {
      backgroundColor: theme.colors.white,
      padding: 16,
      marginHorizontal: 16,
      borderRadius: 12,
    },
    searchInputContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.gray.light,
      paddingBottom: 8,
    },
    searchInput: {
      flex: 1,
      fontSize: 16,
      color: theme.colors.text,
    },
    drawerOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    drawer: {
      width: 300,
      height: '100%',
      backgroundColor: theme.colors.primary,
    },
    drawerHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: 20,
      borderBottomWidth: 1,
      borderBottomColor: 'rgba(255, 255, 255, 0.2)',
    },
    drawerTitle: {
      fontSize: 24,
      fontWeight: '700',
      color: theme.colors.white,
    },
    drawerContent: {
      flex: 1,
    },
    drawerItem: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 15,
      borderBottomWidth: 1,
      borderBottomColor: 'rgba(255, 255, 255, 0.1)',
    },
    drawerIcon: {
      marginRight: 15,
    },
    drawerItemText: {
      fontSize: 16,
      color: theme.colors.white,
    },
  });

