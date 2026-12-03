import React from 'react';
import { Link } from 'react-router-dom';
import { Box, Stack, Typography } from '@mui/material';
import ExerciseIllustration from './ExerciseIllustration';

const ExerciseCard = ({ exercise }) => (
  <Link className="exercise-card" to={`/exercise/${exercise.id}`}>
    <div className="exercise-media-frame">
      <ExerciseIllustration exercise={exercise} loading="lazy" />
    </div>

    <Box sx={{ px: '20px', pt: '8px' }}>
      <Stack direction="row" sx={{ gap: '10px', flexWrap: 'wrap', mb: '12px' }}>
        <Box
          component="span"
          sx={{
            px: '14px',
            py: '5px',
            color: '#FFFFFF',
            backgroundColor: '#FF2625',
            fontSize: '13px',
            fontWeight: 600,
            borderRadius: '20px',
            textTransform: 'capitalize',
          }}
        >
          {exercise.bodyPart}
        </Box>
        <Box
          component="span"
          sx={{
            px: '14px',
            py: '5px',
            color: '#3A1212',
            backgroundColor: '#FFE4A3',
            fontSize: '13px',
            fontWeight: 600,
            borderRadius: '20px',
            textTransform: 'capitalize',
          }}
        >
          {exercise.target}
        </Box>
      </Stack>

      <Typography
        sx={{
          color: '#3A1212',
          fontWeight: 700,
          fontSize: { lg: '22px', xs: '19px' },
          lineHeight: 1.3,
          textTransform: 'capitalize',
        }}
      >
        {exercise.name}
      </Typography>

      <Typography
        sx={{
          fontSize: '14px',
          color: '#7A5A5A',
          mt: '6px',
          textTransform: 'capitalize',
        }}
      >
        Equipment: {exercise.equipment}
      </Typography>
    </Box>
  </Link>
);

export default ExerciseCard;
