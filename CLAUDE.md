# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

LexiType is a desktop typing practice application. The codebase is currently a Tauri v2 + Vue 3 scaffold — no app-specific features have been implemented yet. The `UI/` directory contains the authoritative design specifications (mockups + design tokens) that drive all implementation work.

## Commands

```bash
npm run tauri dev       # Start app in development mode (launches Vite + Tauri with hot reload)
npm run tauri build     # Build production binary
npm run dev             # Frontend-only dev server (no Tauri shell, useful for UI iteration)
npm run build           # Type-check (vue-tsc) + build frontend assets
```

Rust-only check (fast, no linking):
```bash
cd src-tauri && cargo check
```

## Architecture

**Tauri 2 IPC pattern:** Frontend (Vue/TS) calls Rust backend functions via `invoke()` from `@tauri-apps/api/core`. Rust functions annotated with `#[tauri::command]` are registered in `lib.rs` via `invoke_handler(tauri::generate_handler![...])`.

- **`src/`** — Vue 3 frontend (TypeScript, `<script setup lang="ts">`)
  - `main.ts` — app entry, mounts Vue to `#app`
  - `App.vue` — root component (currently default template)
- **`src-tauri/src/`** — Rust backend
  - `main.rs` — system entry point, delegates to `lib::run()`
  - `lib.rs` — Tauri builder, plugin registration, command handlers
- **`src-tauri/capabilities/`** — Tauri permission declarations (which commands the frontend may call)

**Tauri config:** `src-tauri/tauri.conf.json` defines the dev server URL (`localhost:1420`), build commands, window settings, and app identifier (`com.lexitype.app`).

## Design System

The `UI/` directory is the single source of truth for visual design. Before implementing any UI:

1. **Dark theme tokens:** `UI/ghost_type/DESIGN.md`
2. **Light theme tokens:** `UI/ghost_type_light/DESIGN.md`
3. **Screen mockups:** Each subdirectory in `UI/` has `code.html` (standalone HTML prototype) + `screen.png` (screenshot)

Key design decisions:
- Dual-font: **JetBrains Mono** for typing display and stats, **Inter** (dark) / **Hanken Grotesk** (light) for UI chrome
- Typing area max-width: 800px (dark) / 1120px container (light)
- Color tokens use teal primary, green secondary, orange tertiary with full Material Design 3-style elevation system

## Known Issue: Vue Version Pin

Vue is pinned to `3.5.13` (not `^3.5.13`) in package.json because Vue 3.5.36 published with `workspace:*` protocol dependencies that npm cannot resolve. Do not change this to a caret range until Vue publishes a fix.
