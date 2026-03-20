# Zoho CRM Integration Backend

This is the backend for the Zoho CRM Integrator project, built with Laravel 11. It provides a robust API for synchronizing data between your frontend and Zoho CRM (Accounts and Deals).

## 🚀 Features

- **DTO-based Validation**: Uses `spatie/laravel-data` for type-safe and validated data transfer.
- **Zoho API Client**: Custom service for handling OAuth2 token refresh and data synchronization.
- **Swagger Documentation**: Automated OpenAPI documentation for easy testing.
- **Docker-Ready**: Fully configured for containerized development.

## 📦 Setup & Installation

If using Docker (e.g., via Sail or custom compose):
```bash
docker compose up -d
docker compose exec laravel composer install
docker compose exec laravel php artisan key:generate
docker compose exec laravel php artisan migrate
```

## ⚙️ Configuration

Ensure your `.env` contains the following Zoho credentials:
- `ZOHO_CLIENT_ID`
- `ZOHO_CLIENT_SECRET`
- `ZOHO_REFRESH_TOKEN`
- `ZOHO_DATA_CENTER` (e.g., `eu`, `com`)

## 📖 API Documentation

Interactive documentation is available at `/api/documentation`.

## 🧪 Testing

```bash
docker compose exec laravel php artisan test
```
