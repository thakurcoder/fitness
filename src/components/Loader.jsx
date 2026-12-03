import React from 'react';
import { Box, CircularProgress } from '@mui/material';

const Loader = () => (
  <Box
    role="status"
    aria-label="Loading exercises"
    sx={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      width: '100%',
      minHeight: '240px',
    }}
  >
    <CircularProgress sx={{ color: '#FF2625' }} size={44} />
  </Box>
);

export default Loader;
