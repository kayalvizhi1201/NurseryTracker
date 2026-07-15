# Nursery OS - Nursery Inventory & Growth Lifecycle Tracker

A premium, commercial-grade MERN nursery management platform. Nursery OS merges a beautiful, design-led public storefront with a high-performance admin SaaS workspace. Built using the Apple/Vercel styling philosophy, it features dynamic pricing engines, automated lifecycle tracking, supply chain metrics, and local data fallback mechanisms.

---

## 🏗 System Architecture & Tech Stack

```mermaid
graph TD
  A[Public Website Patrons] -->|Browse Catalog & Guides| B[React Frontend App]
  C[Nursery Administrators] -->|Login & Management| B
  B -->|JWT Auth Requests| D[Express Node API]
  D -->|Verification & Logging| E[JWT Middleware]
  E -->|Read / Write| F[(MongoDB Database)]
  D -->|Bypass / Offline Fallback| G[In-Memory Mock Store]
```

### Frontend Stack
* **Core**: React 19, Vite 8, React Router 7
* **Logic**: Axios (with custom JWT request interceptors), Context API state
* **Visuals & Charts**: Framer Motion (micro-animations), Recharts (data visualizations), React Icons (vibrant vectors)
* **Styling**: Vanilla CSS custom design system (HSL responsive configurations, support for `data-theme='dark'` mode)

### Backend Stack
* **Runtime**: Node.js & Express.js
* **Database**: MongoDB (via Mongoose schemas)
* **Authentication**: JSON Web Token (JWT) with Cryptographic Hash security (bcryptjs)
* **Development Utilities**: Nodemon, Dotenv, Cors

---

## 🌿 Core Features

### 1. Premium Public Storefront
* **Dynamic Sections**: Hero slider, About brief, Curated Perennials grid, FAQs accordion, Interactive Testimonials, Visual Grid Gallery, and Newsletter subscriptions.
* **E-Commerce Catalog**:
  * Real-time search and multi-criteria filters (sunlight needs, category pills, pet safety indicators, air purification tags).
  * **Plant Details Modal**: Glassmorphism overview of individual care metrics, moisture meters, benefits lists, and pricing checks.
* **Interactive Garden Guide**: Blueprints for **all 25 requested categories** (Balcony Garden, Terrace, Smart Irrigation, Rainwater Harvesting, Pest Control, Modern Landscape Design, etc.). Equipped with gauges for difficulty, estimated infrastructure cost, and maintenance levels.
* **Contact Support**: Validated form with custom success notification sheets.

### 2. Admin SaaS Management Panel
* **Dashboard Control Room**:
  * Visual metrics cards with status indicators (total plants count, low stock alarms, vendor counts).
  * Area & Bar Charts for revenue forecasts and weekly stock movements.
  * Staff routine tasks checklist and recent chronological audit log.
* **Plants Management Table**:
  * Thumbnail previews with hover-to-zoom.
  * Sorting across all data headers (Name, Batch, Price, Qty) and pagination.
  * Instant **CSV Download** and formatted **PDF Report printing**.
  * **Lifecycle Timeline Modal**: Interactive timelines where staff can inspect chronological events and append new growth logs.
* **Supplier & Vendor Network**:
  * Vetted supplier lists and clickable timeline drawers showing purchase orders, item costs, and dates.
* **Materials Inventory**:
  * Stocks charts and responsive capacity indicators colored dynamically by low stock thresholds.
  * Inline increment/decrement actions for rapid refilling.
* **Settings Configuration**: Theme selectors, notification check-logs, and one-click **JSON Database Backup Download**.

---

## 🛠 Setup & Launch Instructions

### Prerequisites
* **Node.js** (v18 or higher recommended)
* **MongoDB** (Local instance running at `mongodb://127.0.0.1:27017` or a remote Atlas connection string)

### 1. Backend Server Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file based on `.env.example`:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/nurseryTrackerDB
   JWT_SECRET=nurserysecretkey123
   ```
4. **Seed the database**:
   Run the seeding script to populate users, specimen plants, materials, and suppliers:
   ```bash
   node scripts/seed.js
   ```
5. Launch the development server:
   ```bash
   npm run dev
   ```

### 2. Frontend App Setup
1. Navigate to the frontend directory:
   ```bash
   cd ../frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite local server:
   ```bash
   npm run dev
   ```
4. Open the browser link shown (usually `http://localhost:5173`).

---

## 🛡 Authentication & Test Credentials

The application uses secure JWT validation headers. In case the local MongoDB instance is not connected, the app gracefully falls back to client-side in-memory mock authentication:

* **Administrator Email**: `admin@verdantliving.com`
* **Staff Email**: `staff@verdantliving.com`
* **Default Password**: `123456`

---

## 📊 Dynamic Pricing & Growth Multipliers

Nursery OS computes market retail pricing dynamically based on the plant's growth lifecycle. The current price is auto-calculated using the following rules:

1. **Base Price**: Initial sapling cost from the supplier.
2. **Semi-Mature Stage**: Multiplies the base price by **1.2x** (20% growth premium).
3. **Ready for Sale Stage**: Multiplies the base price by **1.5x** (50% value premium).
4. **Flowering Premium Toggle**: If the plant is currently in its flowering season, an additional **1.25x** multiplier is stacked onto the stage value.

---

## 📁 Backup & Recovery
* Go to the **Settings** page in the Admin Dashboard.
* Click **Trigger Database Export**.
* The server will bundle all active inventory states into a JSON payload and download it to your local files as `NurseryOS_Backup_[Date].json`.

---

## 🧪 Manual Verification Test Cases

| Test Case ID | Feature Area | Action | Expected Output | Status |
| :--- | :--- | :--- | :--- | :--- |
| **TC-001** | E-commerce Catalog | Toggle "Pet Friendly" filter | Display lists show only plants with `petFriendly: true` | Passed |
| **TC-002** | Garden Guide | Click Zen Garden card | Open side panel detail showing blueprints, ₹10k-28k cost metric, and master tip | Passed |
| **TC-003** | JWT Login | Enter `admin@verdantliving.com` / `123456` | Authorize token, save session in local storage, redirect to `/admin` dashboard | Passed |
| **TC-004** | Table Export | Click "Export CSV" on Plants page | Download CSV table representing current inventory filters | Passed |
| **TC-005** | Growth Timeline | Log "Semi-Mature" update in B-1003 timeline | Timeline displays new log entry; Plant stage updates to "Semi-Mature" | Passed |
| **TC-006** | Materials Stock | Click "Deduct (-10)" on low stock material | Available stock decreases; progress bar color turns Red indicating danger | Passed |
| **TC-007** | Theme Toggle | Click Sun/Moon icon in Navbar | Document switches to `data-theme='dark'`, background colors flip | Passed |

---

## 🚀 Production Deployment Guidelines

### 1. Database (MongoDB Atlas)
* Create a free cluster on MongoDB Atlas.
* Whitelist IP accesses.
* Copy the connection URI: `mongodb+srv://<username>:<password>@cluster0.mongodb.net/nurseryDB`.

### 2. Backend (Render / Heroku)
* Create a web service linked to your repository.
* Configure environment variables under Settings:
  * `MONGO_URI` = `mongodb+srv://...`
  * `JWT_SECRET` = `your_strong_production_secret`
  * `PORT` = `10000`
* Build command: `npm install`
* Start command: `node server.js`

### 3. Frontend (Vercel / Netlify)
* Connect your project repository.
* Set Framework Preset = `Vite`.
* Root directory = `frontend`.
* Build command: `npm run build`
* Output directory = `dist`
* Update `frontend/src/services/api.js` `baseURL` to point to your live backend endpoint.
