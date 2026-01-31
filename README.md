# 🤝 NGO Connect: Community & Fundraising Platform

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Status](https://img.shields.io/badge/status-In%20Development-orange)
![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)

> **Bridging the gap between NGOs, Donors, and Volunteers through transparency and community.**

---

## 📖 Table of Contents
- [The Problem](#-the-problem)
- [Our Solution](#-our-solution)
- [Tech Stack](#-tech-stack)
- [System Architecture](#-system-architecture)
- [Key Features](#-key-features)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Installation](#-installation)
- [Contributing](#-contributing)

---

## 🚨 The Problem
NGOs struggle to build lasting relationships with donors because traditional platforms are transactional. Donors lack visibility into impact, and smaller organizations face technical barriers with payment processing and user management.

## 💡 Our Solution
**NGO Connect** is a dual-purpose platform that combines **fundraising** with **community engagement**.
* **For Donors:** Transparent impact tracking and social interaction.
* **For NGOs:** Tools to showcase stories, manage volunteers, and receive global payments securely.
* **For Volunteers:** A dedicated space to find events and connect with causes.

---

## 🛠 Tech Stack

| Category | Technology | Usage |
| :--- | :--- | :--- |
| **Frontend** | ![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat&logo=next.js&logoColor=white) ![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB) | SSR, UI/UX, SEO Optimization |
| **Backend** | ![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white) ![Express](https://img.shields.io/badge/Express.js-000000?style=flat&logo=express&logoColor=white) | REST API, Business Logic |
| **Database** | ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=flat&logo=postgresql&logoColor=white) ![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=flat&logo=mongodb&logoColor=white) | **Postgres**: Financial Data / **Mongo**: Community Content |
| **Auth** | ![Auth0](https://img.shields.io/badge/Auth0-EB5424?style=flat&logo=auth0&logoColor=white) | Secure Authentication & RBAC |
| **Payments** | ![Stripe](https://img.shields.io/badge/Stripe-008CDD?style=flat&logo=stripe&logoColor=white) | Donation Processing & Payouts |

---

## 🏗 System Architecture

The application follows a **Microservices-inspired Monolith** pattern.
1.  **Client:** Next.js application handles user interaction.
2.  **API Gateway:** Express.js server routes requests.
3.  **Services:**
    * **Auth Service:** Handled via Auth0 (Tokens).
    * **Payment Service:** Stripe Webhooks.
    * **Data Service:** Splits writes between SQL (Transfers) and NoSQL (Posts).

*(Place your horizontal flowchart image here)*
![Architecture Diagram](./assets/architecture-flow.png)

---

## ✨ Key Features
* **Hybrid Dashboard:** Separate views for Donors, NGOs, and Volunteers.
* **Impact Feed:** Instagram-style feed for NGOs to post updates (images/videos) of their work.
* **One-Click Donate:** Seamless checkout powered by Stripe.
* **Volunteer Matching:** Location-based filtering for volunteer events.

---

## 🚀 Getting Started

### Prerequisites
Ensure you have the following installed on your local machine:
* **Node.js** (v16.x or higher)
* **npm** or **yarn**
* **MongoDB** (Local or Atlas URI)
* **PostgreSQL** (Local or Cloud URI)

### 🔑 Environment Variables
You need to set up `.env` files in both `server/` and `client/` directories.

**Server (`/server/.env`):**
```bash
PORT=5000
# Database
MONGO_URI=mongodb://localhost:27017/ngoconnect
POSTGRES_URI=postgresql://user:password@localhost:5432/ngoconnect
# Auth0
AUTH0_DOMAIN=your-domain.auth0.com
AUTH0_AUDIENCE=[https://api.ngoconnect.com](https://api.ngoconnect.com)
# Stripe
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...