# LexiType

A desktop typing practice application built with Tauri 2, Vue 3, and Rust.

## Features

- **Typing Practice** — Real-time character-level feedback with WPM and accuracy tracking
- **Dictionary** — Vocabulary management with search, category filtering, and mastery tracking
- **Statistics** — WPM trend charts, activity heatmap, and session history
- **Data Management** — Import/export vocabulary packs, backup progress data
- **Dark / Light Theme** — Full Material Design 3 token system with instant switching

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Vue 3.5 + TypeScript 5.6 + Vite 6 |
| Desktop Shell | Tauri 2 |
| Backend | Rust (edition 2021) |
| Fonts | JetBrains Mono (typing) + Inter (UI) |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) >= 18
- [Rust](https://www.rust-lang.org/tools/install) (stable)
- [Tauri Prerequisites](https://v2.tauri.app/start/prerequisites/)

### Install & Run

```bash
# Install dependencies
npm install

# Development (launches desktop app with hot reload)
npm run tauri dev

# Build production binary
npm run tauri build
```

### Frontend Only

```bash
npm run dev       # Vite dev server at localhost:1420
npm run build     # Type-check + production build
```

## Project Structure

```
├── src/                    # Vue frontend
│   ├── components/         # Shared components (SideNavBar, TopAppBar)
│   ├── pages/              # Route pages (Typing, Dictionary, Statistics, Settings)
│   ├── theme/              # Design tokens & theme composable
│   ├── styles/             # Global CSS with CSS custom properties
│   └── router/             # Vue Router config
├── src-tauri/              # Rust backend
│   └── src/
│       ├── main.rs         # System entry point
│       └── lib.rs          # Tauri commands & plugin registration
└── UI/                     # Design mockups & design system specs
```

## Recommended IDE

- [VS Code](https://code.visualstudio.com/) + [Vue - Official](https://marketplace.visualstudio.com/items?itemName=Vue.volar) + [Tauri](https://marketplace.visualstudio.com/items?itemName=tauri-apps.tauri-vscode) + [rust-analyzer](https://marketplace.visualstudio.com/items?itemName=rust-lang.rust-analyzer)

## License

MIT
