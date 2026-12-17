import React, { useMemo, useState } from 'react';
import {
  AppBar,
  Box,
  Chip,
  Container,
  Stack,
  Toolbar,
  Typography,
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import { ORDERS_DATA, ORDER_STATUSES, STATUS_COLORS } from './data/ordersData';
import KpiWidgets from './components/KpiWidgets';
import FilterBar from './components/FilterBar';
import ChartsSection from './components/ChartsSection';
import RecentOrdersTable from './components/RecentOrdersTable';

export default function App() {
  const [orders, setOrders] = useState(ORDERS_DATA);
  const [startDate, setStartDate] = useState('2026-12-01');
  const [endDate, setEndDate] = useState('2026-12-16');
  const [category, setCategory] = useState('ALL');
  const [status, setStatus] = useState('ALL');

  const handleStatusChange = (orderId, nextStatus) => {
    setOrders((prev) =>
      prev.map((item) =>
        item.id === orderId ? { ...item, status: nextStatus } : item
      )
    );
  };

  const handleResetFilters = () => {
    setStartDate('2026-12-01');
    setEndDate('2026-12-16');
    setCategory('ALL');
    setStatus('ALL');
  };

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      if (startDate && order.date < startDate) return false;
      if (endDate && order.date > endDate) return false;
      if (category !== 'ALL' && order.category !== category) return false;
      if (status !== 'ALL' && order.status !== status) return false;
      return true;
    });
  }, [orders, startDate, endDate, category, status]);

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f4f6fa', pb: 6 }}>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          backgroundColor: '#ffffff',
          color: '#0f172a',
          borderBottom: '1px solid #e2e8f0',
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 1.5 }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Box
              sx={{
                backgroundColor: '#1e40af',
                color: '#ffffff',
                p: 1,
                borderRadius: 2,
                display: 'flex',
              }}
            >
              <DashboardIcon />
            </Box>
            <Box>
              <Typography variant="h6" fontWeight={800} lineHeight={1.2}>
                OrderPulse Analytics
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Assignment 11 • Order Management Dashboard (Material UI + Recharts)
              </Typography>
            </Box>
          </Stack>

          <Stack direction="row" spacing={1} flexWrap="wrap">
            {ORDER_STATUSES.map((st) => {
              const style = STATUS_COLORS[st];
              return (
                <Chip
                  key={st}
                  label={st}
                  size="small"
                  sx={{
                    backgroundColor: style.bg,
                    color: style.main,
                    border: `1px solid ${style.border}`,
                    fontWeight: 700,
                  }}
                />
              );
            })}
          </Stack>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ pt: 3.5 }}>
        <FilterBar
          startDate={startDate}
          endDate={endDate}
          category={category}
          status={status}
          onStartDateChange={setStartDate}
          onEndDateChange={setEndDate}
          onCategoryChange={setCategory}
          onStatusChange={setStatus}
          onReset={handleResetFilters}
        />

        <KpiWidgets orders={filteredOrders} />

        <ChartsSection orders={filteredOrders} />

        <RecentOrdersTable
          orders={filteredOrders}
          onStatusChange={handleStatusChange}
        />
      </Container>
    </Box>
  );
}
