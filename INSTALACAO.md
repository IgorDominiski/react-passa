# 📱 Guia de Instalação - Passa a Bola React Native

## Passo a Passo para Rodar o App

### 1. Instalar Dependências Globais

```bash
# Instalar Expo CLI globalmente
npm install -g expo-cli

# Ou usando yarn
yarn global add expo-cli
```

### 2. Instalar Dependências do Projeto

```bash
# No diretório do projeto
npm install

# Ou
yarn install
```

### 3. Iniciar o Servidor de Desenvolvimento

```bash
npm start

# Ou
yarn start
```

### 4. Testar no Dispositivo

#### Opção 1: Expo Go (Recomendado para desenvolvimento)
1. Instale o app **Expo Go** na App Store (iOS) ou Google Play (Android)
2. Abra o app Expo Go
3. Escaneie o QR code que aparece no terminal
4. O app será carregado no seu dispositivo

#### Opção 2: Emulador/Simulador
- **iOS**: Pressione `i` no terminal (requer Xcode e simulador iOS)
- **Android**: Pressione `a` no terminal (requer Android Studio e emulador)

### 5. Comandos Úteis

```bash
# Iniciar em modo específico
npm run ios      # iOS
npm run android  # Android
npm run web      # Web (não recomendado para este projeto)

# Limpar cache
expo start -c

# Ver logs
expo start --tunnel
```

## 🔧 Solução de Problemas

### Erro: "Module not found"
```bash
# Limpar cache e reinstalar
rm -rf node_modules
npm install
expo start -c
```

### Erro: "Metro bundler"
```bash
# Resetar Metro bundler
npm start -- --reset-cache
```

### Erro: "Port already in use"
```bash
# Matar processo na porta 8081
npx kill-port 8081
# Ou mudar a porta
expo start --port 8082
```

## 📦 Estrutura de Dependências

### Principais Dependências
- `expo`: ~49.0.0
- `react`: 18.2.0
- `react-native`: 0.72.6
- `@react-navigation/native`: ^6.1.9
- `@react-navigation/native-stack`: ^6.9.17
- `@react-navigation/bottom-tabs`: ^6.5.11
- `expo-linear-gradient`: ~12.3.0
- `expo-image`: ~1.1.1
- `@react-native-async-storage/async-storage`: 1.18.2

## 🚀 Próximos Passos Após Instalação

1. **Testar Login**: Use qualquer email/senha para testar o fluxo de autenticação
2. **Navegar pelas Telas**: Explore todas as telas através da navegação inferior
3. **Verificar Funcionalidades**: Teste o carrossel, cards e navegação
4. **Desenvolver Features**: Implemente as funcionalidades específicas de cada tela

## 📱 Requisitos do Sistema

- **Node.js**: 16.x ou superior
- **npm**: 7.x ou superior (ou yarn)
- **Expo CLI**: Versão mais recente
- **Dispositivo**: iOS 11+ ou Android 5+

## 💡 Dicas

- Use o **Expo Go** para desenvolvimento rápido
- Para produção, considere usar **EAS Build** (Expo Application Services)
- Mantenha o app Expo Go atualizado
- Use o modo **tunnel** se tiver problemas de rede

## 🔐 Variáveis de Ambiente (Opcional)

Crie um arquivo `.env` na raiz do projeto para configurações:

```env
API_URL=https://api.passabola.com
API_KEY=your_api_key_here
```

