import React from 'react';
import { Box, Container, Typography, Button } from '@mui/material'; 

const items = [ 
  {
    title: 'GOURMET BREADS',
    image: '/images/bread.jpg',
  },
  {
    title: 'CRACKERS',
    image: '/images/crackers.jpg',
  },
  {
    title: 'COOKIES',
    image: '/images/cookies.jpg',
  }
];  

const ProductShowcase = () => {
  return (
    <Box sx={{ backgroundColor: '#f7f3f3', py: 6 }}>  
      <Container>  
        <Typography 
          variant="h4" 
          align="center"  
          fontWeight="bold"
          color="error"
          gutterBottom
        >
          Health & Happiness Delivered  
        </Typography>
        <Typography 
          variant="h6" 
          align="center"  
          gutterBottom
        >
          Have a quick look at our select menu for your next order and welcome the rich aroma at your place
        </Typography>  

        {/* Flex container for cards */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: 4,
            mt: 4,
          }}
        >
          {items.map((item, index) => (
            <Box
              key={index}
              sx={{
                width: { xs: '100%', sm: '45%', md: '30%' },
                border: '2px solid #f48fb1',
                overflow: 'hidden',
                height: 400,
                boxShadow: 3,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              {/* Image */}
              <Box
                component="img"
                src={item.image}
                alt={item.title}
                sx={{
                  width: '100%',
                  height: 280,
                  objectFit: 'cover',
                }}
              />

              {/* Order Button */}
              <Box sx={{ textAlign: 'center', mt: 2 }}>
                <Button
                  variant="contained"
                  sx={{
                    backgroundColor: '#c2185b',
                    color: 'white',
                    fontWeight: 'bold',
                    px: 3,
                    py: 1,
                    '&:hover': {
                      backgroundColor: '#fb0505fd',
                    },
                  }}
                >
                  ORDER ONLINE
                </Button>
              </Box>

              {/* Title */}
              <Typography
                variant="h6"
                align="center"
                sx={{
                  mt: 2,
                  color: '#37474f',
                  fontWeight: 'bold',
                  letterSpacing: 1,
                  pb: 2,
                }}
              >
                {item.title}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container> 
    </Box>
  );
};

export default ProductShowcase;
