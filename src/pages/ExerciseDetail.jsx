import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Box } from '@mui/material';
import Detail from '../components/Detail';
import ExerciseVideos from '../components/ExerciseVideos';
import SimilarExercises from '../components/SimilarExercises';
import Loader from '../components/Loader';
import {
  fetchExerciseById,
  fetchExerciseVideos,
  fetchSimilarByEquipment,
  fetchSimilarByTarget,
} from '../utils/fetchData';

const ExerciseDetail = () => {
  const [exerciseDetail, setExerciseDetail] = useState(null);
  const [exerciseVideos, setExerciseVideos] = useState([]);
  const [targetMuscleExercises, setTargetMuscleExercises] = useState([]);
  const [equipmentExercises, setEquipmentExercises] = useState([]);
  const { id } = useParams();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    let active = true;

    const loadDetailPage = async () => {
      setExerciseDetail(null);
      const detail = await fetchExerciseById(id);
      if (!active || !detail) return;
      setExerciseDetail(detail);

      const [videos, targetSimilar, equipmentSimilar] = await Promise.all([
        fetchExerciseVideos(detail.name),
        fetchSimilarByTarget(detail.target),
        fetchSimilarByEquipment(detail.equipment),
      ]);

      if (!active) return;

      const filterSelf = (list) => {
        const others = list.filter((ex) => ex.id !== detail.id);
        return others.length > 0 ? others : list;
      };

      setExerciseVideos(videos);
      setTargetMuscleExercises(filterSelf(targetSimilar));
      setEquipmentExercises(filterSelf(equipmentSimilar));
    };

    loadDetailPage();
    return () => {
      active = false;
    };
  }, [id]);

  if (!exerciseDetail) {
    return (
      <Box sx={{ py: '80px' }}>
        <Loader />
      </Box>
    );
  }

  return (
    <Box sx={{ mt: { lg: '48px', xs: '24px' } }}>
      <Detail exerciseDetail={exerciseDetail} />
      <ExerciseVideos exerciseVideos={exerciseVideos} name={exerciseDetail.name} />
      <SimilarExercises
        targetMuscleExercises={targetMuscleExercises}
        equipmentExercises={equipmentExercises}
      />
    </Box>
  );
};

export default ExerciseDetail;
