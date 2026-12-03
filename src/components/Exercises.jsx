import React, { useEffect, useState } from 'react';
import { Box, Button, Pagination, Stack, Typography } from '@mui/material';
import ExerciseCard from './ExerciseCard';
import Loader from './Loader';
import { fetchExercises } from '../utils/fetchData';

const EXERCISES_PER_PAGE = 9;

const Exercises = ({
  exercises,
  setExercises,
  bodyPart,
  setBodyPart,
  searchQuery,
  setSearchQuery,
  currentPage,
  setCurrentPage,
}) => {
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (searchQuery) {
      return undefined;
    }

    let active = true;
    const loadExercises = async () => {
      setIsLoading(true);
      try {
        const data = await fetchExercises(bodyPart);
        if (active) {
          setExercises(data);
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    };

    loadExercises();
    return () => {
      active = false;
    };
  }, [bodyPart, searchQuery, setExercises]);

  const indexOfLastExercise = currentPage * EXERCISES_PER_PAGE;
  const indexOfFirstExercise = indexOfLastExercise - EXERCISES_PER_PAGE;
  const currentExercises = exercises.slice(indexOfFirstExercise, indexOfLastExercise);
  const totalPages = Math.ceil(exercises.length / EXERCISES_PER_PAGE);

  const paginate = (_event, value) => {
    setCurrentPage(value);
    const target = document.getElementById('exercises');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <Box id="exercises" sx={{ mt: { lg: '72px', xs: '40px' }, p: { xs: '20px', sm: '32px' } }}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        sx={{
          justifyContent: 'space-between',
          alignItems: { xs: 'flex-start', sm: 'center' },
          gap: '16px',
          mb: '36px',
        }}
      >
        <Box>
          <Typography
            component="h2"
            variant="h3"
            sx={{
              fontWeight: 700,
              fontSize: { lg: '40px', xs: '28px' },
              color: '#3A1212',
              textTransform: searchQuery ? 'none' : 'capitalize',
            }}
          >
            {searchQuery
              ? `Results for "${searchQuery}"`
              : bodyPart === 'all'
              ? 'Showing All Exercises'
              : `${bodyPart} Exercises`}
          </Typography>
          <Typography sx={{ color: '#6B4B4B', fontSize: '16px', mt: '4px' }}>
            {exercises.length} {exercises.length === 1 ? 'exercise' : 'exercises'} found
          </Typography>
        </Box>

        {(searchQuery || bodyPart !== 'all') && (
          <Button
            variant="outlined"
            onClick={() => {
              setSearchQuery('');
              setBodyPart('all');
            }}
            sx={{
              color: '#FF2625',
              borderColor: '#FF2625',
              textTransform: 'none',
              fontWeight: 600,
              '&:hover': {
                borderColor: '#E01B1A',
                backgroundColor: '#FFF3F4',
              },
            }}
          >
            Reset Filter
          </Button>
        )}
      </Stack>

      {isLoading ? (
        <Loader />
      ) : exercises.length === 0 ? (
        <Box
          sx={{
            textAlign: 'center',
            py: '64px',
            px: '24px',
            bgcolor: '#FFFFFF',
            borderRadius: '20px',
            border: '1px solid #F4E4E4',
          }}
        >
          <Typography variant="h5" sx={{ fontWeight: 700, color: '#3A1212', mb: '10px' }}>
            No matching exercises found
          </Typography>
          <Typography sx={{ color: '#6B4B4B', mb: '20px' }}>
            Try searching another muscle group, movement, or piece of equipment.
          </Typography>
          <Button
            variant="contained"
            onClick={() => {
              setSearchQuery('');
              setBodyPart('all');
            }}
            sx={{
              bgcolor: '#FF2625',
              textTransform: 'none',
              '&:hover': { bgcolor: '#E01B1A' },
            }}
          >
            Show All Exercises
          </Button>
        </Box>
      ) : (
        <div className="exercises-grid">
          {currentExercises.map((exercise) => (
            <ExerciseCard key={exercise.id} exercise={exercise} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <Stack sx={{ mt: { lg: '72px', xs: '48px' }, alignItems: 'center' }}>
          <Pagination
            color="standard"
            shape="rounded"
            count={totalPages}
            page={currentPage}
            onChange={paginate}
            size="large"
            sx={{
              '& .MuiPaginationItem-root.Mui-selected': {
                backgroundColor: '#FF2625',
                color: '#FFFFFF',
                fontWeight: 700,
              },
            }}
          />
        </Stack>
      )}
    </Box>
  );
};

export default Exercises;
