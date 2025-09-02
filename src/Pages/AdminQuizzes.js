// AdminQuizzes.js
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

const AdminQuizzes = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [menuAnchorEl, setMenuAnchorEl] = useState(null);
  const [showDeleteIcons, setShowDeleteIcons] = useState(false);
  const [selectedQuizId, setSelectedQuizId] = useState(null);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);

  const isMenuOpen = Boolean(menuAnchorEl);

  const fetchQuizzes = async () => {
    try {
      const snapshot = await getDocs(collection(db, 'quizzes'));
      const quizData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setQuizzes(quizData);
    } catch (error) {
      console.error('Error fetching quizzes:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuizzes();
  }, []);

  const filteredQuizzes = quizzes.filter(q => {
    const name = q.name?.toLowerCase() || '';
    const email = q.email?.toLowerCase() || '';
    const boxTitle = q.boxTitle?.toLowerCase() || '';
    return (
      name.includes(searchTerm) ||
      email.includes(searchTerm) ||
      boxTitle.includes(searchTerm)
    );
  });

  return (
    <Box sx={{ px: 4, py: 6 }}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3} flexWrap="wrap" gap={2}>
        <Typography variant="h4" fontWeight={700} fontFamily="Georgia, serif">
          Quiz Submissions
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
            <TableHead sx={{ backgroundColor: '#F0F8FF' }}>
              <TableRow>
                <TableCell><strong>Name</strong></TableCell>
                <TableCell><strong>Email</strong></TableCell>
                <TableCell><strong>Box Title</strong></TableCell>
                <TableCell><strong>Submitted At</strong></TableCell>
                {showDeleteIcons && <TableCell><strong>Action</strong></TableCell>}
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredQuizzes.map(q => (
                <TableRow key={q.id}>
                  <TableCell>{q.name}</TableCell>
                  <TableCell>{q.email}</TableCell>
                  <TableCell>{q.boxTitle}</TableCell>
                  <TableCell>
                    {q.submittedAt?.toDate
                      ? q.submittedAt.toDate().toLocaleString()
                      : q.submittedAt || 'N/A'}
                  </TableCell>
                  {showDeleteIcons && (
                    <TableCell align="right">
                      <IconButton
                        onClick={() => {
                          setSelectedQuizId(q.id);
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
            Are you sure you want to delete this quiz submission?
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
                  await deleteDoc(doc(db, 'quizzes', selectedQuizId));
                  setQuizzes(prev => prev.filter(q => q.id !== selectedQuizId));
                } catch (err) {
                  console.error("Failed to delete:", err);
                } finally {
                  setConfirmDeleteOpen(false);
                  setSelectedQuizId(null);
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

export default AdminQuizzes;