import React from 'react';
import { Box, Card, CardContent, Grid, Typography } from '@mui/material';
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';
import PointOfSaleIcon from '@mui/icons-material/PointOfSale';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';

export default function KpiWidgets({ orders }) {
  const activeOrders = orders.filter((o) => o.status !== 'Cancelled');
  const totalRevenue = activeOrders.reduce((sum, o) => sum + o.revenue, 0);
  const totalSalesUnits = activeOrders.reduce((sum, o) => sum + o.unitsSold, 0);
  const totalOrdersCount = orders.length;
  const uniqueCustomers = new Set(orders.map((o) => o.email)).size;

  const widgets = [
    {
      title: 'Revenue',
      value: `₹${totalRevenue.toLocaleString('en-IN')}`,
      subtitle: 'Excludes cancelled orders',
      icon: <CurrencyRupeeIcon />,
      accent: '#1e40af',
      tint: '#dbeafe',
    },
    {
      title: 'Sales',
      value: `${totalSalesUnits} units`,
      subtitle: 'Total items sold in view',
      icon: <PointOfSaleIcon />,
      accent: '#0d9488',
      tint: '#ccfbf1',
    },
    {
      title: 'Orders',
      value: totalOrdersCount,
      subtitle: 'Matching order records',
      icon: <ShoppingBagIcon />,
      accent: '#7c3aed',
      tint: '#ede9fe',
    },
    {
      title: 'Customers',
      value: uniqueCustomers,
      subtitle: 'Unique buyers in selection',
      icon: <PeopleAltIcon />,
      accent: '#d97706',
      tint: '#fef3c7',
    },
  ];

  return (
    <Grid container spacing={2.5} sx={{ mb: 3 }}>
      {widgets.map((w) => (
        <Grid item xs={12} sm={6} md={3} key={w.title}>
          <Card
            elevation={0}
            sx={{
              border: '1px solid #e2e8f0',
              borderTop: `4px solid ${w.accent}`,
              height: '100%',
            }}
          >
            <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <Box>
                <Typography variant="body2" color="text.secondary" fontWeight={600}>
                  {w.title}
                </Typography>
                <Typography variant="h5" fontWeight={800} sx={{ my: 0.75 }}>
                  {w.value}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {w.subtitle}
                </Typography>
              </Box>
              <Box
                sx={{
                  backgroundColor: w.tint,
                  color: w.accent,
                  p: 1.25,
                  borderRadius: 2.5,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {w.icon}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}
