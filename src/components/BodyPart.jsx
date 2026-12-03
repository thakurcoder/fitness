import React from 'react';
import { Typography } from '@mui/material';
import { BodyPartCategoryIcon } from './Icons';

const BodyPart = ({ item, setBodyPart, bodyPart }) => {
  const isSelected = bodyPart === item;

  return (
    <button
      type="button"
      className="bodyPart-card"
      aria-pressed={isSelected}
      onClick={() => {
        setBodyPart(item);
        const target = document.getElementById('exercises');
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }}
    >
      <BodyPartCategoryIcon category={item} />
      <Typography
        sx={{
          fontSize: '22px',
          fontWeight: 700,
          color: isSelected ? '#FF2625' : '#3A1212',
          textTransform: 'capitalize',
        }}
      >
        {item}
      </Typography>
    </button>
  );
};

export default BodyPart;
