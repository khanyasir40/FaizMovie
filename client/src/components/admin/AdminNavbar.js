import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { useAdmin } from '../../context/admin/AdminContext';
import { useNavigate } from 'react-router-dom';

const AdminNavbar = () => {
  const { admin, isAuthenticated, logout } = useAdmin();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const handleGoToDashboard = () => {
    navigate('/admin/dashboard');
  };

  if (!isAuthenticated || !admin) {
    return null;
  }

  return (
    <AppBar position="static" color="secondary" sx={{ mb: 3 }}>
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Admin Panel
        </Typography>
        
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography variant="body2">
            Welcome, {admin.name}
          </Typography>
          
          <Button color="inherit" onClick={handleGoToDashboard}>
            Dashboard
          </Button>
          
          <Button color="inherit" onClick={() => navigate('/admin/users')}>
            Users
          </Button>
          
          <Button color="inherit" onClick={handleLogout}>
            Logout
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default AdminNavbar;