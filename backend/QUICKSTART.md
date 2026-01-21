## Quickstart

```bash
npm install
npm run dev
```

### Try flow:
1) Add items:
POST http://localhost:3000/api/cart/add
2) Checkout:
POST http://localhost:3000/api/checkout
3) On every 3rd checkout, generate discount:
POST http://localhost:3000/api/admin/discount/generate
4) Use discount code on next checkout by passing discountCode.
