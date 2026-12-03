import React from 'react';
import { Link } from 'react-router-dom';
import { Box, Button, Chip, Stack, Typography } from '@mui/material';
import ExerciseIllustration from './ExerciseIllustration';
import { BodyPartBadgeIcon, EquipmentBadgeIcon, TargetBadgeIcon } from './Icons';

const Detail = ({ exerciseDetail }) => {
  const { bodyPart, name, target, equipment, instructions = [], secondaryMuscles = [] } =
    exerciseDetail;

  const extraDetail = [
    {
      icon: <BodyPartBadgeIcon />,
      label: 'Body Part',
      name: bodyPart,
    },
    {
      icon: <TargetBadgeIcon />,
      label: 'Target Muscle',
      name: target,
    },
    {
      icon: <EquipmentBadgeIcon />,
      label: 'Equipment',
      name: equipment,
    },
  ];

  return (
    <Box sx={{ p: { xs: '20px', sm: '32px' } }}>
      <Box sx={{ mb: '24px' }}>
        <Button
          component={Link}
          to="/"
          variant="text"
          sx={{
            color: '#3A1212',
            fontWeight: 600,
            textTransform: 'none',
            fontSize: '16px',
            '&:hover': { color: '#FF2625', backgroundColor: '#FFF3F4' },
          }}
        >
          &larr; Back to all exercises
        </Button>
      </Box>

      <Box
        sx={{
          display: 'flex',
          gap: { xs: '36px', md: '48px', lg: '60px' },
          flexDirection: { xs: 'column', md: 'row' },
          alignItems: { xs: 'center', md: 'flex-start' },
        }}
      >
        <div className="detail-image-frame">
          <ExerciseIllustration exercise={exerciseDetail} loading="eager" />
        </div>

        <Stack sx={{ gap: { lg: '28px', xs: '20px' }, flex: 1, minWidth: 0, maxWidth: '620px', width: '100%' }}>
          <Typography
            component="h1"
            sx={{
              fontSize: { lg: '54px', xs: '32px' },
              lineHeight: 1.15,
              fontWeight: 700,
              textTransform: 'capitalize',
              color: '#3A1212',
            }}
          >
            {name}
          </Typography>

          <Typography sx={{ fontSize: { lg: '20px', xs: '17px' }, color: '#4F3C3C' }}>
            Exercises keep you strong.{' '}
            <Box component="span" sx={{ textTransform: 'capitalize', fontWeight: 700 }}>
              {name}
            </Box>{' '}
            is one of the best exercises to target your <strong>{target}</strong>. It helps build
            functional strength, endurance, and better movement control.
          </Typography>

          {secondaryMuscles.length > 0 && (
            <Stack direction="row" sx={{ flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
              <Typography sx={{ fontSize: '15px', fontWeight: 700, color: '#3A1212', mr: '4px' }}>
                Secondary muscles:
              </Typography>
              {secondaryMuscles.map((muscle) => (
                <Chip
                  key={muscle}
                  label={muscle}
                  size="small"
                  sx={{
                    bgcolor: '#FFF3F4',
                    color: '#3A1212',
                    border: '1px solid #FAD9DA',
                    textTransform: 'capitalize',
                    fontWeight: 600,
                  }}
                />
              ))}
            </Stack>
          )}

          <Stack sx={{ gap: '18px', mt: '4px' }}>
            {extraDetail.map((item) => (
              <Stack key={item.label} direction="row" sx={{ gap: '20px', alignItems: 'center' }}>
                <Box
                  sx={{
                    background: '#FFF2DB',
                    borderRadius: '50%',
                    width: '84px',
                    height: '84px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    border: '1px solid #F7E1B5',
                  }}
                >
                  {item.icon}
                </Box>
                <Box>
                  <Typography
                    sx={{
                      fontSize: '13px',
                      fontWeight: 700,
                      color: '#7A5A5A',
                      textTransform: 'uppercase',
                    }}
                  >
                    {item.label}
                  </Typography>
                  <Typography
                    sx={{
                      textTransform: 'capitalize',
                      fontSize: { lg: '26px', xs: '20px' },
                      fontWeight: 700,
                      color: '#3A1212',
                    }}
                  >
                    {item.name}
                  </Typography>
                </Box>
              </Stack>
            ))}
          </Stack>

          {instructions.length > 0 && (
            <Box
              sx={{
                mt: '8px',
                p: '24px',
                bgcolor: '#FFFFFF',
                borderRadius: '16px',
                border: '1px solid #F4E4E4',
              }}
            >
              <Typography
                component="h2"
                sx={{ fontSize: '22px', fontWeight: 700, color: '#3A1212', mb: '12px' }}
              >
                Step-by-Step Form Guide
              </Typography>
              <Box
                component="ol"
                sx={{
                  pl: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                  color: '#4F3C3C',
                  fontSize: '16px',
                }}
              >
                {instructions.map((step, idx) => (
                  <li key={idx}>{step}</li>
                ))}
              </Box>
            </Box>
          )}
        </Stack>
      </Box>
    </Box>
  );
};

export default Detail;
