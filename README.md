# 🎮 Brawl Stars — Seleção de Brawler

Projeto React com estrutura organizada em componentes, ícones e estilos separados.

## 📁 Estrutura

```
brawl-stars/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── StarsCanvas.jsx    ← canvas animado de estrelas
│   │   ├── BrawlerCard.jsx    ← card individual de cada brawler
│   │   ├── BrawlerTrack.jsx   ← trilha rolável com drag/scroll
│   │   ├── DescPanel.jsx      ← painel de descrição inferior
│   │   └── index.js           ← barrel export
│   ├── icons/
│   │   ├── ArrowLeft.jsx
│   │   ├── ArrowRight.jsx
│   │   ├── StarIcon.jsx
│   │   └── index.js           ← barrel export
│   ├── data/
│   │   └── brawlers.js        ← dados de todos os brawlers
│   ├── styles/
│   │   ├── global.css         ← reset e variáveis CSS
│   │   ├── App.css            ← layout geral
│   │   └── BrawlerCard.css    ← estilos dos cards
│   ├── App.jsx                ← componente raiz
│   └── index.jsx              ← entry point React
└── package.json
```

## 🚀 Como rodar

```bash
# 1. Instalar dependências
npm install

# 2. Rodar em modo desenvolvimento
npm start
```

Acesse: http://localhost:3000

## ✨ Funcionalidades

- Fundo estrelado animado (canvas)
- Brawlers flutuando com animação individual
- Rolagem horizontal via arrastar, scroll do mouse ou toque
- Botões de seta para navegar
- Painel de descrição com raridade e história do brawler
- 20 brawlers incluídos
