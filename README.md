# ✨ MAKE YOUR WISH — Celestial Sky Lanterns (New Year D2C Platform)

> **"One Night. A Thousand Dreams. Release Your Wish."**  
> An artisan, eco-certified direct-to-consumer (D2C) e-commerce platform engineered for New Year midnight sky lantern celebrations with live personalized wish inscriptions, full customer order tracking, and an administrative operations control room.

[![Next.js](https://img.shields.io/badge/Next.js-16.4.6-black?style=flat&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?style=flat&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.3-38bdf8?style=flat&logo=tailwind-css)](https://tailwindcss.com/)
[![MySQL](https://img.shields.io/badge/MySQL-8.0-orange?style=flat&logo=mysql)](https://www.mysql.com/)
[![License](https://img.shields.io/badge/License-Proprietary-gold?style=flat)]()

---

## 📖 1. Project Description

**MAKE YOUR WISH** is an artisan celebration brand providing certified, 100% biodegradable sky lanterns across India for New Year’s Eve (1st January). Unlike hazardous roadside lanterns that use dangerous metal wire and flammable tissue paper, this platform sells lanterns crafted from curved organic bamboo, DIN 4102-B1 flame-retardant rice paper, and clean non-drip organic beeswax fuel cells.

### Core Highlights
- **Personalized Golden Wish Inscriptions**: Customers write their own New Year resolutions, prayers, or dreams (up to 350 characters) with real-time golden calligraphy preview on an illuminated lantern canvas.
- **Three Authentic Product Editions**:
  - *Single Pack (Celestial Edition)* — ₹1,499
  - *Twin Star Duo (Couple & Partner Edition)* — ₹2,499
  - *Midnight Constellation (Grand Family Box of 5)* — ₹4,999
- **Trustworthy & Eye-Friendly Light Theme**: Designed with an alabaster-and-gold aesthetic utilizing **Plus Jakarta Sans** and **Inter** typography, engineered specifically to eliminate glare and eye strain.
- **Cinematic 4K Festival Video**: Embedded high-definition footage showing hundreds of glowing lanterns rising in unison with custom playback and audio controls.
- **Master Admin Operations Center**: Complete administrative control over revenue analytics, customer order fulfillment states, the **Wish Wall & Inscription Desk**, inventory pricing/stock, and site-wide announcement banners.
- **Comprehensive E-Commerce Infrastructure**: Customer authentication (JWT + secure cookies), address validation, coupon system (`NEWYEAR` for 10% off), multiple payment gateways (UPI, Cards, COD, NetBanking), and order slips.

---

## 🛠️ 2. Tech Stack

### Frontend Layer
- **Framework**: [Next.js 16](https://nextjs.org/) (App Router architecture with Turbopack)
- **Library**: [React 19](https://react.dev/) (Hooks, Context API, dynamic state management)
- **Language**: [TypeScript 5.7](https://www.typescriptlang.org/) (Strict type safety)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) with `@theme inline` variables
- **Typography**: [Google Fonts](https://fonts.google.com/) via `next/font/google`:
  - `Plus Jakarta Sans`: Modern, rounded geometric sans-serif (stress-free readability)
  - `Inter`: Clean secondary system font
- **Motion & Visuals**:
  - [Framer Motion](https://www.framer-motion.com/) & [Tailwind Animate](https://github.com/jamiebuilds/tailwindcss-animate): Gentle floating lantern animations, scroll reveals, and micro-interactions
  - [Lucide React](https://lucide.dev/): Crisp SVG icon library
- **Media Engine**: Native HTML5 Video Player (`/videos/sky-lanterns.webm` & `/videos/sky-lanterns.mp4`) with custom play/pause and mute controls

### Backend & API Layer
- **Server Architecture**: Next.js Serverless Route Handlers (`app/api/*`)
- **Authentication**: Custom JWT authentication (`jsonwebtoken`) with 30-day token expiration
- **Security & Password Hashing**: [bcryptjs](https://www.npmjs.com/package/bcryptjs) (10 salt rounds)
- **Session Transport**: Secure `httpOnly`, `sameSite: 'lax'`, path-restricted cookies (`myw_auth_token`) protecting against XSS attacks
- **Input Validation**: Sanitized and parameterized SQL statements preventing SQL injection

### Database & Storage
- **Database Engine**: [MySQL 8.0](https://www.mysql.com/) (`make_your_wish_db`)
- **Driver**: [`mysql2/promise`](https://www.npmjs.com/package/mysql2) with **Connection Pooling**:
  - Connection limit: 10 reusable connections
  - `enableKeepAlive: true` with 10s idle delay to prevent socket timeouts
  - Global connection caching in development mode
- **Client Persistence**: `localStorage` syncing for celebration bag items and custom wish drafts

### Tooling & Package Management
- **Package Manager**: [pnpm v12](https://pnpm.io/)
- **Bundler**: Turbopack

---

## 🏗️ 3. Current System Architecture

```mermaid
flowchart TD
    subgraph ClientLayer["Frontend Client (Browser)"]
        UI["React 19 / Next.js Pages"]
        CartCtx["CartProvider (localStorage)"]
        AuthCtx["AuthProvider (JWT Session)"]
        Video["Cinematic Festival Video"]
    end

    subgraph ServerLayer["Next.js App Router (Backend)"]
        Router["Next.js Route Handlers"]
        RateLimiter["Sliding-Window Rate Limiter (lib/rate-limit.ts)"]
        AuthMiddleware["JWT Verification & Role Guard"]
        CacheLayer["Multi-Tier Cache Layer (lib/cache.ts)"]
    end

    subgraph CachingLayer["High-Performance Cache (Tier 1 & Tier 2)"]
        RedisCluster["Tier 1: Redis / Upstash Cluster (ioredis)"]
        MemoryStore["Tier 2: In-Memory TTL Eviction Map"]
    end

    subgraph DatabaseLayer["Data & Persistence"]
        Pool["mysql2 Connection Pool (Max: 10, KeepAlive)"]
        MySQL[(MySQL 8.0: make_your_wish_db)]
    end

    UI --> Router
    CartCtx --> Router
    AuthCtx --> Router
    Router --> RateLimiter
    RateLimiter --> AuthMiddleware
    AuthMiddleware --> CacheLayer
    CacheLayer -->|Redis Hit| RedisCluster
    CacheLayer -->|Memory Hit| MemoryStore
    CacheLayer -->|Cache Miss| Pool
    Pool --> MySQL
```

### Database Schema Overview

```mermaid
erDiagram
    users ||--o{ orders : places
    orders ||--|{ order_items : contains
    products ||--o{ order_items : references

    users {
        int id PK
        string name
        string email UK
        string password_hash
        string phone
        enum role "user | admin"
        timestamp created_at
    }

    products {
        string id PK
        string name
        int price
        int original_price
        int stock_units
        string badge
        text description
        json details_json
        json images_json
    }

    orders {
        int id PK
        string order_number UK
        int user_id FK
        string customer_name
        string customer_email
        string customer_phone
        text shipping_address
        string city
        string state
        string postal_code
        int total_amount
        string payment_method
        enum payment_status "pending | paid | failed"
        enum order_status "confirmed | inscribing_wish | shipped | delivered"
        text custom_wish
        string wish_tag
        string tracking_number
        timestamp created_at
    }

    order_items {
        int id PK
        int order_id FK
        string product_id
        string product_name
        int price
        int quantity
    }

    reviews {
        int id PK
        string product_id
        string author_name
        string city
        int rating
        string title
        text comment
        string wish_highlight
        boolean verified_purchase
    }

    site_settings {
        string setting_key PK
        text setting_value
    }
```

---

## 📁 4. Project Directory Structure

```
E:\New Year/
├── app/
│   ├── api/
│   │   ├── admin/
│   │   │   ├── settings/route.ts      # Store settings & announcements API
│   │   │   ├── stats/route.ts         # KPI metrics & sales stats API
│   │   │   └── wishes/route.ts        # Customer wishes management API
│   │   ├── auth/
│   │   │   ├── login/route.ts         # User & Admin login API
│   │   │   ├── logout/route.ts        # Cookie removal API
│   │   │   ├── me/route.ts            # Current session validation API
│   │   │   └── register/route.ts      # Account creation API
│   │   ├── orders/
│   │   │   ├── [id]/route.ts          # Order details & status update API
│   │   │   └── route.ts               # Order creation & list API
│   │   ├── products/
│   │   │   ├── [id]/route.ts          # Product update & delete API
│   │   │   └── route.ts               # Product catalog API
│   │   └── reviews/
│   │       └── route.ts               # Customer testimonials & submission API
│   ├── about/page.tsx                 # About Us & Craftsmanship Page
│   ├── admin/page.tsx                 # Admin Operations Dashboard Page
│   ├── checkout/page.tsx              # Secure Checkout & Inscription Page
│   ├── login/page.tsx                 # Customer & Admin Login Page
│   ├── order-success/[id]/page.tsx    # Order Confirmation & Wish Card Slip
│   ├── orders/page.tsx                # Customer Orders & Wish Tracking Page
│   ├── privacy/page.tsx               # Privacy Policy & Wish Confidentiality
│   ├── register/page.tsx              # Account Registration Page
│   ├── terms/page.tsx                 # Terms & Conditions & Safety Rules
│   ├── globals.css                    # Tailwind v4 setup & theme variables
│   ├── layout.tsx                     # Root Layout with Plus Jakarta Sans & Inter
│   └── page.tsx                       # Main Landing Page
├── components/
│   ├── auth/
│   │   └── auth-provider.tsx          # Authentication context & session hook
│   ├── cart/
│   │   ├── cart-drawer.tsx            # Slide-out bag drawer with wish editor
│   │   └── cart-provider.tsx          # Multi-item cart context & localStorage sync
│   ├── home/
│   │   ├── brand-story.tsx            # Brand mission & purpose component
│   │   ├── customer-reviews.tsx       # Verified buyer reviews & submission modal
│   │   ├── experience.tsx             # 3-Step celebration ritual component
│   │   ├── faq-section.tsx            # FAQ Accordion component
│   │   ├── hero.tsx                   # Hero section with floating lanterns
│   │   ├── lantern-video-showcase.tsx # 4K mass sky lantern festival video player
│   │   ├── new-year-campaign.tsx      # Countdown timer & festive CTA section
│   │   ├── new-year-countdown.tsx     # Live countdown counter component
│   │   ├── product-catalog.tsx        # 3 Editions catalog with 1-click buy buttons
│   │   ├── sticky-buy-bar.tsx         # Floating bottom buy bar with social proof
│   │   └── trust-badges.tsx           # Safety certifications & comparison table
│   └── site/
│       ├── logo.tsx                   # Brand logo component
│       ├── site-footer.tsx            # Clean light-theme footer
│       └── site-header.tsx            # Navigation header with direct Buy button
├── lib/
│   ├── auth.ts                        # JWT and bcrypt utilities
│   ├── countdown.ts                   # Date math for New Year countdown
│   ├── db.ts                          # MySQL pool connection singleton
│   ├── product.ts                     # Currency & price formatters
│   └── utils.ts                       # ClassName merging utilities
├── public/
│   ├── images/                        # Product, story, and banner imagery
│   └── videos/
│       ├── sky-lanterns.webm          # High-efficiency 4K festival video (3.3MB)
│       └── sky-lanterns.mp4           # Universal fallback video (2.0MB)
├── scripts/
│   └── init-db.mjs                    # Database creation & initial seeding script
├── .env.local                         # Environment variables (Credentials)
├── package.json                       # Project dependencies & scripts
└── tsconfig.json                      # TypeScript configuration
```

---

## 🚀 5. Getting Started & Setup

### Prerequisites
- **Node.js**: v18.0.0 or higher (v22+ recommended)
- **MySQL Server**: 8.0 or MariaDB listening on port `3306`
- **pnpm**: `npm install -g pnpm`

### Environment Configuration
Create or verify `.env.local` in the project root:

```env
MYSQL_HOST=localhost
MYSQL_PORT=3306
MYSQL_USER=root
MYSQL_PASSWORD=root
MYSQL_DATABASE=make_your_wish_db
JWT_SECRET=super_secret_make_your_wish_key_2027
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### 1. Install Dependencies
```bash
pnpm install
```

### 2. Initialize and Seed MySQL Database
Run the automated schema and seeding script:
```bash
node scripts/init-db.mjs
```
*This automatically creates the database `make_your_wish_db`, tables, default admin account, products, and verified reviews.*

### 3. Run the Development Server
```bash
pnpm dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔑 6. Default Credentials

| Role | Email | Password | Access Level |
| :--- | :--- | :--- | :--- |
| **Master Administrator** | `admin@makeyourwish.com` | `admin123` | Full control over `/admin`, orders, inventory, wish wall, and settings. |
| **Demo Customer** | `user@example.com` | `user123` | Customer dashboard `/orders`, wish tracking, and checkout. |

---

## 🛡️ 7. Crash-Prevention & Reliability Measures Implemented

1. **MySQL Connection Pooling (`lib/db.ts`)**: Reuses 10 persistent connections with 10s keepAlive to eliminate connection drops and port exhaustion crashes.
2. **Defensive Error Boundaries**: Every API endpoint uses `try...catch` handlers returning structured JSON error codes instead of unhandled crashes.
3. **Graceful Fallbacks**: If MySQL experiences latency, client components seamlessly fall back to built-in product and review datasets without blank screen crashes.
4. **Injection Protection**: 100% parameterized SQL prepared statements preventing malicious payload corruption.
5. **Route Isolation**: Next.js App Router isolates pages so an edge error in one route cannot bring down the entire website.

---

## 📈 8. High-Traffic Scale Strategy (Roadmap)

To handle viral festival traffic (10,000+ concurrent visitors during late December), the following roadmap is architected:

1. **Cloudflare CDN & Edge WAF**:
   - Cache static assets (`.js`, `.css`, fonts, videos) and edge-cache the homepage `/` for 60–180 seconds.
   - WAF rate-limiting on `/api/orders` to stop automated bots and scalpers.
2. **Cloudinary Media Streaming**:
   - Offload the 3.3MB festival video and product PNGs to Cloudinary for adaptive bitrate streaming (`f_auto,q_auto`), reducing server bandwidth to near zero.
3. **Redis Caching & Queue (Upstash / BullMQ)**:
   - In-memory 2ms caching for product catalog (`products:all`) and site announcements.
   - Decoupled asynchronous BullMQ order processing queue to handle flash-sale bursts without database row locks.
4. **Database Scaling**:
   - Connection pooler (AWS RDS Proxy / ProxySQL) and read/write splitting with replicas.
   - Atomic conditional stock deduction (`WHERE id = ? AND stock_units >= ?`) to guarantee zero overselling.
