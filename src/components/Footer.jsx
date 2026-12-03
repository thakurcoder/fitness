import React from 'react';
import { Box, Stack, Typography } from '@mui/material';
import { LogoIcon } from './Icons';

const Footer = () => (
  <Box
    component="footer"
    sx={{
      mt: '80px',
      bgcolor: '#FFF3F4',
      borderTop: '1px solid #FAD9DA',
    }}
  >
    <Stack
      sx={{
        gap: '18px',
        alignItems: 'center',
        justifyContent: 'center',
        px: '24px',
        py: '36px',
      }}
    >
      <Stack direction="row" sx={{ alignItems: 'center', gap: '14px' }}>
        <LogoIcon size={40} />
        <Typography
          sx={{
            fontWeight: 700,
            fontSize: '24px',
            color: '#3A1212',
            letterSpacing: '0.02em',
          }}
        >
          GOLD&apos;S GYM
        </Typography>
      </Stack>

      <Typography
        variant="body1"
        sx={{ fontSize: { lg: '20px', xs: '17px' }, textAlign: 'center', color: '#5A3A3A' }}
      >
        Train smarter every day &mdash; Search, learn form, and build your routine.
      </Typography>
    </Stack>
  </Box>
);

export default Footer;
