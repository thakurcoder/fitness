import React, { useState } from 'react';
import { Box } from '@mui/material';
import HeroBanner from '../components/HeroBanner';
import SearchExercises from '../components/SearchExercises';
import Exercises from '../components/Exercises';

const Home = () => {
  const [exercises, setExercises] = useState([]);
  const [bodyPart, setBodyPart] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const handleBodyPartChange = (nextPart) => {
    setBodyPart(nextPart);
    setCurrentPage(1);
  };

  const handleSearchQueryChange = (nextQuery) => {
    setSearchQuery(nextQuery);
    setCurrentPage(1);
  };

  return (
    <Box>
      <HeroBanner />
      <SearchExercises
        setExercises={setExercises}
        bodyPart={bodyPart}
        setBodyPart={handleBodyPartChange}
        setSearchQuery={handleSearchQueryChange}
      />
      <Exercises
        exercises={exercises}
        setExercises={setExercises}
        bodyPart={bodyPart}
        setBodyPart={handleBodyPartChange}
        searchQuery={searchQuery}
        setSearchQuery={handleSearchQueryChange}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </Box>
  );
};

export default Home;
