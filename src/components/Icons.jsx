import React from 'react';

export const LogoIcon = ({ size = 48 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <circle cx="32" cy="32" r="30" fill="#FFF3F4" stroke="#FF2625" strokeWidth="2.5" />
    <path
      d="M15 27V37M19 23V41M45 23V41M49 27V37M19 32H45"
      stroke="#FF2625"
      strokeWidth="4.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="32" cy="32" r="4" fill="#3A1212" />
  </svg>
);

export const LeftArrowIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M15 18L9 12L15 6"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const RightArrowIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M9 18L15 12L9 6"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const BodyPartCategoryIcon = ({ category }) => {
  const key = (category || 'all').toLowerCase();

  return (
    <svg width="46" height="46" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect width="48" height="48" rx="14" fill="#FFF3F4" />
      {key === 'cardio' ? (
        <path
          d="M24 38C24 38 10 29.5 10 19.5C10 15.3 13.3 12 17.4 12C20.1 12 22.5 13.4 24 15.6C25.5 13.4 27.9 12 30.6 12C34.7 12 38 15.3 38 19.5C38 29.5 24 38 24 38Z"
          stroke="#FF2625"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : key === 'chest' || key === 'back' || key === 'shoulders' ? (
        <>
          <path
            d="M14 20C14 15.5 18.5 12 24 12C29.5 12 34 15.5 34 20L31 35H17L14 20Z"
            stroke="#FF2625"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path d="M18 21H30" stroke="#3A1212" strokeWidth="2.4" strokeLinecap="round" />
        </>
      ) : key === 'upper legs' || key === 'lower legs' ? (
        <>
          <path
            d="M18 11L16 26L19 37M30 11L32 26L29 37"
            stroke="#FF2625"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M18 18H30" stroke="#3A1212" strokeWidth="2.5" strokeLinecap="round" />
        </>
      ) : key === 'waist' ? (
        <>
          <rect x="16" y="12" width="16" height="24" rx="4" stroke="#FF2625" strokeWidth="2.6" />
          <path d="M16 20H32M16 28H32M24 12V36" stroke="#3A1212" strokeWidth="2.2" />
        </>
      ) : (
        <path
          d="M10 21V27M14 17V31M34 17V31M38 21V27M14 24H34"
          stroke="#FF2625"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
};

export const BodyPartBadgeIcon = () => (
  <svg width="44" height="44" viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <path
      d="M24 10C26.2 10 28 11.8 28 14C28 16.2 26.2 18 24 18C21.8 18 20 16.2 20 14C20 11.8 21.8 10 24 10ZM15 21H33M19 21V38M29 21V38M15 21L12 31M33 21L36 31"
      stroke="#FF2625"
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const TargetBadgeIcon = () => (
  <svg width="44" height="44" viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <circle cx="24" cy="24" r="14" stroke="#FF2625" strokeWidth="2.8" />
    <circle cx="24" cy="24" r="8" stroke="#3A1212" strokeWidth="2.5" />
    <circle cx="24" cy="24" r="3" fill="#FF2625" />
  </svg>
);

export const EquipmentBadgeIcon = () => (
  <svg width="44" height="44" viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <path
      d="M9 21V27M14 16V32M34 16V32M39 21V27M14 24H34"
      stroke="#FF2625"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
