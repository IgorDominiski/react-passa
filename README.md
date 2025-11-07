# Passa a Bola - React Native

Aplicativo mobile do Passa a Bola, plataforma de futebol feminino brasileiro, desenvolvido em React Native.

## 🚀 Tecnologias

- **React Native** - Framework mobile
- **Expo** - Plataforma de desenvolvimento
- **React Navigation** - Navegação entre telas
- **AsyncStorage** - Armazenamento local
- **Expo Linear Gradient** - Gradientes
- **Expo Image** - Otimização de imagens

## 📋 Pré-requisitos

- Node.js (versão 16 ou superior)
- npm ou yarn
- Expo CLI instalado globalmente
- Expo Go app no seu dispositivo móvel (para testes)

## 🛠️ Instalação

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd passa-a-bola-1ESA-main-3
```

2. Instale as dependências:
```bash
npm install
# ou
yarn install
```

3. Inicie o servidor de desenvolvimento:
```bash
npm start
# ou
yarn start
```

4. Escaneie o QR code com o Expo Go (iOS) ou o app Expo Go (Android)

## 📱 Estrutura do Projeto

```
├── App.js                 # Componente raiz
├── app.json              # Configuração do Expo
├── package.json          # Dependências
├── assets/              # Imagens e recursos
│   └── imgs/
└── src/
    ├── components/      # Componentes reutilizáveis
    │   ├── Header.js
    │   ├── Footer.js
    │   ├── Carousel.js
    │   └── Card.js
    ├── contexts/        # Contextos React
    │   ├── AuthContext.js
    │   └── ThemeContext.js
    ├── navigation/      # Configuração de navegação
    │   └── AppNavigator.js
    └── screens/         # Telas da aplicação
        ├── HomeScreen.js
        ├── LoginScreen.js
        ├── TimesScreen.js
        ├── JogosScreen.js
        ├── ComunidadeScreen.js
        ├── NoticiasScreen.js
        ├── PerfilScreen.js
        ├── TorneiosScreen.js
        ├── QuadrasScreen.js
        ├── LojaScreen.js
        └── JogoDetailScreen.js
```

## 🎨 Tema

O aplicativo usa um sistema de temas baseado nas cores da CBF:

- **Primary (Roxo)**: `rgb(153, 42, 187)`
- **Secondary (Amarelo)**: `#6bca3f`
- **Green**: `#0b6b3a`
- **Dark**: `rgb(120, 30, 150)`

O tema é gerenciado pelo `ThemeContext` e pode ser acessado em qualquer componente usando o hook `useTheme()`.

## 🔐 Autenticação

O sistema de autenticação é gerenciado pelo `AuthContext` e usa `AsyncStorage` para persistência local. O estado de autenticação é verificado automaticamente ao iniciar o app.

## 📄 Telas Principais

### Home
- Carrossel de notícias em destaque
- Cards de destaques
- Atalhos de navegação rápida
- Seção sobre as fundadoras

### Login
- Formulário de login
- Validação de campos
- Integração com AuthContext

### Perfil
- Informações do usuário
- Opções de configuração
- Logout

### Outras Telas
- Times, Jogos, Comunidade, Notícias, Torneios, Quadras, Loja
- Estrutura básica criada, pronta para desenvolvimento

## 🧭 Navegação

O app usa React Navigation com:
- **Stack Navigator**: Para navegação principal e modais
- **Tab Navigator**: Para as telas principais (Home, Times, Jogos, Comunidade, Notícias)
- **Drawer Navigator**: Menu lateral (opcional)

## 📦 Componentes Principais

### Header
Componente de cabeçalho com:
- Logo centralizada
- Menu hambúrguer
- Busca
- Botão de login/perfil

### Carousel
Carrossel de imagens com:
- Navegação por gestos
- Indicadores
- Autoplay configurável
- Suporte a múltiplos slides

### Card
Card reutilizável para:
- Destaques
- Atalhos
- Listas de conteúdo

### Footer
Rodapé com:
- Links de navegação
- Redes sociais
- Informações da empresa

## 🔄 Próximos Passos

- [ ] Implementar funcionalidades completas das telas
- [ ] Integração com API backend
- [ ] Sistema de notificações push
- [ ] Compartilhamento nativo
- [ ] Melhorias de performance
- [ ] Testes automatizados

## 📝 Notas

- O projeto foi convertido do HTML/CSS/JS original para React Native
- Mantém a identidade visual e funcionalidades principais
- Estrutura modular e escalável
- Pronto para integração com backend

## 🤝 Contribuindo

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT.

