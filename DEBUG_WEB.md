# 🐛 Debug - Página em Branco na Web

## ✅ Correções Aplicadas

### 1. Error Boundary
- Adicionado componente de Error Boundary no `App.js`
- Agora erros são capturados e exibidos na tela
- Console mostra detalhes dos erros

### 2. Loading Screen
- Substituído `return null` por componente de Loading
- Evita tela em branco durante carregamento

### 3. Storage Adaptado para Web
- Criado `src/utils/storage.js`
- Usa `localStorage` na web e `AsyncStorage` no mobile
- Resolve problemas de armazenamento na web

### 4. Tratamento de Erros Melhorado
- AuthContext agora trata erros sem quebrar
- Continua funcionando mesmo com erros de storage

## 🔍 Como Debugar

### 1. Abrir Console do Navegador
- Pressione `F12` ou `Cmd+Option+I` (Mac)
- Vá na aba "Console"
- Veja se há erros em vermelho

### 2. Verificar Erros Comuns

#### Erro: "Cannot read property..."
- Componente tentando acessar propriedade undefined
- Verifique se todos os dados estão sendo passados corretamente

#### Erro: "Module not found"
- Dependência faltando
- Execute: `npm install`

#### Erro: "localStorage is not defined"
- Já corrigido com `src/utils/storage.js`
- Se persistir, limpe cache: `npm start -- --reset-cache`

### 3. Verificar Network
- Aba "Network" no DevTools
- Veja se arquivos estão carregando
- Verifique se há requisições falhando

## 🚀 Testar Agora

1. **Limpar tudo:**
```bash
rm -rf .expo web-build node_modules/.cache
npm start -- --reset-cache
```

2. **Abrir no navegador:**
```bash
npm run web
```

3. **Verificar Console:**
- Abra DevTools (F12)
- Veja mensagens de erro
- Compartilhe os erros se persistirem

## 📝 Checklist

- [x] Error Boundary adicionado
- [x] Loading screen implementado
- [x] Storage adaptado para web
- [x] Tratamento de erros melhorado
- [ ] Verificar console do navegador
- [ ] Testar funcionalidades básicas

## 💡 Próximos Passos

Se ainda estiver em branco:
1. Abra o console (F12)
2. Copie os erros que aparecem
3. Verifique se todas as imagens existem
4. Teste componente por componente

