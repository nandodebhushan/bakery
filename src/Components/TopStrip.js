import React from 'react'; 
import { Box, Typography } from '@mui/material';
const TopStrip= () => {
    return(
        <Box sx ={{ backgroundColor:'#c2185b', color:'#fff', textAlign:'center', py: 1 }}>
            <Typography variant="body2" fontWeight= "Bold">
               <h2> Made Fresh | Clean Label | Free Home Delivery above Rs. 499 </h2>
            </Typography>
        </Box>
    );
};
export default TopStrip;