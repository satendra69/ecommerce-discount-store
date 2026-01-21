# Ecommerce Discount API (In-Memory)

This project implements an ecommerce store backend with:
- Cart APIs (add/view)
- Checkout API
- Nth-order discount code (10% off) logic
- Admin APIs: generate discount code + sales report

 Storage is in-memory only (as per assignment).

---

## Features

### Customer APIs
- Add item to cart
- View cart
- Checkout (optionally apply discount code)

### Discount Rule
- Every **Nth order** unlocks a **single-use** discount code
- Discount: **10% off** the entire order
- Discount code can be used **only once**
- Next discount code becomes available only on next Nth order

### Admin APIs
- Generate discount code (only when Nth order condition met)
- Report total sales and discount analytics

---

## Setup

```bash
npm install
npm run dev
```

Server runs on: `http://localhost:3000`

### Config
You can configure via env variables:

```bash
PORT=3000
NTH_ORDER=3
DISCOUNT_PERCENT=10
```

---

## API Endpoints

### Health
- `GET /health`

### Cart
- `POST /api/cart/add`
- `GET /api/cart/:userId`

### Checkout
- `POST /api/checkout`

### Admin
- `POST /api/admin/discount/generate`
- `GET /api/admin/report`

---

## Example Flow (Discount)
1. Customers place orders (checkout).
2. On every Nth order, admin can generate a discount code.
3. Customer applies discount code during checkout.
4. Code is then invalidated (single use).

---

## Run Tests
```bash
npm test
```

Coverage output is generated in `coverage/`.

---

## Notes / Assumptions
- Prices are provided by client in request body (since this is a simplified assignment).
- Cart is per `userId`.
- Discount applies to entire order total.
- In-memory store resets when server restarts.
