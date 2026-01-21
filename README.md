# Ecommerce Discount Store (Monorepo)

This repo contains:

- `backend/` - Node.js + Express in-memory ecommerce API
- `frontend/` - React + Vite + Material UI demo UI

## Run Backend
```bash
cd backend
npm install
npm run dev
```

Backend: http://localhost:3000

## Run Frontend
```bash
cd frontend
npm install
npm run dev
```

Frontend: http://localhost:5173

## Configure Frontend API Base
Create `frontend/.env`:

```env
VITE_API_BASE=http://localhost:3000
```

## Run Tests (Backend)
```bash
cd backend
npm test
```

---

### Assignment mapping
- Add to cart: `POST /api/cart/add`
- Checkout: `POST /api/checkout`
- Admin generate discount: `POST /api/admin/discount/generate`
- Admin report: `GET /api/admin/report`
