import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import HeroBannerImage from '../assets/images/banner.jpg';

const HeroBanner = () => (
  <Box
    sx={{
      mt: { lg: '140px', xs: '48px' },
      ml: { sm: '50px' },
      position: 'relative',
      p: '24px',
      minHeight: { lg: '640px', xs: 'auto' },
    }}
  >
    <Box sx={{ position: 'relative', zIndex: 2, maxWidth: { lg: '540px', xs: '100%' } }}>
      <Typography sx={{ color: '#FF2625', fontWeight: 700, fontSize: '26px' }}>
        Fitness Club
      </Typography>

      <Typography
        component="h1"
        sx={{
          fontWeight: 700,
          fontSize: { lg: '52px', xs: '38px' },
          lineHeight: 1.15,
          mb: '20px',
          mt: '24px',
          color: '#3A1212',
        }}
      >
        Sweat, Smile <br />
        And Repeat
      </Typography>

      <Typography
        sx={{
          fontSize: '22px',
          lineHeight: '34px',
          mb: 4,
          color: '#5A3A3A',
          maxWidth: '480px',
        }}
      >
        Check out the most effective exercises personalized to your goals and target muscles.
      </Typography>

      <Button
        variant="contained"
        href="#exercises"
        sx={{
          backgroundColor: '#FF2625',
          padding: '12px 26px',
          fontSize: '18px',
          fontWeight: 600,
          textTransform: 'none',
          borderRadius: '6px',
          boxShadow: '0 8px 20px rgba(255, 38, 37, 0.25)',
          '&:hover': {
            backgroundColor: '#E01B1A',
          },
        }}
      >
        Explore Exercises
      </Button>
    </Box>

    <Typography
      aria-hidden="true"
      sx={{
        fontWeight: 700,
        color: '#FF2625',
        opacity: 0.08,
        display: { lg: 'block', xs: 'none' },
        fontSize: '180px',
        lineHeight: 1,
        mt: '24px',
        userSelect: 'none',
      }}
    >
      Exercise
    </Typography>

    <img
      src={HeroBannerImage}
      alt="Athletic fitness studio training"
      className="hero-banner-img"
      fetchPriority="high"
    />
  </Box>
);

export default HeroBanner;
