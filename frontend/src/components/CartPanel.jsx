import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Divider,
  Box,
  Button,
  TextField,
  List,
  ListItem,
  ListItemText,
  Chip,
} from '@mui/material';

export default function CartPanel({
  cart,
  totals,
  discountCode,
  onDiscountCodeChange,
  onCheckout,
  onRefresh,
  isCheckoutLoading,
  lastOrder,
}) {
  return (
    <Card variant="outlined">
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 1 }}>
          <Typography variant="h6">Cart</Typography>
          <Button size="small" onClick={onRefresh}>
            Refresh
          </Button>
        </Box>

        <Divider sx={{ my: 1 }} />

        {cart.length === 0 ? (
          <Typography variant="body2" sx={{ opacity: 0.8 }}>
            Your cart is empty.
          </Typography>
        ) : (
          <List dense>
            {cart.map((it) => (
              <ListItem key={it.itemId} disableGutters>
                <ListItemText
                  primary={`${it.name} (x${it.qty})`}
                  secondary={`$${it.price} each | itemId: ${it.itemId}`}
                />
                <Chip label={`$${it.price * it.qty}`} />
              </ListItem>
            ))}
          </List>
        )}

        <Divider sx={{ my: 1 }} />

        <Typography variant="body2">
          Total Items: <b>{totals?.totalItems ?? 0}</b>
        </Typography>
        <Typography variant="body2" sx={{ mb: 2 }}>
          Total Amount: <b>${totals?.totalAmount ?? 0}</b>
        </Typography>

        <TextField
          label="Discount Code (optional)"
          size="small"
          fullWidth
          value={discountCode}
          onChange={(e) => onDiscountCodeChange(e.target.value)}
          placeholder="SAVE10-XXXXXX"
        />

        <Button
          variant="contained"
          fullWidth
          sx={{ mt: 2 }}
          disabled={cart.length === 0 || isCheckoutLoading}
          onClick={onCheckout}
        >
          {isCheckoutLoading ? 'Checking out...' : 'Checkout'}
        </Button>

        {lastOrder && (
          <Box sx={{ mt: 2 }}>
            <Divider sx={{ mb: 1 }} />
            <Typography variant="subtitle2">Last Order</Typography>
            <Typography variant="body2">Order ID: {lastOrder.orderId}</Typography>
            <Typography variant="body2">Total: ${lastOrder.totalAmount}</Typography>
            <Typography variant="body2">Discount: ${lastOrder.discountAmount}</Typography>
            <Typography variant="body2">
              Final: <b>${lastOrder.finalAmount}</b>
            </Typography>
            {lastOrder.discountCodeUsed && (
              <Typography variant="body2">
                Code Used: <b>{lastOrder.discountCodeUsed}</b>
              </Typography>
            )}
          </Box>
        )}
      </CardContent>
    </Card>
  );
}
