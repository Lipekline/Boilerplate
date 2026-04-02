# 📱 React Native App – Estrutura do Projeto



---

## 💀 Pré-requisitos
- node 20.19.4 
- yarn 1.22.22
- Expo 54.0.0 
---



## 🚀 Iniciando APP
```sh
cd app
yarn install
yarn start --tunnel


No powershell, executar o comando abaixo para listar todos arquivos
Get-ChildItem -Recurse -Exclude node_modules |
Where-Object { $_.FullName -notmatch "node_modules" } |
Select-Object FullName

```




Este projeto é um aplicativo React Native utilizando **Redux Toolkit**, **Context API**, **i18n próprio**, **Theme (Dark / Light)**, **AsyncStorage** e **React Navigation**.

Abaixo está a estrutura do projeto explicada arquivo por arquivo.

---

## 📂 Estrutura do Projeto 
```bash
.
📁 src
│
├── 📁 components
│   └── 📄 ThemeToggle.js
│       # Componente reutilizável responsável por alternar o tema da aplicação
│       # (ex: claro / escuro), normalmente integrado ao ThemeContext.
│
├── 📁 i18n
│   # Responsável por toda a estrutura de internacionalização (traduções).
│
│   ├── 📁 locales
│   │   # Contém os arquivos de tradução organizados por idioma.
│   │
│   │   ├── 📁 en
│   │   │   # Traduções em inglês.
│   │   │
│   │   │   ├── 📄 HomeScreenTranslation.js
│   │   │   │   # Textos e labels usados na tela Home (inglês).
│   │   │   ├── 📄 LoginScreenTranslation.js
│   │   │   │   # Textos e labels usados na tela Login (inglês).
│   │   │   └── 📄 OnboardingScreenTranslation.js
│   │   │       # Textos e mensagens da tela de onboarding (inglês).
│   │   │
│   │   └── 📁 pt
│   │       # Traduções em português.
│   │
│   │       ├── 📄 HomeScreenTranslation.js
│   │       │   # Textos e labels usados na tela Home (português).
│   │       ├── 📄 LoginScreenTranslation.js
│   │       │   # Textos e labels usados na tela Login (português).
│   │       └── 📄 OnboardingScreenTranslation.js
│   │           # Textos e mensagens da tela de onboarding (português).
│   │
│   ├── 📄 I18nContext.js
│   │   # Contexto global responsável por controlar o idioma atual
│   │   # e disponibilizar funções de tradução para a aplicação.
│   │
│   └── 📄 index.js
│       # Arquivo centralizador da configuração do i18n,
│       # normalmente exporta provider, hooks ou helpers.
│
├── 📁 navigation
│   # Configuração de navegação usando React Navigation.
│
│   ├── 📄 RootStack.js
│   │   # Define o stack principal da aplicação (ex: Login, Home, Onboarding).
│   │
│   └── 📄 TabNavigator.js
│       # Define a navegação por abas (Bottom Tabs ou Top Tabs).
│
├── 📁 screens
│   # Contém todas as telas principais da aplicação.
│
│   ├── 📄 ExampleScreen.js
│   │   # Tela de exemplo ou teste, geralmente usada como base.
│   │
│   ├── 📄 HomeScreen.js
│   │   # Tela principal da aplicação após o login.
│   │
│   ├── 📄 LoginScreen.js
│   │   # Tela responsável pela autenticação do usuário.
│   │
│   ├── 📄 OnboardingScreen.js
│   │   # Tela exibida no primeiro acesso, com introdução ao app.
│   │
│   └── 📄 ProfileScreen.js
│       # Tela de perfil do usuário (dados, preferências, logout, etc).
│
├── 📁 services
│   # Camada responsável por comunicação externa.
│
│   └── 📄 api.js
│       # Configuração do cliente HTTP (ex: Axios),
│       # centraliza chamadas para a API/backend.
│
├── 📁 store
│   # Configuração global do Redux (ou Redux Toolkit).
│
│   ├── 📁 slices
│   │   # Slices responsáveis por partes específicas do estado global.
│   │
│   │   ├── 📄 authSlice.js
│   │   │   # Gerencia estado de autenticação (login, token, usuário).
│   │   │
│   │   └── 📄 homeSlice.js
│   │       # Gerencia estado relacionado à tela Home.
│   │
│   └── 📄 index.js
│       # Configuração da store Redux e combinação dos reducers.
│
├── 📁 theme
│   # Gerenciamento de temas e estilos globais.
│
│   ├── 📄 colors.js
│   │   # Paleta de cores centralizada usada em toda a aplicação.
│   │
│   ├── 📄 dark.js
│   │   # Configuração completa do tema escuro.
│   │
│   ├── 📄 light.js
│   │   # Configuração completa do tema claro.
│   │
│   └── 📄 ThemeContext.js
│       # Contexto responsável por controlar o tema atual
│       # e permitir alternância entre light/dark.
│
├── 📄 App.js
│   # Componente raiz da aplicação.
│   # Normalmente envolve Providers (Redux, Theme, i18n, Navigation).
│
└── 📄 index.js
    # Ponto de entrada da aplicação (registro do App).

```

## 🧩 Components

### `src/components/ThemeToggle.js`
Componente responsável por alternar entre **tema claro e escuro**.
Utiliza o `ThemeContext` e salva a preferência do usuário no `AsyncStorage`.

---

## 🌍 Internacionalização (i18n)

### `src/i18n/I18nContext.js`
Contexto global de internacionalização.
- Detecta idioma do dispositivo
- Permite troca manual de idioma
- Persiste idioma no `AsyncStorage`
- Expõe o método `t()` para tradução

---

### `src/i18n/index.js`
Arquivo central que **registra todas as traduções**.
Organiza traduções por idioma e por tela.

---

### `src/i18n/locales/pt/*`
Arquivos de tradução em **Português** separados por tela:
- `HomeScreenTranslation.js`
- `LoginScreenTranslation.js`
- `OnboardingScreenTranslation.js`

---

### `src/i18n/locales/en/*`
Arquivos de tradução em **Inglês** separados por tela:
- `HomeScreenTranslation.js`
- `LoginScreenTranslation.js`
- `OnboardingScreenTranslation.js`

---

## 🧭 Navegação

### `src/navigation/RootStack.js`
Stack principal da aplicação.
Responsável por:
- Onboarding
- Login
- Navegação para o fluxo autenticado (Tabs)

---

### `src/navigation/TabNavigator.js`
Navegação por abas (Bottom Tabs).
Contém telas principais do app após login, como:
- Home
- Profile
- Example

---

## 📱 Screens

### `src/screens/HomeScreen.js`
Tela inicial do app.
- Usa Redux para buscar dados
- Usa i18n para textos
- Usa Theme para cores
- Contém menu, busca e cards de resumo

---

### `src/screens/LoginScreen.js`
Tela de autenticação.
- Login com Redux (`authSlice`)
- Opção de lembrar credenciais
- Textos internacionalizados
- Integração com AsyncStorage

---

### `src/screens/OnboardingScreen.js`
Tela de onboarding inicial.
- Slides animados
- Textos via i18n
- Opção de não mostrar novamente
- Persistência no AsyncStorage

---

### `src/screens/ProfileScreen.js`
Tela de perfil do usuário.
Preparada para:
- Exibir dados do usuário
- Alternar tema
- Exibir idioma atual

---

### `src/screens/ExampleScreen.js`
Tela de exemplo/demonstração.
Usada para testes ou futuras implementações.

---

## 🌐 Services

### `src/services/api.js`
Configuração do **Axios**.
Centraliza:
- Base URL
- Headers
- Interceptors (futuro)
- Requisições HTTP do app

---

## 🧠 Estado Global (Redux)

### `src/store/index.js`
Configuração da Redux Store.
Registra todos os slices da aplicação.

---

### `src/store/slices/authSlice.js`
Slice responsável por autenticação.
- Login
- Logout
- Restore session
- Controle de loading e erro

---

### `src/store/slices/homeSlice.js`
Slice responsável pelos dados da Home.
- Busca dados principais
- Busca banners
- Controle de loading e erro por seção

---

## 🎨 Tema (Theme)

### `src/theme/colors.js`
Paleta base de cores do app.
Usada tanto no tema claro quanto no escuro.

---

### `src/theme/light.js`
Configuração do **tema claro**.

---

### `src/theme/dark.js`
Configuração do **tema escuro**.

---

### `src/theme/ThemeContext.js`
Contexto global de tema.
- Alterna Light / Dark
- Detecta tema salvo
- Persiste no AsyncStorage
- Integra com NavigationContainer

---

## 🚀 Arquivos Raiz

### `App.js`
Arquivo principal do app.
- Envolve Redux Provider
- Envolve ThemeProvider
- Envolve I18nProvider
- Controla bootstrap inicial (login, onboarding)

---

### `index.js`
Ponto de entrada da aplicação React Native.

---

## ✅ Tecnologias Utilizadas

- React Native
- Expo
- Redux Toolkit
- React Navigation
- Axios
- AsyncStorage
- Context API
- i18n customizado
- Theme Light / Dark

---

## 📌 Observações

- Traduções são separadas por **tela**
- Tema e idioma são persistidos
- Arquitetura escalável para novos módulos

---

Feito com ❤️ e organização 🚀
