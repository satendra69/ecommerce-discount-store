const request = require('supertest');
const { createApp } = require('../app');
const { resetStore } = require('../store/inMemoryStore');

describe('Admin report', () => {
  const app = createApp();

  beforeEach(() => {
    resetStore();
  });

  test('GET /api/admin/report returns correct totals', async () => {
    // order 1
    await request(app).post('/api/cart/add').send({
      userId: 'u1',
      item: { itemId: 'i1', name: 'Shoes', price: 100, qty: 2 },
    });
    await request(app).post('/api/checkout').send({ userId: 'u1' });

    // order 2
    await request(app).post('/api/cart/add').send({
      userId: 'u2',
      item: { itemId: 'i2', name: 'Bag', price: 50, qty: 1 },
    });
    await request(app).post('/api/checkout').send({ userId: 'u2' });

    const report = await request(app).get('/api/admin/report');
    expect(report.statusCode).toBe(200);
    expect(report.body.totalOrders).toBe(2);
    expect(report.body.totalItemsPurchased).toBe(3);
    expect(report.body.totalPurchaseAmount).toBe(250);
  });
});
