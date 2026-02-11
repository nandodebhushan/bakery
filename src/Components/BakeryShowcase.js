import React from 'react';
import { Box, } from '@mui/material';

const BakeryShowcase =()=> {
    return(
         
        <Box
        component="img"
        src="/images/bakery-display.jpg" 
        alt="Bakery Display" 
        sx={{
            width:'100vw', 
            height: '35vw',
            display: 'block',
            borderRadius: 0,
            boxShadow: 0,
            m: 0,
            p: 0,
        }}
        />
    );
};
export default BakeryShowcase;