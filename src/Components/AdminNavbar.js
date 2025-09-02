import React, { useEffect, useState } from 'react';
import { doc, onSnapshot, updateDoc  } from 'firebase/firestore';
import { db } from '../Firebase';
import { Box, Chip, Badge, IconButton } from '@mui/material';
import ContentPasteIcon from '@mui/icons-material/ContentPaste';
import PsychologyAltIcon from '@mui/icons-material/PsychologyAlt';
import EmailIcon from '@mui/icons-material/Email';
import ImageIcon from '@mui/icons-material/Image';



const filters = [
  { key: 'orders', label: 'orders', icon: <ContentPasteIcon fontSize="small" /> },
  { key: 'quizzes', label: 'quizzes', icon: <PsychologyAltIcon fontSize="small" /> },
  { key: 'messages', label: 'messages', icon: <EmailIcon fontSize="small" /> },
  { key: 'Website Images', label: 'Website Images', icon: <ImageIcon fontSize="small" /> },
];

const AdminNavbar = ({ selectedTab, onTabChange }) => {

  const [notifications, setNotifications] = useState({});

  useEffect(() => {
    const ref = doc(db, "AdminNotifications", "main");
    const unsub = onSnapshot(ref, (snap) => {
      if (snap.exists()) {
        setNotifications(snap.data());
      }
    });
    return () => unsub();
  }, []);

  const handleTabClick = async (key) => {
    try {
      const ref = doc(db, "AdminNotifications", "main");

      // reset the selected field to 0
      await updateDoc(ref, {
        [key]: 0,
      });

      // still call parent onTabChange
      onTabChange(key);
    } catch (err) {
      console.error("Error resetting notification:", err);
    }
  };

return (
  <Box
    sx={{
      pb: 1,
      mt: 4,
      mb: 1,
      overflowX: 'auto',
      whiteSpace: 'nowrap',
      '&::-webkit-scrollbar': { display: 'none' },
      msOverflowStyle: 'none',
      scrollbarWidth: 'none',
    }}
  >
    <Box
      sx={{
        display: 'flex',
        gap: 1,
        px: 2,
        mt: 2,
        width: 'max-content',
      }}
    >
      {filters.map((filter, index) => (
        <Badge
          key={index}
          color="error"
          badgeContent={
            notifications[filter.key] && notifications[filter.key] > 0
              ? notifications[filter.key]
              : null
          }
          invisible={!notifications[filter.key] || notifications[filter.key] === 0}
          overlap="rectangular"
          anchorOrigin={{
            vertical: 'top',
            horizontal: 'right',
          }}
        >
          <Chip
            icon={filter.icon}
            label={filter.label}
            variant={selectedTab === filter.key ? 'filled' : 'outlined'}
            color="default"
            onClick={() => handleTabClick(filter.key)}
            sx={{
              flexShrink: 0,
              fontSize: '0.875rem',
              borderRadius: '16px',
              px: '10px',
              height: '32px',
              cursor: 'pointer',
              fontWeight: selectedTab === filter.key ? 600 : 400,
              backgroundColor: selectedTab === filter.key ? '#e0e0e0' : 'white',
              '&:hover': {
                backgroundColor: selectedTab === filter.key ? '#e0e0e0' : '#f1f1f1',
              },
            }}
          />
        </Badge>
      ))}
    </Box>
  </Box>
);

};

export default AdminNavbar;
