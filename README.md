# 🐾 PetAdopt

![GitHub repo size](https://img.shields.io/github/repo-size/WeldonPereira/petadopt?style=for-the-badge)
![GitHub language count](https://img.shields.io/github/languages/count/WeldonPereira/petadopt?style=for-the-badge)
![GitHub last commit](https://img.shields.io/github/last-commit/WeldonPereira/petadopt?style=for-the-badge)

O **PetAdopt** é uma plataforma Full Stack completa desenvolvida para facilitar o processo de adoção de animais. O projeto une uma experiência de usuário moderna (SPA) com um ecossistema robusto de gerenciamento de dados, permitindo que protetores cadastrem animais e futuros adotantes encontrem seus novos melhores amigos.
<img width="1349" height="628" alt="Captura de tela 2026-02-26 152209" src="https://github.com/user-attachments/assets/f2452735-1b1b-4db8-b71a-4d0f60487ea9" />

## 🚀 Funcionalidades Principais

- **Interface One-Page:** Navegação fluida e intuitiva com scroll suave.
- **Galeria de Pets:** Visualização dinâmica de animais disponíveis para adoção.
- **Gerenciamento de Pets:** Sistema completo de cadastro (Create) e listagem (Read).
- **Design Responsivo:** Adaptado para dispositivos móveis e desktops utilizando Tailwind CSS.
- **Feedback em Tempo Real:** Notificações interativas via `react-hot-toast`.

## 🛠️ Tecnologias Utilizadas

### Frontend
- **React.js** (Vite)
- **Tailwind CSS** (Estilização Moderna)
- **React Router Dom** (Navegação interna)
- **Axios** (Consumo de API)

### Backend
- **Node.js & Express**
- **MongoDB** (Banco de Dados NoSQL)
- **Mongoose** (Modelagem de dados)
- **Cors** (Segurança de requisições)


## 📁 Estrutura do Repositório

```text
petadopt/
├── client/frontend/    # Aplicação React (Vite)
│   ├── src/components/ # Componentes (Navbar, Hero, About, etc.)
│   ├── src/utils/      # Configurações de API (Axios)
│   └── src/App.jsx     # Estrutura principal One-Page
├── server/             # API REST (Node.js/Express)
│   ├── controllers/    # Lógica de negócio e CRUD
│   ├── models/         # Definição de Schemas (Pet.js)
│   ├── routes/         # Endpoints da API
│   └── server.js       # Ponto de entrada e conexão DB
└── README.md           # Documentação do projeto
