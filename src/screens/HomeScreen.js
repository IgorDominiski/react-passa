import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../contexts/ThemeContext';
import { useNavigation } from '@react-navigation/native';
import Header from '../components/Header';
import Carousel from '../components/Carousel';
import Card from '../components/Card';
import Footer from '../components/Footer';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Dados do carrossel
const carouselSlides = [
  {
    image: require('../../assets/imgs/G0Qyfk7WYAAPfps.png'),
    title: 'Tudo empatado na final!',
    subtitle: 'Cruzeiro e Corinthians empatam em Minas Gerais e jogo será decidido em São Paulo.',
    category: 'Brasileirão',
  },
  {
    image: require('../../assets/imgs/selecao_bras_fem_fut_amist_colombia.png'),
    title: 'É do Brasil!',
    subtitle: 'Copa do mundo feminina de 2027 terá como sede o Brasil, a primeira realizada na América do Sul.',
    category: 'Seleção',
  },
  {
    image: require('../../assets/imgs/image.png'),
    title: 'CBF implementa VAR em todas as divisões do futebol feminino.',
    subtitle: 'Nova tecnologia será utilizada em Brasileirão, Copa do Brasil e estaduais.',
    category: 'Tecnologia',
  },
];

// Dados dos destaques
const highlights = [
  {
    id: '1',
    image: require('../../assets/imgs/WhatsApp-Image-2025-08-02-at-21.56.02-1-1024x684.jpeg'),
    title: 'É FESTA! Bastidores do título na Copa América',
    tag: 'Seleção Feminina',
  },
  {
    id: '2',
    image: require('../../assets/imgs/brasileirao.png'),
    title: 'Clássico define líder do Brasileirão Feminino',
    tag: 'Brasileirão',
  },
  {
    id: '3',
    image: require('../../assets/imgs/torcida.png'),
    title: 'Os 10 maiores públicos do futebol feminino no Brasil',
    tag: 'Torcida',
  },
  {
    id: '4',
    image: require('../../assets/imgs/var.png'),
    title: 'VAR analisado: os lances mais polêmicos',
    tag: 'Tecnologia',
  },
];

// Atalhos
const shortcuts = [
  { id: '1', icon: '⚽', title: 'Times', screen: 'Times', description: 'Explore os times do futebol brasileiro' },
  { id: '2', icon: '📅', title: 'Jogos', screen: 'Jogos', description: 'Acompanhe jogos ao vivo e resultados' },
  { id: '3', icon: '🏆', title: 'Torneios', screen: 'Torneios', description: 'Crie torneios e gerencie competições' },
  { id: '4', icon: '👥', title: 'Comunidade', screen: 'Comunidade', description: 'Conecte-se com outros fãs' },
];

export default function HomeScreen() {
  const theme = useTheme();
  const navigation = useNavigation();
  const styles = createStyles(theme);

  const renderHighlight = ({ item }) => (
    <Card
      image={item.image}
      title={item.title}
      tag={item.tag}
      onPress={() => navigation.navigate('Noticias')}
      style={styles.highlightCard}
    />
  );

  const renderShortcut = ({ item }) => (
    <Card
      onPress={() => navigation.navigate(item.screen)}
      style={styles.shortcutCard}
    >
      <View style={styles.shortcutContent}>
        <Text style={styles.shortcutIcon}>{item.icon}</Text>
        <Text style={styles.shortcutTitle}>{item.title}</Text>
        <Text style={styles.shortcutDescription}>{item.description}</Text>
      </View>
    </Card>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Header />
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Carrossel */}
        <Carousel slides={carouselSlides} />

        {/* Destaques */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Destaques</Text>
          <FlatList
            data={highlights}
            renderItem={renderHighlight}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.highlightsList}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
          />
        </View>

        {/* Atalhos */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Navegação Rápida</Text>
          <Text style={styles.sectionSubtitle}>
            Acesse rapidamente as principais seções do app
          </Text>
          <FlatList
            data={shortcuts}
            renderItem={renderShortcut}
            keyExtractor={(item) => item.id}
            numColumns={2}
            columnWrapperStyle={styles.shortcutsRow}
            contentContainerStyle={styles.shortcutsList}
            scrollEnabled={false}
          />
        </View>

        {/* Sobre as Meninas */}
        <View style={styles.aboutSection}>
          <Text style={styles.aboutTitle}>Conheça as Meninas do Passa a Bola</Text>
          <Text style={styles.aboutSubtitle}>
            As vozes por trás da maior plataforma de futebol feminino do Brasil
          </Text>
          {/* Aqui você pode adicionar cards das fundadoras */}
        </View>

        {/* Footer */}
        <Footer />
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = (theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    scrollView: {
      flex: 1,
    },
    section: {
      padding: 20,
      backgroundColor: theme.colors.gray.light,
    },
    sectionTitle: {
      fontSize: 24,
      fontWeight: '700',
      color: theme.colors.primary,
      marginBottom: 8,
    },
    sectionSubtitle: {
      fontSize: 16,
      color: theme.colors.textLight,
      marginBottom: 20,
    },
    highlightsList: {
      paddingVertical: 10,
    },
    highlightCard: {
      width: SCREEN_WIDTH * 0.75,
      marginRight: 16,
    },
    separator: {
      width: 16,
    },
    shortcutsList: {
      paddingVertical: 10,
    },
    shortcutsRow: {
      justifyContent: 'space-between',
      marginBottom: 16,
    },
    shortcutCard: {
      width: (SCREEN_WIDTH - 60) / 2,
      minHeight: 150,
    },
    shortcutContent: {
      padding: 20,
      alignItems: 'center',
    },
    shortcutIcon: {
      fontSize: 40,
      marginBottom: 12,
    },
    shortcutTitle: {
      fontSize: 18,
      fontWeight: '700',
      color: theme.colors.primary,
      marginBottom: 8,
      textAlign: 'center',
    },
    shortcutDescription: {
      fontSize: 14,
      color: theme.colors.textLight,
      textAlign: 'center',
      lineHeight: 20,
    },
    aboutSection: {
      padding: 40,
      backgroundColor: theme.colors.gray.light,
    },
    aboutTitle: {
      fontSize: 28,
      fontWeight: '800',
      color: theme.colors.primary,
      marginBottom: 15,
      textAlign: 'center',
    },
    aboutSubtitle: {
      fontSize: 16,
      color: theme.colors.textLight,
      textAlign: 'center',
      lineHeight: 24,
    },
  });

