import React, { useState } from 'react';
import {
  AppBar, Toolbar, Typography, Box, Button,
  IconButton, Drawer, List, ListItem, ListItemText
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { Link } from 'react-router-dom';

const navItems = [
  { label: 'HOME', path: '/' },
  { label: 'COMPANY', path: '/company' },
  { label: 'MENU', path: '/menu' },
  { label: 'LOCATE US', path: '/locate' }
];

const HeaderBar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: 'center', width: 250 }}>
      <List>
        {navItems.map((item) => (
          <ListItem button key={item.label} component={Link} to={item.path}>
            <ListItemText primary={item.label} />
          </ListItem>
        ))}
        <Button
          variant="contained"
          component={Link}
          to="/shop"
          sx={{ mt: 2, bgcolor: '#c2185b' }}
        >
          SHOP
        </Button>
      </List>
    </Box>
  );

  return (
    <>
      <AppBar position="static" sx={{ bgcolor: '#f7f3f3', color: '#8B0000' }} elevation={1}>
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Box component="img" src="/images/bakery-logo.png" alt="Logo" sx={{ height: 80 }} />
          <Box sx={{ display: { xs: 'none', sm: 'flex' }, gap: 4, alignItems: 'center' }}>
            {navItems.map((item) => (
              <Typography
                key={item.label}
                component={Link}
                to={item.path}
                sx={{
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  textDecoration: 'none',
                  color: 'inherit',
                  '&:hover': { color: '#c2185b' }
                }}
              >
                {item.label}
              </Typography>
            ))}
            <Button
              variant="contained"
              component={Link}
              to="/shop"
              sx={{
                bgcolor: '#c2185b',
                '&:hover': {
                  bgcolor: '#fb0505fd',
                }
              }}
            >
              SHOP
            </Button>
          </Box>

          <IconButton sx={{ display: { sm: 'none' } }} onClick={handleDrawerToggle}>
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>
      <Drawer anchor="right" open={mobileOpen} onClose={handleDrawerToggle}>
        {drawer}
      </Drawer>
    </>
  );
};

export default HeaderBar;
