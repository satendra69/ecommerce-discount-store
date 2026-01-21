const request = require('supertest');
const { createApp } = require('../app');
const { resetStore } = require('../store/inMemoryStore');

describe('Cart APIs', () => {
  const app = createApp();

  beforeEach(() => {
    resetStore();
  });

  test('POST /api/cart/add should add item to cart', async () => {
    const res = await request(app).post('/api/cart/add').send({
      userId: 'u1',
      item: { itemId: 'i1', name: 'Shoes', price: 100, qty: 2 },
    });

    expect(res.statusCode).toBe(200);
    expect(res.body.cart).toHaveLength(1);
    expect(res.body.cart[0].qty).toBe(2);
  });

  test('adding same item should increase qty', async () => {
    await request(app).post('/api/cart/add').send({
      userId: 'u1',
      item: { itemId: 'i1', name: 'Shoes', price: 100, qty: 2 },
    });

    const res2 = await request(app).post('/api/cart/add').send({
      userId: 'u1',
      item: { itemId: 'i1', name: 'Shoes', price: 100, qty: 1 },
    });

    expect(res2.statusCode).toBe(200);
    expect(res2.body.cart).toHaveLength(1);
    expect(res2.body.cart[0].qty).toBe(3);
  });

  test('GET /api/cart/:userId returns cart totals', async () => {
    await request(app).post('/api/cart/add').send({
      userId: 'u1',
      item: { itemId: 'i1', name: 'Shoes', price: 100, qty: 2 },
    });

    const res = await request(app).get('/api/cart/u1');
    expect(res.statusCode).toBe(200);
    expect(res.body.totals.totalAmount).toBe(200);
    expect(res.body.totals.totalItems).toBe(2);
  });
});
