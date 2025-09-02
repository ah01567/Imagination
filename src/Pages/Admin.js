// Admin.js
import React, { useState } from 'react';
import { Box } from '@mui/material';
import AdminNavbar from '../Components/AdminNavbar';
import AdminOrders from './AdminOrders';
import Adminfiles from './Adminfiles';
import AdminMessages from './AdminMessages';
import AdminQuizzes from './AdminQuizzes';

const Admin = () => {

  const [selectedTab, setSelectedTab] = useState('orders');

  return (
    <Box>
      <AdminNavbar selectedTab={selectedTab} onTabChange={setSelectedTab} />

      <Box>
        {selectedTab === 'orders' && <AdminOrders />}
        {selectedTab === 'quizzes' && <AdminQuizzes />}
        {selectedTab === 'messages' && < AdminMessages/>}
        {selectedTab === 'Website Images' && <Adminfiles />}
      </Box>
    </Box>
  );
};

export default Admin;
