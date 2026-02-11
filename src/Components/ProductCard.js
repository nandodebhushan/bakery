import React from 'react';
import { Card, CardMedia, CardContent, Typography, CardActions, Button } from '@mui/material';

const ProductCard = ({ product }) => {
  return (
    <Card sx={{ maxWidth: 345, mx: 'auto', boxShadow: 4 }}>
      <CardMedia
        component="img"
        height="200" 
        image={product.image}
        alt={product.name}
        sx={{ objectFit: 'cover' }}
      />
      <CardContent>
        <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#4A148C', textAlign: 'center' }}>
          {product.name}
        </Typography>
        <Typography variant="body1" sx={{ mt: 1, color: '#333', textAlign: 'center' }}>
          ₹{product.price}
        </Typography>
      </CardContent>
      <CardActions>
        <Button variant="contained" sx={{ bgcolor: '#c2185b' }} fullWidth>
          Add to Cart
        </Button>
      </CardActions>
    </Card>
  );
};

export default ProductCard;
