import React, { useEffect, useMemo, useState } from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  Paper,
  TextField,
  Button,
  Divider,
} from '@mui/material';

import TopBar from './components/TopBar.jsx';
import Toast from './components/Toast.jsx';
import Catalog from './components/Catalog.jsx';
import CartPanel from './components/CartPanel.jsx';
import AdminPanel from './components/AdminPanel.jsx';

import { api, healthCheck } from './api/client.js';
import { catalog } from './data/catalog.js';

export default function App() {
  const [userId, setUserId] = useState('u1');
  const [apiStatus, setApiStatus] = useState('offline');

  const [qtyMap, setQtyMap] = useState({});
  const [cart, setCart] = useState([]);
  const [totals, setTotals] = useState({ totalAmount: 0, totalItems: 0 });

  const [discountCode, setDiscountCode] = useState('');
  const [isCheckoutLoading, setIsCheckoutLoading] = useState(false);
  const [lastOrder, setLastOrder] = useState(null);

  const [adminReport, setAdminReport] = useState(null);
  const [lastGenerated, setLastGenerated] = useState(null);

  const [toast, setToast] = useState({ open: false, severity: 'info', message: '' });

  const showToast = (severity, message) => setToast({ open: true, severity, message });

  async function loadCart() {
    try {
      const res = await api.get(`/api/cart/${userId}`);
      setCart(res.data.cart || []);
      setTotals(res.data.totals || { totalAmount: 0, totalItems: 0 });
    } catch (err) {
      showToast('error', err?.response?.data?.error || 'Failed to load cart');
    }
  }

  async function loadReport() {
    try {
      const res = await api.get('/api/admin/report');
      setAdminReport(res.data);
    } catch (err) {
      showToast('error', err?.response?.data?.error || 'Failed to load admin report');
    }
  }

  useEffect(() => {
    (async () => {
      try {
        const h = await healthCheck();
        setApiStatus(h.status);
      } catch {
        setApiStatus('offline');
      }
    })();
  }, []);

  useEffect(() => {
    // load cart and report whenever user changes (cart is per user)
    loadCart();
    // report is global
    loadReport();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  const safeUserId = useMemo(() => userId.trim() || 'u1', [userId]);

  function onQtyChange(itemId, value) {
    const qty = Math.max(1, parseInt(value || '1', 10));
    setQtyMap((prev) => ({ ...prev, [itemId]: qty }));
  }

  async function onAddToCart(product) {
    try {
      const qty = qtyMap[product.itemId] ?? 1;
      const res = await api.post('/api/cart/add', {
        userId: safeUserId,
        item: {
          itemId: product.itemId,
          name: product.name,
          price: product.price,
          qty,
        },
      });
      setCart(res.data.cart || []);
      const totalAmount = (res.data.cart || []).reduce((s, it) => s + it.price * it.qty, 0);
      const totalItems = (res.data.cart || []).reduce((s, it) => s + it.qty, 0);
      setTotals({ totalAmount, totalItems });
      showToast('success', `Added ${product.name} x${qty}`);
    } catch (err) {
      showToast('error', err?.response?.data?.error || 'Failed to add to cart');
    }
  }

  async function onCheckout() {
    setIsCheckoutLoading(true);
    try {
      const payload = { userId: safeUserId };
      if (discountCode.trim()) payload.discountCode = discountCode.trim();

      const res = await api.post('/api/checkout', payload);
      setLastOrder(res.data.order);
      setDiscountCode('');
      showToast('success', `Order placed: ${res.data.order.orderId}`);
      await loadCart();
      await loadReport();
    } catch (err) {
      showToast('error', err?.response?.data?.error || 'Checkout failed');
    } finally {
      setIsCheckoutLoading(false);
    }
  }

  async function onGenerateDiscount() {
    try {
      const res = await api.post('/api/admin/discount/generate');
      setLastGenerated(res.data);
      if (res.data.isGenerated) {
        showToast('success', `Discount generated: ${res.data.discountCode}`);
      } else {
        showToast('info', res.data.reason || 'Not eligible');
      }
      await loadReport();
    } catch (err) {
      showToast('error', err?.response?.data?.error || 'Failed to generate discount');
    }
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f6f7fb' }}>
      <TopBar userId={safeUserId} apiStatus={apiStatus} />

      <Container sx={{ py: 3 }} maxWidth="xl">
        <Paper variant="outlined" sx={{ p: 2, mb: 2 }}>
          <Typography variant="h6">Demo Controls</Typography>
          <Typography variant="body2" sx={{ opacity: 0.8, mb: 1 }}>
            This UI talks directly to the Node.js API (in-memory store). Change User ID to simulate different
            customers.
          </Typography>

          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={4}>
              <TextField
                label="User ID"
                fullWidth
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                helperText="Cart is stored per userId"
              />
            </Grid>
            <Grid item xs={12} md={8}>
              <Button variant="outlined" onClick={() => { loadCart(); loadReport(); }}>
                Refresh Cart + Report
              </Button>
            </Grid>
          </Grid>

          <Divider sx={{ mt: 2 }} />
        </Paper>

        <Grid container spacing={2}>
          <Grid item xs={12} lg={8}>
            <Catalog
              catalog={catalog}
              qtyMap={qtyMap}
              onQtyChange={onQtyChange}
              onAdd={onAddToCart}
            />
          </Grid>

          <Grid item xs={12} lg={4}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <CartPanel
                  cart={cart}
                  totals={totals}
                  discountCode={discountCode}
                  onDiscountCodeChange={setDiscountCode}
                  onCheckout={onCheckout}
                  onRefresh={loadCart}
                  isCheckoutLoading={isCheckoutLoading}
                  lastOrder={lastOrder}
                />
              </Grid>
              <Grid item xs={12}>
                <AdminPanel
                  report={adminReport}
                  onGenerate={onGenerateDiscount}
                  onRefreshReport={loadReport}
                  lastGenerated={lastGenerated}
                />
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Container>

      <Toast
        open={toast.open}
        severity={toast.severity}
        message={toast.message}
        onClose={() => setToast((t) => ({ ...t, open: false }))}
      />
    </Box>
  );
}
