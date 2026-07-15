# 🍽️ Meal Card — Employer Portal

A Vue 3 web application for employers to manage employee **meal card** benefits — adding beneficiaries, ordering and managing cards, topping up balances, and tracking transaction history. Built with Vue 3, TypeScript, Vite, and Pinia. The UI is in Greek.

## Tech Stack

- **Vue 3** (`<script setup>`) + **TypeScript**
- **Vite** — build tool and dev server
- **Vue Router** (hash history) — client-side routing with route-level meta (titles, auth guards)
- **Pinia** — state management (auth, beneficiaries, top-ups, UI state, shared data)
- **Tailwind CSS v4** — utility-first styling
- **Remix Icon** (`@remixicon/vue`) — icon set
- **jsPDF** + **jspdf-autotable** — PDF generation/export
- **xlsx** — Excel import/export (e.g. bulk beneficiary uploads)
- **Docker Compose** — local backend/Redis setup for development

## Features

- 👥 **Beneficiaries management** — add, view, and manage employee beneficiaries; bulk upload via Excel; per-beneficiary detail pages
- 💳 **Card management** — order new cards, view card statuses, track top-up history
- 🕘 **History** — full transaction and top-up history views
- 👤 **Profile** — employer profile management
- ❓ **FAQ & Contact** — support pages
- 🔐 Route-level auth guards and role/permission meta (scaffolded for future backend integration)
- 📄 Export data to PDF/Excel

## Project Structure

```
src/
├── views/            # Page-level components (Home, Beneficiaries, Cards, History, Profile, etc.)
├── components/        # Reusable UI components
├── stores/            # Pinia stores (auth, beneficiary, topup, ui, data)
├── composables/       # Reusable composition-API logic
├── router/            # Vue Router routes, guards, and page-title handling
├── constants/         # App-wide constants
├── data/              # Static/mock data
├── utils/             # Helper utilities
├── types/             # TypeScript types
└── css/               # Global and component styles
```

## Getting Started

### Prerequisites

- Node.js `^20.19.0` or `>=22.12.0`
- npm

### Installation

```bash
git clone https://github.com/dimitrizzz/mmmeals-card.git
cd mmmeals-card
npm install
```

### Run locally

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## Backend (optional, local dev)

A `docker-compose.yml` is included to spin up a Redis instance and a local backend API for development:

```bash
docker compose up
```

> ⚠️ Before deploying or making this repository public, move the secrets currently hardcoded in `docker-compose.yml` (e.g. `JWT_SECRET`) into an untracked `.env` file.

## Routes Overview

| Route                    | Description                          |
|---------------------------|---------------------------------------|
| `/`                        | Home / dashboard                      |
| `/profile`                 | Employer profile                      |
| `/beneficiaries`           | Beneficiaries overview                |
| `/beneficiaries/upload`    | Bulk-add beneficiaries                |
| `/beneficiaries/manage`    | View & manage beneficiaries           |
| `/beneficiaries/:id`       | Beneficiary details                   |
| `/cards`                   | Card management                       |
| `/cards/upload`            | Order a new card                      |
| `/cards/topups`            | Top-up history                        |
| `/cards/status`            | Card statuses                         |
| `/history`                 | Transaction history                   |
| `/history/topups`          | Top-up history                        |
| `/faq`                     | FAQ                                   |
| `/contact`                 | Contact                               |

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (disable Vetur).

## License

Private project — internal use.
