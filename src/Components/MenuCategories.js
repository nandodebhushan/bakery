import React from 'react';
import { Box, Grid, Typography, Card, CardMedia, CardContent } from '@mui/material';

const categories = [
  { title: 'Breads', image: '/images/breads.jpg' },
  { title: 'Cakes', image: '/images/cakes.jpg' },
  { title: 'Pastries', image: '/images/pastries.jpg' },
  { title: 'Cookies', image: '/images/cookies.jpg' },
  { title: 'Snacks', image: '/images/snacks.jpg' },
  { title: 'Cream Roll', image: '/images/creamroll.jpg' },
  { title: 'Donuts', image: '/images/donuts.jpg' },
  { title: 'Muffins', image: '/images/muffins.jpg' },
];

const MenuCategories = () => {
  return (
    <Box sx={{ px: 2, py: 4, backgroundColor: '#f0e5e5ff' }}>
      <Typography
        variant="h4"
        sx={{
          fontWeight: 'bold',
          textAlign: 'center',
          mb: 4,
          color: '#4a148c',
        }}
      >
        Explore Our Menu Categories
      </Typography>

      <Grid container spacing={4}>
        {categories.map((cat, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card sx={{ boxShadow: 3, borderRadius: 2, height: 320, display: 'flex', flexDirection: 'column' }}>
              
              {/* IMAGE */}
              <Box
                sx={{
                  height: 200,
                  width: '100%',
                  overflow: 'hidden',
                  borderTopLeftRadius: 8,
                  borderTopRightRadius: 8,
                }}
              >
                <CardMedia
                  component="img"
                  image={cat.image}
                  alt={cat.title}
                  sx={{
                    height: '100%',
                    width: '100%',
                    objectFit: 'cover',
                  }}
                />
              </Box>

              {/* TEXT */}
              <CardContent sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 'bold', textAlign: 'center', color: '#c2185b' }}
                >
                  {cat.title}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default MenuCategories;
