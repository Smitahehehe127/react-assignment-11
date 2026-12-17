import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Chip,
  MenuItem,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { ORDER_STATUSES, STATUS_COLORS } from '../data/ordersData';

export default function RecentOrdersTable({ orders, onStatusChange }) {
  return (
    <Card elevation={0} sx={{ border: '1px solid #e2e8f0' }}>
      <CardContent>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 1,
            mb: 2,
          }}
        >
          <Box>
            <Typography variant="h6" fontWeight={700}>
              Recent Orders ({orders.length})
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Colored status badges for Completed, Processing, Pending, and Cancelled orders
            </Typography>
          </Box>
        </Box>

        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ backgroundColor: '#f8fafc' }}>
                <TableCell><strong>Order ID</strong></TableCell>
                <TableCell><strong>Date</strong></TableCell>
                <TableCell><strong>Customer</strong></TableCell>
                <TableCell><strong>Category</strong></TableCell>
                <TableCell align="right"><strong>Sales Units</strong></TableCell>
                <TableCell align="right"><strong>Revenue</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell><strong>Update Status</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {orders.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} align="center" sx={{ py: 4, color: 'text.secondary' }}>
                    No orders match your current filter selection.
                  </TableCell>
                </TableRow>
              ) : (
                orders.map((order) => {
                  const style = STATUS_COLORS[order.status] || STATUS_COLORS.Pending;
                  return (
                    <TableRow key={order.id} hover>
                      <TableCell>
                        <Typography variant="body2" fontWeight={700}>
                          {order.id}
                        </Typography>
                      </TableCell>
                      <TableCell>{order.date}</TableCell>
                      <TableCell>
                        <Typography variant="body2" fontWeight={600}>
                          {order.customer}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {order.email}
                        </Typography>
                      </TableCell>
                      <TableCell>{order.category}</TableCell>
                      <TableCell align="right">{order.unitsSold} units</TableCell>
                      <TableCell align="right">
                        <strong>₹{order.revenue.toLocaleString('en-IN')}</strong>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={order.status}
                          size="small"
                          sx={{
                            backgroundColor: style.bg,
                            color: style.main,
                            border: `1px solid ${style.border}`,
                            fontWeight: 700,
                          }}
                        />
                      </TableCell>
                      <TableCell>
                        <Select
                          size="small"
                          value={order.status}
                          onChange={(e) => onStatusChange(order.id, e.target.value)}
                          sx={{ minWidth: 132, fontSize: '0.82rem' }}
                        >
                          {ORDER_STATUSES.map((st) => (
                            <MenuItem key={st} value={st}>
                              {st}
                            </MenuItem>
                          ))}
                        </Select>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  );
}
