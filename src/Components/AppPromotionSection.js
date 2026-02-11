import React from 'react';
import { Box, Container, Grid, Typography } from'@mui/material';

const AppPromotionSection =()=> {
    return( 
        <Box sx={{ backgroundColor: '#fce4ec', py:6 }}> 
        <Container> 
            <Grid 
                container 
                spacing={4} 
                alignItems="center" 
                direction={{ xs: 'column', md: 'row' }}  
                >
                    {/* LEFT: Text Content */}  
                    <Grid item xs={12} md={6}> 
                        <Typography 
                        variant="h4"
                        sx={{ 
                            fontWeight:'bold', 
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
                        alt="Get it on Google Play"  
                        sx={{ width:160, cursor: 'pointer'}}  
                        />    
                    </Grid>  

                    {/* RIGHT: App Image */}  
                    <Grid item xs={12} md={6}>  
                        <Box 
                        component="img"
                        src="/images/app-screenshot.webp" 
                        alt="App Preview"  
                        sx={{ 
                            width: '100%',
                            height: 'auto',
                            maxWidth: 400,
                            borderRadius: 2,
                            mx: "auto",
                            display: "block",
                        }}
                        /> 
                    </Grid>
            </Grid>
        </Container>
        </Box>
    );
};
export default AppPromotionSection;    