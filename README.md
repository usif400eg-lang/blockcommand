# BLOCKCOMMAND

<div align="center">

![BlockCommand Logo](assets/logo.svg)

### Minecraft Command Encyclopedia & Visual Generator
**"Explore. Build. Understand. Master Minecraft Commands."**

[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg)](LICENSE)
[![Minecraft Java](https://img.shields.io/badge/Minecraft%20Java-1.21.x%20Tricky%20Trials-06b6d4.svg)](#)
[![No Dependencies](https://img.shields.io/badge/Dependencies-Vanilla%20JS%20%7C%20Zero%20Frameworks-10b981.svg)](#)
[![GitHub Pages](https://img.shields.io/badge/Deployment-GitHub%20Pages%20Ready-3b82f6.svg)](#)

</div>

---

## 🌟 Overview

**BlockCommand** is a production-grade Minecraft command encyclopedia, visual generator, syntax validator, and developer workbench designed specifically for Minecraft Java Edition (with primary focus on 1.21.x Tricky Trials and 1.20.5+ item components).

Unlike simple generators with hardcoded or invented syntax, BlockCommand stores verified Minecraft syntax trees in structured JSON datasets, featuring visual flow builders for `/execute`, full `/tellraw` chat visualizers, `/scoreboard` multi-step sequence generators, target selector builders, and syntax checkers.

---

## ✨ Features

- 📖 **Command Encyclopedia:** Complete browser for Java Edition commands with syntax variations, argument tables, permission levels, common pitfalls, and verified working examples.
- 🗡️ **Java 1.20.5+ / 1.21 Item Components Generator:** Generates modern structured item components `[custom_name='...', enchantments={levels:{...}}, unbreakable={}]` (e.g. Mace with Wind Burst, custom swords, armor).
- ⚡ **Visual Execute Chain Builder:** Interactive node diagram visualizer for building `/execute (as, at, positioned, if/unless, store, run)` logic flow.
- 🧟 **Summon Entity Builder:** Create custom mobs, boss health attributes, armor/weapon equipment, and AI flags (NoAI, Silent, Invulnerable, PersistenceRequired).
- 💬 **Tellraw & Chat Visualizer:** Build interactive JSON text components with colors, styles (bold/italic/strikethrough), hover tooltips, and click actions alongside a live Minecraft in-game chat box simulator.
- 📊 **Scoreboard System Builder:** Generate complete multi-line command block setups for objectives, HUD sidebar slots, criteria, math operations, and teams.
- 🎯 **Target Selector Builder:** Visual argument filter for `@p`, `@a`, `@e`, `@r`, `@s`, and `@n` with distance, type, scoreboards, and tag rules.
- 📜 **Databases for Gamerules, Effects, Enchantments & Entities:** Quick search, amplifier explanations, and 1-click command copying.
- 🔍 **Instant Global Search (Ctrl + K):** Rapid keyboard-accessible fuzzy search across commands, subcommands, selectors, and tools.
- ✅ **Command Syntax Validator:** Checks command structures, unknown names, unclosed brackets, and version requirements.
- ★ **Local Workbench:** Pin favorite commands, view history, and organize custom command collections stored 100% locally in your browser.

---

## 📁 Project Structure

```text
blockcommand/
│
├── index.html                  # Single page semantic application shell
├── README.md                   # Project documentation
├── LICENSE                     # MIT License
├── .gitignore                  # Git ignore rules
│
├── assets/
│   ├── favicon.svg             # Favicon
│   └── logo.svg                # Geometric vector brand logo
│
├── css/
│   ├── main.css                # Design tokens & dark developer theme
│   ├── components.css          # Navigation, cards, forms, modals & toasts
│   ├── animations.css          # Typewriter, pulses & micro-animations
│   └── responsive.css          # Mobile drawer & tablet layouts
│
├── data/
│   ├── commands/
│   │   ├── player.json         # /give, /clear, /effect, /enchant, /tp...
│   │   ├── world.json          # /time, /weather, /gamerule, /worldborder...
│   │   ├── entity.json         # /summon, /damage, /ride, /attribute...
│   │   ├── blocks.json         # /setblock, /fill, /clone, /place...
│   │   ├── scoreboard.json     # /scoreboard, /team...
│   │   ├── data.json           # /data, /datapack, /function, /tag, /execute...
│   │   ├── server.json         # /op, /kick, /whitelist, /schedule, /random...
│   │   └── communication.json  # /tellraw, /title, /bossbar, /say, /msg...
│   │
│   ├── selectors.json          # Target selectors & filter arguments
│   ├── gamerules.json          # Gamerule database
│   ├── effects.json            # Status effects registry & icons
│   ├── enchantments.json       # Enchantments with compatibility
│   ├── items.json              # 1.21 items and blocks catalog
│   ├── entities.json           # Entity registry and summon examples
│   ├── examples.json           # Curated command systems
│   └── versions.json           # Version compatibility matrix
│
└── js/
    ├── app.js                  # Main bootstrap & fallback data engine
    ├── router.js               # Client-side hash router
    ├── search.js               # Global search (Ctrl + K)
    ├── storage.js              # LocalStorage manager (Favorites, History)
    ├── modal.js                # Modal window controller
    ├── toast.js                # Toast notification system
    ├── clipboard.js            # Clipboard copy helper
    ├── version.js              # Version switcher engine
    ├── validator.js            # Syntax validator
    │
    ├── encyclopedia.js         # Command encyclopedia view
    ├── generator.js            # Unified generator hub
    ├── selectors.js            # Target selector builder
    ├── summon.js               # Summon mob builder
    ├── scoreboard.js           # Scoreboard builder
    ├── tellraw.js              # Tellraw JSON chat builder
    │
    └── tools/
        ├── give.js             # 1.20.5+ item components generator
        ├── effect.js           # /effect generator
        ├── teleport.js         # /tp & /teleport generator
        ├── fill.js             # /fill builder
        ├── setblock.js         # /setblock builder
        └── execute.js          # /execute visual node flow builder
```

---

## 🚀 Getting Started

### Run Directly in Browser
You can open `index.html` directly in any modern web browser.

### Run with a Local Static Server
If you prefer running via a local development server:

```powershell
# Using Python
python -m http.server 8080

# Or using Node npx http-server
npx http-server . -p 8080
```
Open `http://localhost:8080` in your browser.

---

## 🌐 GitHub Pages Deployment

1. Push this repository to GitHub.
2. Navigate to **Settings** > **Pages**.
3. Under **Build and deployment** > **Source**, select **Deploy from a branch**.
4. Choose `main` branch with `/ (root)` folder and click **Save**.
5. Your platform is live instantly at `https://<your-username>.github.io/<repo-name>/`!

---

## 🗺️ Roadmap

- [x] **v1.0**: Complete Java 1.21.x command encyclopedia, item components generator, visual execute flow, tellraw chat builder, summon builder, scoreboard builder, gamerule database, syntax validator, favorites, history, and search.
- [ ] **v1.1**: Datapack function exporter, custom sound effect builder, particle trajectory simulator.
- [ ] **v1.2**: Bedrock Edition command syntax dataset & cross-edition translator.
- [ ] **v2.0**: Community command snippet library with import/export collections.

---

## 📄 License

Distributed under the [MIT License](LICENSE).
