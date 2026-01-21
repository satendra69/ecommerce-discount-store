import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  CardActions,
  Button,
  Grid,
  TextField,
} from '@mui/material';

export default function Catalog({ catalog, qtyMap, onQtyChange, onAdd }) {
  return (
    <Card variant="outlined">
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Product Catalog
        </Typography>

        <Grid container spacing={2}>
          {catalog.map((p) => (
            <Grid item xs={12} md={6} lg={3} key={p.itemId}>
              <Card variant="outlined" sx={{ height: '100%' }}>
                <CardContent>
                  <Typography variant="subtitle1" fontWeight={700}>
                    {p.name}
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.8 }}>
                    Item ID: {p.itemId}
                  </Typography>
                  <Typography variant="h6" sx={{ mt: 1 }}>
                    ${p.price}
                  </Typography>

                  <TextField
                    label="Qty"
                    type="number"
                    size="small"
                    value={qtyMap[p.itemId] ?? 1}
                    onChange={(e) => onQtyChange(p.itemId, e.target.value)}
                    inputProps={{ min: 1 }}
                    sx={{ mt: 2, width: 120 }}
                  />
                </CardContent>

                <CardActions>
                  <Button variant="contained" onClick={() => onAdd(p)}>
                    Add to Cart
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </CardContent>
    </Card>
  );
}
