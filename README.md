# Zoho CRM Integrator

A modern full-stack application that synchronizes business data with Zoho CRM. This project features a polished Vue 3 frontend and a robust Laravel 11 backend.

## 🚀 Features

- **Real-time Integration**: Automatically creates or updates Accounts and creates Deals in Zoho CRM.
- **Smart Validation**: Consistent validation across frontend (Zod) and backend (Spatie Laravel Data DTOs).
- **Modern UI**: Premium design with glassmorphism, smooth animations, and responsive layout.
- **Interactive Documentation**: Full API documentation powered by Swagger/OpenAPI.
- **Token Management**: Automatic OAuth2 token refreshing with Redis caching for performance.

## 🛠 Tech Stack

### Frontend
- **Framework**: Vue 3 (Composition API)
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **State Management**: Pinia
- **Icons**: Lucide Vue Next
- **Validation**: Zod

### Backend
- **Framework**: Laravel 11
- **Data Handling**: Spatie Laravel Data (DTOs with automatic validation)
- **API Docs**: L5 Swagger (OpenAPI 3.0)
- **Cache**: Redis
- **Containerization**: Docker Compose

---

## 📦 Installation & Setup

### Prerequisites
- Docker & Docker Compose
- PHP 8.2+ (for local development)
- Node.js 20+

### 1. Clone and Initialize
```bash
git clone <repository-url>
cd CRMOZ-test-task
```

### 2. Backend Setup
```bash
cd backend
cp .env.example .env
# Fill in your ZOHO_CLIENT_ID, ZOHO_CLIENT_SECRET, and ZOHO_REFRESH_TOKEN in .env
```

**Using Docker (Recommended):**
```bash
docker compose up -d
docker compose exec laravel composer install
docker compose exec laravel php artisan key:generate
docker compose exec laravel php artisan migrate
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
npm run dev
```

---

## 📖 API Documentation

The API is fully documented using Swagger. Once the backend is running, you can access the interactive documentation at:

**URL**: `http://localhost:8000/api/documentation`

---
