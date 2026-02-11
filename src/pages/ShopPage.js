import React from 'react';
import { Box, Grid, Typography } from '@mui/material';
import ProductCard from '../Components/ProductCard';

const products = [
  {
    name: 'Chocolate Truffle Cake',
    price: 499,
    image: '/images/chocotruffle.jpg',
  },
  {
    name: 'Strawberry Pastry',
    price: 120,
    image: '/images/strawberrypastry.jpg',
  },
  {
    name: 'Butter Cookies',
    price: 80,
    image: '/images/buttercookies.webp',
  },
  {
    name: 'Garlic Bread',
    price: 60,
    image: '/images/garlicbreads.jpg',
  },
   {
    name: 'Chocolate Cream Roll',
    price: 60,
    image: '/images/creamroll.jpg',
  },
  {
    name: 'Cream Muffin',
    price: 90,
    image: '/images/muffins.jpg',
  },
  {
    name: 'Mini Donuts',
    price: 40,
    image: '/images/minidonuts.png',
  },
  {
    name: 'Rose Cookies',
    price: 100,
    image: '/images/rosecookies.webp',
  },
 
];

const ShopPage = () => {
  return (
    <Box sx={{ px: 12, py: 5, backgroundColor: '#fafafa',  }}>
      <Typography
        variant="h4"
        sx={{ fontWeight: 'bold', textAlign: 'center', mb: 4, color: '#6A1B9A' }}
      >
        Our Delicious Products
      </Typography>

      <Grid container spacing={4}>
        {products.map((product, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <ProductCard product={product} />
          </Grid>
        ))}
      </Grid>
    </Box>
    
  );
};

export default ShopPage;
