import React, { useMemo } from 'react';
import {
  Box,
  Card,
  CardContent,
  Grid,
  Typography,
} from '@mui/material';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { ORDER_STATUSES, STATUS_COLORS } from '../data/ordersData';

export default function ChartsSection({ orders }) {
  const trendData = useMemo(() => {
    const byDate = {};
    orders.forEach((order) => {
      if (!byDate[order.date]) {
        byDate[order.date] = {
          date: order.date,
          revenue: 0,
          salesUnits: 0,
        };
      }
      if (order.status !== 'Cancelled') {
        byDate[order.date].revenue += order.revenue;
        byDate[order.date].salesUnits += order.unitsSold;
      }
    });

    return Object.values(byDate).sort((a, b) => a.date.localeCompare(b.date));
  }, [orders]);

  const statusPieData = useMemo(() => {
    return ORDER_STATUSES.map((st) => ({
      name: st,
      value: orders.filter((o) => o.status === st).length,
      color: STATUS_COLORS[st].chart,
    })).filter((item) => item.value > 0);
  }, [orders]);

  return (
    <Grid container spacing={2.5} sx={{ mb: 3 }}>
      <Grid item xs={12} lg={8}>
        <Card elevation={0} sx={{ border: '1px solid #e2e8f0', height: '100%' }}>
          <CardContent>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Revenue & Sales Trend
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Daily revenue (₹) and units sold across filtered orders
            </Typography>

            {trendData.length === 0 ? (
              <Box sx={{ py: 8, textAlign: 'center', color: 'text.secondary' }}>
                No trend data available for the selected filters.
              </Box>
            ) : (
              <Box sx={{ width: '100%', height: 310 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trendData} margin={{ top: 10, right: 20, left: 5, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                    <YAxis
                      yAxisId="left"
                      tick={{ fontSize: 12 }}
                      tickFormatter={(v) => `₹${v}`}
                    />
                    <YAxis
                      yAxisId="right"
                      orientation="right"
                      tick={{ fontSize: 12 }}
                    />
                    <Tooltip
                      formatter={(value, name) =>
                        name === 'Revenue (₹)'
                          ? [`₹${Number(value).toLocaleString('en-IN')}`, name]
                          : [`${value} units`, name]
                      }
                    />
                    <Legend />
                    <Line
                      yAxisId="left"
                      type="monotone"
                      dataKey="revenue"
                      name="Revenue (₹)"
                      stroke="#1e40af"
                      strokeWidth={2.5}
                      dot={{ r: 4 }}
                      activeDot={{ r: 6 }}
                    />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="salesUnits"
                      name="Sales (Units)"
                      stroke="#0d9488"
                      strokeWidth={2.5}
                      dot={{ r: 4 }}
                      activeDot={{ r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Box>
            )}
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} lg={4}>
        <Card elevation={0} sx={{ border: '1px solid #e2e8f0', height: '100%' }}>
          <CardContent>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Order Status Breakdown
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Distribution by Completed, Processing, Pending & Cancelled
            </Typography>

            {statusPieData.length === 0 ? (
              <Box sx={{ py: 8, textAlign: 'center', color: 'text.secondary' }}>
                No order status counts to display.
              </Box>
            ) : (
              <Box sx={{ width: '100%', height: 310 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={statusPieData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="46%"
                      innerRadius={55}
                      outerRadius={90}
                      paddingAngle={3}
                      label={({ name, value }) => `${name}: ${value}`}
                    >
                      {statusPieData.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </Box>
            )}
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}
