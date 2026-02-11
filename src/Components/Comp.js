import React from 'react';
import { Box, Typography } from '@mui/material';

const CompanyPage = () => {
    return (
        <Box>
            {/* Top Image Banner */}

            <Box
                component="img"
                src="/images/ourstory.jpg"
                alt="Nourish Your Soul"
                sx={{
                    width: '100%',
                    height: { xs: '200px', md: '450px' },
                    objectFit: 'cover',
                }}
            />

            {/* Text Section */}
            <Box sx={{ px: { xs: 2, sm: 4, md: 8, lg: 9 }, py: 5, bgcolor: '#f7f3f3' }}>
                <Typography
                    variant="h4"
                    gutterBottom
                    sx={{ fontWeight: 'bold' }}
                >
                    Nourish Your Soul
                </Typography>

                <Typography
                    variant="body1"
                    sx={{
                        fontSize: '1.1rem',
                        lineHeight: 1.2,
                    }}
                >
                    This is fundamentally the foundation for everything we do. <br /><br />
                    We bake clean label products that exemplify the amalgamation of nutrition and taste. <br /><br />
                    We come to you with a promise of wholesome and tasty products that do not impair the wellness of an individual and preserve the simple joys of eating. <br /><br />
                    We are a socially conscious company that genuinely takes care of its employees and customers. We believe in spreading health and happiness throughout our customer communities. <br /><br />
                    We are “My Bakery” – the rain that nourishes your soul.
                </Typography>
            </Box>
        </Box>
    );
};

export default CompanyPage;
