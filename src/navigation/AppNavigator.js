import React from 'react';
import { View, Text } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

// Telas
import HomeScreen from '../screens/HomeScreen';
import TimesScreen from '../screens/TimesScreen';
import JogosScreen from '../screens/JogosScreen';
import ComunidadeScreen from '../screens/ComunidadeScreen';
import NoticiasScreen from '../screens/NoticiasScreen';
import LoginScreen from '../screens/LoginScreen';
import PerfilScreen from '../screens/PerfilScreen';
import TorneiosScreen from '../screens/TorneiosScreen';
import QuadrasScreen from '../screens/QuadrasScreen';
import LojaScreen from '../screens/LojaScreen';
import JogoDetailScreen from '../screens/JogoDetailScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

// Stack de Autenticação
function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginScreen} />
    </Stack.Navigator>
  );
}

// Tabs principais
function MainTabs() {
  const theme = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Times') {
            iconName = focused ? 'people' : 'people-outline';
          } else if (route.name === 'Jogos') {
            iconName = focused ? 'football' : 'football-outline';
          } else if (route.name === 'Comunidade') {
            iconName = focused ? 'chatbubbles' : 'chatbubbles-outline';
          } else if (route.name === 'Noticias') {
            iconName = focused ? 'newspaper' : 'newspaper-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.gray.medium,
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.colors.white,
          borderTopColor: theme.colors.gray.light,
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Times" component={TimesScreen} />
      <Tab.Screen name="Jogos" component={JogosScreen} />
      <Tab.Screen name="Comunidade" component={ComunidadeScreen} />
      <Tab.Screen name="Noticias" component={NoticiasScreen} />
    </Tab.Navigator>
  );
}

// Stack principal da aplicação
function AppStack() {
  const theme = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.colors.primary,
        },
        headerTintColor: theme.colors.white,
        headerTitleStyle: {
          fontWeight: '600',
        },
      }}
    >
      <Stack.Screen
        name="MainTabs"
        component={MainTabs}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Perfil"
        component={PerfilScreen}
        options={{ title: 'Meu Perfil' }}
      />
      <Stack.Screen
        name="Torneios"
        component={TorneiosScreen}
        options={{ title: 'Torneios' }}
      />
      <Stack.Screen
        name="Quadras"
        component={QuadrasScreen}
        options={{ title: 'Quadras' }}
      />
      <Stack.Screen
        name="Loja"
        component={LojaScreen}
        options={{ title: 'Loja' }}
      />
      <Stack.Screen
        name="JogoDetail"
        component={JogoDetailScreen}
        options={{ title: 'Detalhes do Jogo' }}
      />
    </Stack.Navigator>
  );
}

// Componente de Loading
function LoadingScreen() {
  const theme = useTheme();
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: theme.colors.background }}>
      <Text style={{ fontSize: 18, color: theme.colors.primary }}>Carregando...</Text>
    </View>
  );
}

// Navegador principal
export default function AppNavigator() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <LoadingScreen />;
  }

  return isAuthenticated ? <AppStack /> : <AuthStack />;
}

