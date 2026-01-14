<p align="center">
  <a href="https://github.com/mercurjs/mercur">
    <img alt="Clickfynd Logo" src="https://cdn.prod.website-files.com/6790aeffc4b432ccaf1b56e5/67a1020f202572832c954ead_6b96703adfe74613f85133f83a19b1f0_Fleek%20Tilt%20-%20Readme.png" width="600">
  </a>
</p>

<h1 align="center">Clickfynd</h1>

<p align="center">
  <strong>A Modern Marketplace Platform built on MedusaJS</strong>
</p>

---

## 🚀 Overview

Clickfynd is a comprehensive marketplace ecosystem designed for high-performance commerce. It leverages **MedusaJS** as its core commerce engine and provides a full suite of tools for administrators, vendors, and customers.

This repository is a monorepo containing all the necessary components to run the Clickfynd platform:

-   **[Backend](./backend)**: The MedusaJS-powered commerce engine.
-   **[Admin Panel](./admin-panel)**: Management interface for marketplace operators.
-   **[Storefront](./storefront)**: The customer-facing B2C marketplace experience.
-   **[Vendor Panel](./vendor-panel)**: Dedicated dashboard for marketplace sellers.

---

## 🏗️ Architecture & Project Structure

The project is organized into four main modules:

| Core Module | Technology | Description |
| :--- | :--- | :--- |
| **[Backend](./backend)** | MedusaJS / Node.js | Core API, database management, and commerce logic. |
| **[Admin Panel](./admin-panel)** | Vite / React | Global marketplace orchestration and operator tools. |
| **[Storefront](./storefront)** | Next.js / TypeScript | High-performance customer shopping experience. |
| **[Vendor Panel](./vendor-panel)** | Vite / React | Merchant-specific product and order management. |

---

## 🛠️ Quickstart

To get the entire stack up and running locally, follow these general steps. Each module has its own detailed `README.md` with specific environment variable requirements.

### 1. Prerequisites

-   **Node.js** (v20+ recommended)
-   **PostgreSQL** (for Medusa)
-   **Redis** (for Medusa events/caching)

### 2. Setup

```bash
cd backend
npm install
cp .env.template .env
# Configure your DB and Redis in .env
npx medusa migrations run
npm run dev
```

### 3. Setup Frontend Modules

For **Admin Panel**, **Storefront**, and **Vendor Panel**, the process is similar:

```bash
# Example for Storefront
cd storefront
npm install
cp .env.template .env.local
# Set MEDUSA_BACKEND_URL to http://localhost:9000
npm run dev
```

---

## 📦 Module Deep Dive

### [Backend](./backend)
The heart of Clickfynd, powered by MedusaJS. It handles product data, order processing, user authentication, and multi-vendor logic.

### [Admin Panel](./admin-panel)
A centralized dashboard for platform owners to manage sellers, approve product requests, monitor global sales, and configure system settings.

### [Storefront](./storefront)
A cutting-edge B2C storefront built with Next.js, optimized for SEO and conversion. Features include multi-vendor cart support, global search via Algolia, and real-time chat via TalkJS.

### [Vendor Panel](./vendor-panel)
Empowers individual sellers to manage their own products, track their specific orders, view analytics, and interact with customers.

---

## 🌐 Community & Documentation

Clickfynd is based on the [Mercur](https://github.com/mercurjs/mercur) marketplace platform.

-   **Website**: [mercurjs.com](https://mercurjs.com/)
-   **Docs**: [docs.mercurjs.com](https://docs.mercurjs.com/)

---

<p align="center">
  Built with ❤️ by Effektiv Media
</p>
