# 🌐 Como Usar o Projeto na Web

## 🚀 Iniciar na Web

Para abrir o projeto no navegador web, execute:

```bash
npm run web
```

Ou simplesmente:

```bash
npm start
```

E depois pressione `w` no terminal para abrir no navegador.

## 📋 O que foi configurado

### 1. Dependências Web Adicionadas
- `react-native-web`: Permite usar componentes React Native na web
- `react-dom`: Necessário para renderizar React na web
- `expo-web-browser`: Para abrir links externos
- `@expo/metro-runtime`: Runtime do Metro bundler para web

### 2. Arquivos Criados
- `web/index.html`: HTML base para a aplicação web
- `metro.config.js`: Configuração do Metro bundler com suporte web
- `index.web.js`: Ponto de entrada para web
- `app.json`: Configuração web adicionada

### 3. Configurações
- ✅ Suporte a PWA (Progressive Web App)
- ✅ Meta tags para SEO
- ✅ Tema color configurado
- ✅ Splash screen para web
- ✅ Favicon configurado

## 🎯 Funcionalidades Web

O projeto agora funciona tanto em:
- 📱 **Mobile** (iOS/Android via Expo Go)
- 🌐 **Web** (Navegadores modernos)

## 🔧 Comandos Disponíveis

```bash
# Iniciar servidor de desenvolvimento (escolhe plataforma)
npm start

# Iniciar especificamente para web
npm run web

# Iniciar para Android
npm run android

# Iniciar para iOS
npm run ios
```

## 🌍 Acessar no Navegador

Após executar `npm run web`, o projeto será aberto automaticamente em:
- **URL local**: `http://localhost:8081` ou `http://localhost:19006`

## 📱 Responsividade

O projeto está configurado para funcionar bem em:
- 💻 Desktop (1920px+)
- 📱 Tablet (768px - 1024px)
- 📱 Mobile (320px - 767px)

## ⚠️ Notas Importantes

1. **Alguns recursos mobile podem não funcionar na web:**
   - Câmera nativa
   - Notificações push
   - Alguns gestos específicos de mobile

2. **Funcionalidades que funcionam:**
   - ✅ Navegação entre telas
   - ✅ Autenticação
   - ✅ Carrossel de imagens
   - ✅ Cards e componentes visuais
   - ✅ Formulários
   - ✅ Links e navegação

3. **Performance:**
   - A primeira carga pode ser mais lenta
   - Use cache do navegador para melhor performance
   - Otimizações automáticas do Expo

## 🐛 Solução de Problemas

### Erro: "Cannot find module 'react-native-web'"
```bash
npm install react-native-web react-dom
```

### Erro: "Metro bundler failed"
```bash
npm start -- --reset-cache
```

### Página em branco
1. Abra o console do navegador (F12)
2. Verifique erros no console
3. Limpe o cache: `npm start -- --reset-cache`

## 🎨 Personalização Web

Para personalizar a experiência web, edite:
- `web/index.html` - HTML base
- `app.json` - Configurações web
- Componentes individuais podem ter estilos específicos para web

## ✅ Pronto!

Agora você pode desenvolver e testar o projeto diretamente no navegador web! 🎉

