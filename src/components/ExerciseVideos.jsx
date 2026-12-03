import React from 'react';
import { Box, Typography } from '@mui/material';
import Loader from './Loader';

const VideoFallbackThumbnail = ({ title, lengthText = '05:00', accent = '#FF2625' }) => (
  <svg
    viewBox="0 0 360 202"
    width="100%"
    height="100%"
    aria-hidden="true"
    style={{ display: 'block' }}
  >
    <defs>
      <linearGradient id="vid-bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#261010" />
        <stop offset="100%" stopColor={accent} stopOpacity="0.85" />
      </linearGradient>
    </defs>
    <rect width="360" height="202" fill="url(#vid-bg)" />
    <circle cx="180" cy="96" r="30" fill="#FFFFFF" fillOpacity="0.95" />
    <polygon points="172,82 172,110 198,96" fill="#FF2625" />
    <rect x="292" y="168" width="54" height="22" rx="6" fill="rgba(0,0,0,0.75)" />
    <text
      x="319"
      y="183"
      textAnchor="middle"
      fill="#FFFFFF"
      fontSize="12"
      fontWeight="700"
      fontFamily="Josefin Sans, sans-serif"
    >
      {lengthText}
    </text>
    <text
      x="18"
      y="184"
      fill="#FFE8E8"
      fontSize="11"
      fontWeight="600"
      fontFamily="Josefin Sans, sans-serif"
    >
      {title.slice(0, 38)}
    </text>
  </svg>
);

const ExerciseVideos = ({ exerciseVideos, name }) => {
  if (!exerciseVideos) return <Loader />;

  return (
    <Box sx={{ mt: { lg: '96px', xs: '48px' }, p: { xs: '20px', sm: '32px' } }}>
      <Typography
        component="h2"
        sx={{
          fontSize: { lg: '40px', xs: '26px' },
          fontWeight: 700,
          color: '#3A1212',
          mb: '32px',
        }}
      >
        Watch{' '}
        <span style={{ color: '#FF2625', textTransform: 'capitalize' }}>{name}</span> exercise
        videos
      </Typography>

      <div className="exercise-video-grid">
        {exerciseVideos.slice(0, 3).map((item, index) => {
          const video = item.video;
          const href =
            video.externalUrl || `https://www.youtube.com/watch?v=${video.videoId}`;
          const thumbUrl = video.thumbnails?.[0]?.url;

          return (
            <a
              key={video.videoId || index}
              className="exercise-video"
              href={href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="exercise-video-thumb">
                {thumbUrl ? (
                  <img src={thumbUrl} alt={video.title} loading="lazy" />
                ) : (
                  <VideoFallbackThumbnail
                    title={video.title}
                    lengthText={video.lengthText}
                    accent={video.accent}
                  />
                )}
              </div>

              <Box sx={{ px: '6px', pb: '4px' }}>
                <Typography
                  sx={{
                    fontSize: { lg: '20px', xs: '17px' },
                    lineHeight: 1.35,
                    fontWeight: 700,
                    color: '#3A1212',
                    mb: '6px',
                  }}
                >
                  {video.title}
                </Typography>
                <Typography sx={{ fontSize: '14px', color: '#7A5A5A', fontWeight: 500 }}>
                  {video.channelName}
                  {video.viewCountText ? ` • ${video.viewCountText}` : ''}
                </Typography>
              </Box>
            </a>
          );
        })}
      </div>
    </Box>
  );
};

export default ExerciseVideos;
