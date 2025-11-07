# 🔧 Solução do Erro: expo-router

## ❌ Erro Encontrado
```
Internal Error:
Project is not setup correctly for static rendering (check terminal for more info):
A version of expo-router with Node.js support is not installed in the project.
Cannot find module 'expo-router/_error'
```

## ✅ Solução Aplicada

### Problema
O `app.json` estava configurado com `"output": "static"`, que requer `expo-router` para static rendering. Como o projeto usa **React Navigation** (não Expo Router), isso causava o erro.

### Correção
Removida a configuração `"output": "static"` do `app.json`, permitindo que o Expo use o modo padrão compatível com React Navigation.

### Mudanças no `app.json`

**Antes:**
```json
"web": {
  "output": "static",  // ❌ Requer expo-router
  ...
}
```

**Depois:**
```json
"web": {
  "bundler": "metro",  // ✅ Modo padrão, compatível com React Navigation
  ...
}
```

## 🚀 Como Usar Agora

1. **Limpar cache (se necessário):**
```bash
rm -rf .expo web-build
npm start -- --reset-cache
```

2. **Iniciar na web:**
```bash
npm run web
```

## ✅ Status
- ✅ Erro corrigido
- ✅ Configuração ajustada para React Navigation
- ✅ Pronto para usar na web

## 📝 Nota
O projeto usa **React Navigation**, não **Expo Router**. Isso é intencional e correto para este projeto.

