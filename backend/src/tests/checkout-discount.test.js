const request = require('supertest');
const { createApp } = require('../app');
const { resetStore, store } = require('../store/inMemoryStore');

describe('Checkout + Discount', () => {
  const app = createApp();

  beforeEach(() => {
    resetStore();
  });

  async function addCart(userId, price = 100, qty = 2) {
    await request(app).post('/api/cart/add').send({
      userId,
      item: { itemId: 'i1', name: 'Shoes', price, qty },
    });
  }

  test('checkout should fail if cart empty', async () => {
    const res = await request(app).post('/api/checkout').send({ userId: 'u1' });
    expect(res.statusCode).toBe(400);
    expect(res.body.error).toMatch(/Cart is empty/);
  });

  test('checkout should create order and clear cart', async () => {
    await addCart('u1');

    const res = await request(app).post('/api/checkout').send({ userId: 'u1' });
    expect(res.statusCode).toBe(201);
    expect(res.body.order.totalAmount).toBe(200);
    expect(res.body.order.finalAmount).toBe(200);

    const cartRes = await request(app).get('/api/cart/u1');
    expect(cartRes.body.cart).toHaveLength(0);
  });

  test('admin generate discount only eligible on nth order', async () => {
    // nthOrder default is 3
    await addCart('u1');
    await request(app).post('/api/checkout').send({ userId: 'u1' });

    let gen = await request(app).post('/api/admin/discount/generate');
    expect(gen.body.isGenerated).toBe(false);

    await addCart('u2');
    await request(app).post('/api/checkout').send({ userId: 'u2' });

    gen = await request(app).post('/api/admin/discount/generate');
    expect(gen.body.isGenerated).toBe(false);

    await addCart('u3');
    await request(app).post('/api/checkout').send({ userId: 'u3' });

    gen = await request(app).post('/api/admin/discount/generate');
    expect(gen.body.isGenerated).toBe(true);
    expect(gen.body.discountCode).toMatch(/^SAVE10-/);
    expect(store.discount.isActive).toBe(true);
  });

  test('valid discount code should apply 10% discount and be single use', async () => {
    // create 3 orders to become eligible
    for (const u of ['u1', 'u2', 'u3']) {
      await addCart(u);
      await request(app).post('/api/checkout').send({ userId: u });
    }

    const gen = await request(app).post('/api/admin/discount/generate');
    const code = gen.body.discountCode;

    await addCart('u4');
    const res = await request(app).post('/api/checkout').send({ userId: 'u4', discountCode: code });

    expect(res.statusCode).toBe(201);
    expect(res.body.order.totalAmount).toBe(200);
    expect(res.body.order.discountAmount).toBe(20);
    expect(res.body.order.finalAmount).toBe(180);

    // code should be inactive now
    expect(store.discount.isActive).toBe(false);

    await addCart('u5');
    const res2 = await request(app).post('/api/checkout').send({ userId: 'u5', discountCode: code });
    expect(res2.statusCode).toBe(400);
  });
});
