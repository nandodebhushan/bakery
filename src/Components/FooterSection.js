import React from 'react';
import { Box, Grid, Typography, TextField, Button, List, ListItem, ListItemText } from '@mui/material';
import { Link } from 'react-router-dom';

const FooterSection = () => {
  const quickLinks = [
    { label: 'Home', path: '/' },
    { label: 'Company', path: '/company' },
    { label: 'Menu', path: '/menu' },
    { label: 'Shop', path: '/shop' },
    { label: 'Terms and Conditions', path: '/terms' }
  ];

  return (
    <Box sx={{ backgroundColor: '#212121', color: '#fff', px: 4, py: 6 }}>
      <Grid container spacing={4}>
        
        <Grid item xs={12} md={4}>
          <Typography variant="h6" gutterBottom sx={{ color: '#ccc', pr: 20 }}>
            QUICK LINKS
          </Typography>
          <List>
            {quickLinks.map((item, index) => (
              <ListItem key={index} disablePadding>
                <ListItemText
                  primary={
                    <Link
                      to={item.path}
                      style={{
                        color: '#eee',
                        textDecoration: 'none',
                        paddingLeft: 8,
                      }}
                      onMouseOver={(e) => (e.target.style.color = '#f06292')}
                      onMouseOut={(e) => (e.target.style.color = '#eee')}
                    >
                      {item.label}
                    </Link>
                  }
                />
              </ListItem>
            ))}
          </List>
        </Grid>

        {/* LOCATION */}
        <Grid item xs={12} md={4} pr={20}>
          <Typography variant="h6" gutterBottom sx={{ color: '#ccc' }}>
            Locations
          </Typography>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Agra Street Dhule"
            size="small"
            sx={{ mb: 2, backgroundColor: '#fff', borderRadius: 1 }}
          />
          <Typography variant="body1" sx={{ color: '#ccc' }}>
            Datta Mandir - Inside S-mart <br />
            Near Petrol Pump, Deopur, Dhule,<br />
            Maharashtra, India
          </Typography>
        </Grid>

        {/* FEEDBACK */}
        <Grid item xs={12} md={4}>
          <Typography variant="h6" gutterBottom sx={{ color: '#ccc' }}>
            WE ARE SOCIAL
          </Typography>
          <Button variant="contained" sx={{ backgroundColor: '#e91e63', mt: 2 }}>
            Leave us your feedback
          </Button>
        </Grid>
      </Grid>
    </Box>
  );
};

export default FooterSection;
