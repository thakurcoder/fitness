import { BODY_PART_LIST, MOCK_EXERCISES, getMockVideos } from '../data/mockExercises';

const RAPID_API_KEY = import.meta.env.VITE_RAPID_API_KEY?.trim() || '';

export const hasRapidApiKey = () =>
  Boolean(RAPID_API_KEY && RAPID_API_KEY !== 'your_rapidapi_key_here');

export const exerciseOptions = {
  method: 'GET',
  headers: {
    'X-RapidAPI-Key': RAPID_API_KEY,
    'X-RapidAPI-Host': 'exercisedb.p.rapidapi.com',
  },
};

export const youtubeOptions = {
  method: 'GET',
  headers: {
    'X-RapidAPI-Key': RAPID_API_KEY,
    'X-RapidAPI-Host': 'youtube-search-and-download.p.rapidapi.com',
  },
};

/**
 * Normalizes ExerciseDB v1 and v2 payloads into a consistent exercise shape.
 */
export const normalizeExercise = (item) => {
  if (!item || typeof item !== 'object') return null;

  return {
    id: String(item.id || item.exerciseId || ''),
    name: item.name || 'Unnamed Exercise',
    bodyPart: item.bodyPart || item.bodyParts?.[0] || 'general',
    target: item.target || item.targetMuscles?.[0] || 'full body',
    equipment: item.equipment || item.equipments?.[0] || 'body weight',
    gifUrl: item.gifUrl || '',
    secondaryMuscles: Array.isArray(item.secondaryMuscles) ? item.secondaryMuscles : [],
    instructions: Array.isArray(item.instructions) ? item.instructions : [],
  };
};

export const fetchData = async (url, options) => {
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(`API request failed with status ${response.status}`);
  }
  return response.json();
};

export const fetchBodyParts = async () => {
  if (!hasRapidApiKey()) {
    return BODY_PART_LIST;
  }

  try {
    const data = await fetchData(
      'https://exercisedb.p.rapidapi.com/exercises/bodyPartList',
      exerciseOptions
    );
    if (Array.isArray(data) && data.length > 0) {
      return ['all', ...data];
    }
  } catch (error) {
    console.warn('ExerciseDB bodyPartList fallback triggered:', error.message);
  }
  return BODY_PART_LIST;
};

export const fetchExercises = async (bodyPart = 'all') => {
  if (!hasRapidApiKey()) {
    if (bodyPart === 'all') return MOCK_EXERCISES;
    return MOCK_EXERCISES.filter((ex) => ex.bodyPart.toLowerCase() === bodyPart.toLowerCase());
  }

  try {
    const endpoint =
      bodyPart === 'all'
        ? 'https://exercisedb.p.rapidapi.com/exercises?limit=120'
        : `https://exercisedb.p.rapidapi.com/exercises/bodyPart/${encodeURIComponent(bodyPart)}?limit=60`;

    const data = await fetchData(endpoint, exerciseOptions);
    if (Array.isArray(data) && data.length > 0) {
      return data.map(normalizeExercise).filter(Boolean);
    }
  } catch (error) {
    console.warn('ExerciseDB exercises fallback triggered:', error.message);
  }

  if (bodyPart === 'all') return MOCK_EXERCISES;
  return MOCK_EXERCISES.filter((ex) => ex.bodyPart.toLowerCase() === bodyPart.toLowerCase());
};

export const fetchExerciseById = async (id) => {
  const localMatch = MOCK_EXERCISES.find((ex) => ex.id === String(id));

  if (!hasRapidApiKey()) {
    return localMatch || MOCK_EXERCISES[0];
  }

  try {
    const data = await fetchData(
      `https://exercisedb.p.rapidapi.com/exercises/exercise/${encodeURIComponent(id)}`,
      exerciseOptions
    );
    const normalized = normalizeExercise(data);
    if (normalized?.id) return normalized;
  } catch (error) {
    console.warn('ExerciseDB detail fallback triggered:', error.message);
  }

  return localMatch || MOCK_EXERCISES[0];
};

export const fetchSimilarByTarget = async (target) => {
  if (!hasRapidApiKey()) {
    return MOCK_EXERCISES.filter((ex) => ex.target.toLowerCase() === target.toLowerCase());
  }

  try {
    const data = await fetchData(
      `https://exercisedb.p.rapidapi.com/exercises/target/${encodeURIComponent(target)}?limit=20`,
      exerciseOptions
    );
    if (Array.isArray(data) && data.length > 0) {
      return data.map(normalizeExercise).filter(Boolean);
    }
  } catch (error) {
    console.warn('ExerciseDB target fallback triggered:', error.message);
  }

  return MOCK_EXERCISES.filter((ex) => ex.target.toLowerCase() === target.toLowerCase());
};

export const fetchSimilarByEquipment = async (equipment) => {
  if (!hasRapidApiKey()) {
    return MOCK_EXERCISES.filter((ex) => ex.equipment.toLowerCase() === equipment.toLowerCase());
  }

  try {
    const data = await fetchData(
      `https://exercisedb.p.rapidapi.com/exercises/equipment/${encodeURIComponent(equipment)}?limit=20`,
      exerciseOptions
    );
    if (Array.isArray(data) && data.length > 0) {
      return data.map(normalizeExercise).filter(Boolean);
    }
  } catch (error) {
    console.warn('ExerciseDB equipment fallback triggered:', error.message);
  }

  return MOCK_EXERCISES.filter((ex) => ex.equipment.toLowerCase() === equipment.toLowerCase());
};

export const fetchExerciseVideos = async (exerciseName) => {
  if (!hasRapidApiKey()) {
    return getMockVideos(exerciseName);
  }

  try {
    const data = await fetchData(
      `https://youtube-search-and-download.p.rapidapi.com/search?query=${encodeURIComponent(
        `${exerciseName} exercise`
      )}`,
      youtubeOptions
    );
    const contents = Array.isArray(data?.contents) ? data.contents.filter((c) => c.video) : [];
    if (contents.length > 0) {
      return contents.slice(0, 6);
    }
  } catch (error) {
    console.warn('YouTube RapidAPI fallback triggered:', error.message);
  }

  return getMockVideos(exerciseName);
};
