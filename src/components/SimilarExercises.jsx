import React from 'react';
import { Box, Typography } from '@mui/material';
import HorizontalScrollbar from './HorizontalScrollbar';
import Loader from './Loader';

const SimilarExercises = ({ targetMuscleExercises, equipmentExercises }) => (
  <Box sx={{ mt: { lg: '72px', xs: '32px' }, p: { xs: '20px', sm: '32px' } }}>
    <Typography
      component="h2"
      sx={{
        fontSize: { lg: '40px', xs: '26px' },
        fontWeight: 700,
        color: '#3A1212',
        mb: '24px',
      }}
    >
      Similar <span style={{ color: '#FF2625' }}>Target Muscle</span> exercises
    </Typography>

    <Box sx={{ position: 'relative', mb: '64px' }}>
      {targetMuscleExercises.length !== 0 ? (
        <HorizontalScrollbar
          data={targetMuscleExercises}
          label="Similar target muscle exercises"
        />
      ) : (
        <Loader />
      )}
    </Box>

    <Typography
      component="h2"
      sx={{
        fontSize: { lg: '40px', xs: '26px' },
        fontWeight: 700,
        color: '#3A1212',
        mb: '24px',
      }}
    >
      Similar <span style={{ color: '#FF2625' }}>Equipment</span> exercises
    </Typography>

    <Box sx={{ position: 'relative' }}>
      {equipmentExercises.length !== 0 ? (
        <HorizontalScrollbar
          data={equipmentExercises}
          label="Similar equipment exercises"
        />
      ) : (
        <Loader />
      )}
    </Box>
  </Box>
);

export default SimilarExercises;
