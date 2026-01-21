import React from 'react';
import { AppBar, Toolbar, Typography, Box, Chip } from '@mui/material';

export default function TopBar({ userId, apiStatus }) {
  return (
    <AppBar position="sticky">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Ecommerce Store (Discount Demo)
        </Typography>
        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
          <Chip label={`User: ${userId}`} color="default" variant="filled" />
          <Chip
            label={apiStatus === 'ok' ? 'API Connected' : 'API Offline'}
            color={apiStatus === 'ok' ? 'success' : 'error'}
            variant="filled"
          />
        </Box>
      </Toolbar>
    </AppBar>
  );
}
