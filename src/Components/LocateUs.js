import React from 'react';
import { Box, Container, Grid, Typography } from '@mui/material';

const LocateUs = () => {
  return (
    <Box>

      {/* === Store Location Section === */}
      <Box sx={{ backgroundColor: '#fce4ec', py: 6 }}>
        <Container>
          <Grid container spacing={4} alignItems="center">
            
            {/* Left Image */}
            <Grid item xs={12} md={6}>
              <Box
                component="img"
                src="/images/store.jpg"
                alt="Retail Store"
                sx={{
                  width: '80%',
                  height: 'auto',
                  borderRadius: 2,
                  boxShadow: 3
                }}
              />
            </Grid>

            {/* Right Text */}
            <Grid item xs={12} md={6}>
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 'bold',
                  color: '#4a148c',
                  mb: 2,
                }}
              >
                Retail Store Locations
              </Typography>

              <Typography
                variant="h6"
                sx={{
                  color: '#555',
                  lineHeight: 1.8,
                  fontWeight: 500,
                }}
              >
                Datta Mandir - Inside S-mart<br />
                Near Petrol Pump, Deopur, Dhule.
              </Typography>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* === App Promotion Section === */}
      <Box sx={{ backgroundColor: '#fce4ec', py: 6 }}>
        <Container>
          <Grid container spacing={4} alignItems="center" direction={{ xs: 'column', md: 'row' }}>

            {/* Left Text */}
            <Grid item xs={12} md={6}>
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 'bold',
                  color: '#4a148c',
                  mb: 2,
                }}
              >
                Download the My Bakery app <br/> 
                for freshly baked bread delivery  
              </Typography>

              <Typography
                variant="h6"
                sx={{
                  color: '#4a148c',
                  lineHeight: 1.6,
                  fontWeight: 500, 
                  mb: 3,
                }}
              >
                Order oven fresh bread that is delivered in the morning, <br/> 
                to start your day with wholesome goodness of nourishing <br/> 
                bread and fresh taste. Start your day with the aroma of freshness!!! 
              </Typography>

              <Box
                component="img"
                src="/images/google-play.png"
                alt="Google Play"
                sx={{ width:160, cursor: 'pointer'}}  
              />
            </Grid>

            {/* Right App Image */}
            <Grid item xs={12} md={6}>
              <Box
                component="img"
                src="/images/app-screenshot.webp"
                alt="App Preview"
                sx={{
                  width: '120%',
                  height: 'auto',
                  borderRadius: 2,
                  boxShadow: 2,
                  mx: 'auto',
                  display: 'block'
                }}
              />
            </Grid>

          </Grid>
        </Container>
      </Box>

    </Box>
  );
};

export default LocateUs;
