
# Logistics Backend – Node.js + MySQL (Sequelize)

## Stack
- Node.js
- Express.js
- MySQL
- Sequelize ORM

## Features
- Transaction-safe order creation
- Concurrency-safe stock handling
- Order cancellation with stock restoration
- Pagination & filtering

## Setup
1. Create MySQL DB `logistics_db`
2. Update `.env`
3. npm install
4. node src/app.js

## APIs
POST /orders
GET /orders
POST /orders/:id/cancel
