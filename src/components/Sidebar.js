import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Box, List, ListItem, ListItemIcon, ListItemText, Typography
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import FolderIcon from '@mui/icons-material/Folder';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import PeopleIcon from '@mui/icons-material/People';
import BadgeIcon from '@mui/icons-material/Badge';
import LogoutIcon from '@mui/icons-material/Logout';

const menuItems = [
  { text: 'Project Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
  { text: 'Projects', icon: <FolderIcon />, path: '/projects' },
  { text: 'Tasks', icon: <CheckBoxIcon />, path: '/tasks' },
  { text: 'Clients', icon: <PeopleIcon />, path: '/clients' },
  { text: 'Employees', icon: <BadgeIcon />, path: '/employees' },
];

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <Box sx={{ width: 240, minHeight: '100vh', background: '#0d1b2a', borderRight: '1px solid #1e3a5f', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ p: 3, borderBottom: '1px solid #1e3a5f' }}>
        <Typography variant="h6" sx={{ color: '#4f8ef7', fontWeight: 700 }}>
          🗂 ProjectTrack
        </Typography>
      </Box>
      <List sx={{ flex: 1, pt: 2 }}>
        {menuItems.map((item) => (
          <ListItem
            button key={item.text}
            onClick={() => navigate(item.path)}
            sx={{
              mb: 0.5, mx: 1, borderRadius: 2,
              background: location.pathname === item.path ? 'rgba(79,142,247,0.15)' : 'transparent',
              color: location.pathname === item.path ? '#4f8ef7' : '#94a3b8',
              '&:hover': { background: 'rgba(79,142,247,0.1)', color: '#fff' },
            }}
          >
            <ListItemIcon sx={{ color: 'inherit', minWidth: 36 }}>{item.icon}</ListItemIcon>
            <ListItemText primary={item.text} />
          </ListItem>
        ))}
      </List>
      <List>
        <ListItem button onClick={handleLogout} sx={{ mx: 1, borderRadius: 2, color: '#94a3b8', '&:hover': { color: '#ef4444' } }}>
          <ListItemIcon sx={{ color: 'inherit', minWidth: 36 }}><LogoutIcon /></ListItemIcon>
          <ListItemText primary="Logout" />
        </ListItem>
      </List>
    </Box>
  );
}

export default Sidebar;