import React from 'react';
import { Box, Container, Grid, Typography } from '@mui/material';

const StoreLocation = () => {
    return (
        <Box sx={{ backgroundColor: '#c2185b', py: 4 }}>
            <Container>
                <Grid container spacing={4} alignItems="center">

                    {/* Left: Image */}
                    <Grid item xs={12} md={6}>
                        <Box
                            component="img"
                            src="/images/store.jpg"
                            alt="Retail Store"
                            sx={{
                                width: '100%',
                                height: 'auto',
                                borderRadius: 2,
                                
                            }}
                        />
                    </Grid>

                    {/* Right: Text */}
                    <Grid item xs={12} md={6} >
                        <Typography
                            variant="h4"
                            sx={{
                                fontWeight: 'bold',
                                color: '#4a148c',
                                mb: 2,
                            }}
                        >
                            Retail Store <br />Locations
                        </Typography>


                        <Typography
                            variant="h6"
                            sx={{
                                color: 'white',
                                lineHeight: 1.6,
                                fontWeight: 'bold',
                            }}
                        >
                            Datta Mandir - Inside S-mart<br />
                            Near Petrol Pump, Deopur, Dhule.
                        </Typography>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};
export default StoreLocation;