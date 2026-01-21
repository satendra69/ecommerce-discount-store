# Ecommerce Discount UI (React + MUI)

A simple React UI to showcase the ecommerce assignment functionality.

 Built using:
- Vite + React
- Material UI
- Axios

It connects to the Node.js backend:
- Cart add/view
- Checkout with optional discount code
- Admin: generate discount + report

---

## Setup

```bash
npm install
npm run dev
```

Runs on: http://localhost:5173

---

## Configure Backend URL

Create a `.env` file based on `.env.example`:

```bash
VITE_API_BASE=http://localhost:3000
```

---

## Usage Flow

1. Add products to cart
2. Checkout (creates order)
3. After every Nth order (default 3), go to Admin panel:
   - Click **Generate Discount Code**
4. Apply that discount code during checkout (single use)

---

## Notes

Backend is in-memory. If you restart backend, data resets.
