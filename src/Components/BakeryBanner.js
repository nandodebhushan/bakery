import React from 'react';
import { Box, Typography, Button } from "@mui/material";

const BakeryBanner = () => {
  return (
    <Box
      sx={{
        backgroundImage: `url("/images/banner.jpg")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: { xs: "30vh", md: "75vh" },
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        color: "#fff",
        textAlign: "center",
        px: 2
      }}
    >
      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          mb: 2,
          fontSize: { xs: "1.5rem", md: "2.5rem" }
        }}
      >
        "Reclaim Your Childhood<br />
        Memories with the Aroma<br />
        of freshly baked bread"
      </Typography>

  <Button
  variant="contained"
  sx={{
    bgcolor: '#c2185b',
    color: '#fff',
    fontSize: '1rem',          // Text size
    padding: '12px 30px',        // Top-Bottom, Left-Right padding
    borderRadius: '8px',
    '&:hover': {
      bgcolor: '#fb0505fd',
    }
  }}
>
  ORDER ONLINE
</Button>


    </Box>
  );
};

export default BakeryBanner;
