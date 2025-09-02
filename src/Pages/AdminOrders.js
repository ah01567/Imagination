import React, { useEffect, useState } from 'react';
import {
  Box, Typography, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, CircularProgress, Modal, Button,
  InputBase, IconButton, Menu, MenuItem
} from '@mui/material';
import { collection, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../Firebase';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DeleteIcon from '@mui/icons-material/Delete';

const AdminOrders = () => {
    
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [menuAnchorEl, setMenuAnchorEl] = useState(null);
  const [showDeleteIcons, setShowDeleteIcons] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);

  const isMenuOpen = Boolean(menuAnchorEl);

  const fetchOrders = async () => {
    try {
      const snapshot = await getDocs(collection(db, 'orders'));
      const ordersData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setOrders(ordersData);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const filteredOrders = orders.filter(order => {
    const fullName = order.fullName?.toLowerCase() || '';
    const phone = order.phone?.toLowerCase() || '';
    const email = order.email?.toLowerCase() || '';
    return (
      fullName.includes(searchTerm) ||
      phone.includes(searchTerm) ||
      email.includes(searchTerm)
    );
  });

  const exportEmails = () => {
    const emails = orders.map(o => o.email).filter(Boolean).join('\n');
    const blob = new Blob([emails], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'emails.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Box sx={{ px: 4, py: 6 }}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3} flexWrap="wrap" gap={2}>
        <Typography variant="h4" fontWeight={700} fontFamily="Georgia, serif">
          Customer Orders
        </Typography>

        <Box display="flex" alignItems="center" gap={1}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              px: 1,
              border: '1px solid #ccc',
              borderRadius: 2,
              backgroundColor: 'white',
            }}
          >
            <SearchIcon sx={{ color: 'gray' }} />
            <InputBase
              placeholder="Search..."
              sx={{ ml: 1, flex: 1 }}
              inputProps={{ 'aria-label': 'search' }}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value.toLowerCase())}
            />
          </Box>

          <IconButton>
            <FilterListIcon />
          </IconButton>

          <IconButton onClick={(e) => setMenuAnchorEl(e.currentTarget)}>
            <MoreVertIcon />
          </IconButton>
        </Box>

        {/* Menu */}
        <Menu
          anchorEl={menuAnchorEl}
          open={isMenuOpen}
          onClose={() => setMenuAnchorEl(null)}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        >
          <MenuItem onClick={() => {
            setMenuAnchorEl(null);
            setShowDeleteIcons(true);
          }}>
            Update order
          </MenuItem>

          <MenuItem>
            View analytics
          </MenuItem>

          <MenuItem onClick={() => {
            setMenuAnchorEl(null);
            exportEmails();
          }}>
            Export Emails
          </MenuItem>
        </Menu>
      </Box>

      {/* Table */}
      {loading ? (
        <Box display="flex" justifyContent="center" mt={4}>
          <CircularProgress />
        </Box>
      ) : (
        <TableContainer component={Paper} elevation={3}>
          <Table>
            <TableHead sx={{ backgroundColor: '#f1f2e9' }}>
              <TableRow>
                <TableCell><strong>Name</strong></TableCell>
                <TableCell><strong>Phone</strong></TableCell>
                <TableCell><strong>Email</strong></TableCell>
                <TableCell><strong>Address</strong></TableCell>
                <TableCell><strong>Quantity</strong></TableCell>
                <TableCell><strong>Box</strong></TableCell>
                <TableCell><strong>Price</strong></TableCell>
                <TableCell><strong>Submitted At</strong></TableCell>
                {showDeleteIcons && <TableCell><strong>Action</strong></TableCell>}
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredOrders.map(order => (
                <TableRow key={order.id}>
                  <TableCell>{order.fullName}</TableCell>
                  <TableCell>{order.phone}</TableCell>
                  <TableCell>{order.email}</TableCell>
                  <TableCell>{order.address}</TableCell>
                  <TableCell>{order.quantity}</TableCell>
                  <TableCell>{order.boxTitle}</TableCell>
                  <TableCell>{order.price}</TableCell>
                  <TableCell>
                    {order.createdAt?.toDate
                      ? order.createdAt.toDate().toLocaleString()
                      : 'N/A'}
                  </TableCell>
                  {showDeleteIcons && (
                    <TableCell align="right">
                      <IconButton
                        onClick={() => {
                          setSelectedOrderId(order.id);
                          setConfirmDeleteOpen(true);
                        }}
                      >
                        <DeleteIcon color="error" />
                      </IconButton>
                    </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {/* Delete Confirmation Modal */}
      <Modal
        open={confirmDeleteOpen}
        onClose={() => setConfirmDeleteOpen(false)}
      >
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            bgcolor: 'white',
            p: 4,
            borderRadius: 2,
            boxShadow: 24,
            width: 300,
            textAlign: 'center',
          }}
        >
          <Typography variant="h6" mb={2}>
            Are you sure you want to delete this request?
          </Typography>
          <Box display="flex" justifyContent="space-between" mt={2}>
            <Button variant="outlined" onClick={() => setConfirmDeleteOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="contained"
              color="error"
              onClick={async () => {
                try {
                  await deleteDoc(doc(db, 'orders', selectedOrderId));
                  setOrders(prev => prev.filter(order => order.id !== selectedOrderId));
                } catch (err) {
                  console.error("Failed to delete:", err);
                } finally {
                  setConfirmDeleteOpen(false);
                  setSelectedOrderId(null);
                }
              }}
            >
              Delete
            </Button>
          </Box>
        </Box>
      </Modal>
    </Box>
  );
};

export default AdminOrders;
