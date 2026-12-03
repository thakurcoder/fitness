import React, { useEffect, useState } from 'react';
import { Box, Button, Stack, TextField, Typography, Chip } from '@mui/material';
import HorizontalScrollbar from './HorizontalScrollbar';
import { fetchBodyParts, fetchExercises, hasRapidApiKey } from '../utils/fetchData';

const SearchExercises = ({ setExercises, bodyPart, setBodyPart, setSearchQuery }) => {
  const [search, setSearch] = useState('');
  const [bodyParts, setBodyParts] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    let active = true;
    const loadCategories = async () => {
      const categories = await fetchBodyParts();
      if (active) {
        setBodyParts(categories);
      }
    };
    loadCategories();
    return () => {
      active = false;
    };
  }, []);

  const performSearch = async (rawQuery) => {
    const query = rawQuery.trim().toLowerCase();
    setIsSearching(true);
    try {
      const allExercises = await fetchExercises('all');
      if (!query) {
        setSearchQuery('');
        setBodyPart('all');
        setExercises(allExercises);
      } else {
        const filtered = allExercises.filter(
          (item) =>
            item.name.toLowerCase().includes(query) ||
            item.target.toLowerCase().includes(query) ||
            item.equipment.toLowerCase().includes(query) ||
            item.bodyPart.toLowerCase().includes(query)
        );
        setBodyPart('all');
        setSearchQuery(rawQuery.trim());
        setExercises(filtered);
      }

      const target = document.getElementById('exercises');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } finally {
      setIsSearching(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    performSearch(search);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      // Prevent premature submit during IME composition (e.g., CJK input)
      if (event.nativeEvent.isComposing || event.keyCode === 229) {
        event.preventDefault();
      }
    }
  };

  return (
    <Stack
      sx={{
        alignItems: 'center',
        justifyContent: 'center',
        mt: '48px',
        p: '24px',
      }}
    >
      <Typography
        component="h2"
        sx={{
          fontWeight: 700,
          fontSize: { lg: '44px', xs: '30px' },
          mb: '24px',
          textAlign: 'center',
          color: '#3A1212',
        }}
      >
        Awesome Exercises You <br /> Should Know
      </Typography>

      <Chip
        size="small"
        label={
          hasRapidApiKey()
            ? 'Connected to Live RapidAPI ExerciseDB'
            : 'Curated Library Active • Optional VITE_RAPID_API_KEY in .env for 1,300+ live exercises'
        }
        sx={{
          mb: '28px',
          bgcolor: '#FFF3F4',
          color: '#3A1212',
          border: '1px solid #FAD9DA',
          fontWeight: 500,
          height: 'auto',
          py: '4px',
          '& .MuiChip-label': { whiteSpace: 'normal', textAlign: 'center' },
        }}
      />

      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          position: 'relative',
          mb: '56px',
          width: { lg: '1000px', md: '720px', xs: '100%' },
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          gap: { xs: '12px', sm: 0 },
        }}
      >
        <label htmlFor="exercise-search-input" className="visually-hidden">
          Search exercises by name, muscle, or equipment
        </label>
        <TextField
          id="exercise-search-input"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search Exercises (e.g. squat, chest, dumbbell)..."
          type="search"
          fullWidth
          sx={{
            input: {
              fontWeight: 600,
              fontSize: '18px',
              paddingBlock: '16px',
            },
            backgroundColor: '#fff',
            '& .MuiOutlinedInput-root': {
              borderRadius: { xs: '8px', sm: '8px 0 0 8px' },
              height: '60px',
            },
          }}
        />
        <Button
          type="submit"
          className="search-btn"
          disabled={isSearching}
          sx={{
            textTransform: 'none',
            width: { lg: '175px', sm: '140px', xs: '100%' },
            fontSize: { lg: '20px', xs: '18px' },
            fontWeight: 600,
            height: '60px',
            borderRadius: { xs: '8px', sm: '0 8px 8px 0' },
            flexShrink: 0,
          }}
        >
          {isSearching ? 'Searching...' : 'Search'}
        </Button>
      </Box>

      <Box sx={{ position: 'relative', width: '100%', p: { xs: '0px', sm: '12px' } }}>
        <HorizontalScrollbar
          data={bodyParts}
          bodyParts
          setBodyPart={(nextPart) => {
            setSearchQuery('');
            setSearch('');
            setBodyPart(nextPart);
          }}
          bodyPart={bodyPart}
          label="Body part categories"
        />
      </Box>
    </Stack>
  );
};

export default SearchExercises;
