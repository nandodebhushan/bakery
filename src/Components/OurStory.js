import React from 'react';
import { Grid, Box, Typography, Button, Container } from '@mui/material';

const OurStory = () => {
  return (
    <Box sx={{ py: 3, backgroundColor: '#f7f3f3' }}>
      <Container>
        <Grid container spacing={4} alignItems="center">
          {/* Image Section */}
          <Grid item xs={12} md={6}>
            <Box 
              component="img"
              src="/images/ourstory.jpg"
              alt="Our Story Bread"
              sx={{
                width: '100%',
                height: 'auto',
                borderRadius: 2,
                
              }}
            />
          </Grid>

          {/* Text Content Section */}
          <Grid item xs={12} md={6}>
             <Typography variant="h4" gutterBottom fontWeight="bold">
              Our Story
            </Typography>

            <Typography variant="h6" gutterBottom color="error">
              Nourish Your Soul
            </Typography>

            <Typography variant="body1" paragraph>
              ✅ Clean-label bakery products
            </Typography>

            <Typography variant="body1" paragraph>
              ✅ Combination of nutrition & taste
            </Typography>

            <Typography variant="body1" paragraph>
              ✅ Wholesome & tasty without harming wellness
            </Typography>

            <Typography variant="body1" paragraph>
              ✅ Socially conscious brand
            </Typography>

            <Typography variant="body1" paragraph>
              ✅ Caring for both employees & customers
            </Typography>

            <Typography variant="body1" paragraph>
              ✅ We spread health & happiness
            </Typography>

            <Typography variant="body2" paragraph fontStyle="italic" color="gray">
              — “My Bakery” — the rain that nourishes your soul.
            </Typography>

            <Button
              variant="contained"
              sx={{
                backgroundColor: '#c2185b',
                color: 'white',
                fontWeight: 'bold',
                px: 3,
                py: 1.5,
                mt: 2,
                '&:hover': {
                  backgroundColor: '#fb0505fd',
                },
              }}
            >
              ORDER ONLINE
            </Button>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default OurStory;
