import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Divider,
  Box,
  Button,
  List,
  ListItem,
  ListItemText,
  Chip,
  Stack,
} from '@mui/material';

export default function AdminPanel({ report, onGenerate, onRefreshReport, lastGenerated }) {
  return (
    <Card variant="outlined">
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 1 }}>
          <Typography variant="h6">Admin</Typography>
          <Button size="small" onClick={onRefreshReport}>
            Refresh
          </Button>
        </Box>

        <Divider sx={{ my: 1 }} />

        <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap' }}>
          <Chip label={`Orders: ${report?.totalOrders ?? 0}`} />
          <Chip label={`Items Purchased: ${report?.totalItemsPurchased ?? 0}`} />
          <Chip label={`Total Sales: $${report?.totalPurchaseAmount ?? 0}`} color="success" />
          <Chip label={`Total Discount: $${report?.totalDiscountAmount ?? 0}`} color="warning" />
        </Stack>

        <Divider sx={{ my: 2 }} />

        <Button variant="contained" onClick={onGenerate}>
          Generate Discount Code (Nth Order)
        </Button>

        {lastGenerated && (
          <Box sx={{ mt: 1 }}>
            {lastGenerated.isGenerated ? (
              <Typography variant="body2">
                ✅ Generated: <b>{lastGenerated.discountCode}</b>
              </Typography>
            ) : (
              <Typography variant="body2" sx={{ opacity: 0.8 }}>
                ℹ️ {lastGenerated.reason}
              </Typography>
            )}
          </Box>
        )}

        <Divider sx={{ my: 2 }} />

        <Typography variant="subtitle2" gutterBottom>
          Discount Codes History
        </Typography>

        {!report?.discountCodes?.length ? (
          <Typography variant="body2" sx={{ opacity: 0.8 }}>
            No codes created yet.
          </Typography>
        ) : (
          <List dense>
            {report.discountCodes.map((c) => (
              <ListItem key={c.code} disableGutters
                secondaryAction={<Chip label={c.used ? 'USED' : 'ACTIVE/UNUSED'} color={c.used ? 'default' : 'info'} />}
              >
                <ListItemText
                  primary={c.code}
                  secondary={`created: ${c.createdAt}${c.usedAt ? ` | used: ${c.usedAt}` : ''}`}
                />
              </ListItem>
            ))}
          </List>
        )}
      </CardContent>
    </Card>
  );
}
