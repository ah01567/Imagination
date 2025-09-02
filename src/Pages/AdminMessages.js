// AdminMessages.js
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

const AdminMessages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [menuAnchorEl, setMenuAnchorEl] = useState(null);
  const [showDeleteIcons, setShowDeleteIcons] = useState(false);
  const [selectedMsgId, setSelectedMsgId] = useState(null);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);

  const isMenuOpen = Boolean(menuAnchorEl);

  // Fetch messages
  const fetchMessages = async () => {
    try {
      const snapshot = await getDocs(collection(db, 'ContactUs'));
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setMessages(data);
    } catch (error) {
      console.error('Error fetching messages:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  // Filter messages by name/email/phone/comment
  const filteredMessages = messages.filter(m => {
    const name = m.name?.toLowerCase() || '';
    const email = m.email?.toLowerCase() || '';
    const phone = m.phone?.toLowerCase() || '';
    const comment = m.comment?.toLowerCase() || '';
    return (
      name.includes(searchTerm) ||
      email.includes(searchTerm) ||
      phone.includes(searchTerm) ||
      comment.includes(searchTerm)
    );
  });

  return (
    <Box sx={{ px: 4, py: 6 }}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3} flexWrap="wrap" gap={2}>
        <Typography variant="h4" fontWeight={700} fontFamily="Georgia, serif">
          Contact Messages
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
            Enable Deletion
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
            <TableHead sx={{ backgroundColor: '#FFE9FF' }}>
              <TableRow>
                <TableCell><strong>Name</strong></TableCell>
                <TableCell><strong>Email</strong></TableCell>
                <TableCell><strong>Phone</strong></TableCell>
                <TableCell><strong>Comment</strong></TableCell>
                <TableCell><strong>Submitted At</strong></TableCell>
                {showDeleteIcons && <TableCell><strong>Action</strong></TableCell>}
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredMessages.map(m => (
                <TableRow key={m.id}>
                  <TableCell>{m.name}</TableCell>
                  <TableCell>{m.email}</TableCell>
                  <TableCell>{m.phone || '—'}</TableCell>
                  <TableCell>{m.comment}</TableCell>
                  <TableCell>
                    {m.createdAt?.toDate
                      ? m.createdAt.toDate().toLocaleString()
                      : m.createdAt || 'N/A'}
                  </TableCell>
                  {showDeleteIcons && (
                    <TableCell align="right">
                      <IconButton
                        onClick={() => {
                          setSelectedMsgId(m.id);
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
            Are you sure you want to delete this message?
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
                  await deleteDoc(doc(db, 'ContactUs', selectedMsgId));
                  setMessages(prev => prev.filter(m => m.id !== selectedMsgId));
                } catch (err) {
                  console.error("Failed to delete:", err);
                } finally {
                  setConfirmDeleteOpen(false);
                  setSelectedMsgId(null);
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

export default AdminMessages;