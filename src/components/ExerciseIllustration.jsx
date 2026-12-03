import React, { useState } from 'react';

const MUSCLE_HIGHLIGHT_MAP = {
  chest: { cx: 140, cy: 108, rx: 32, ry: 18 },
  back: { cx: 140, cy: 112, rx: 34, ry: 26 },
  shoulders: { cx: 140, cy: 88, rx: 46, ry: 14 },
  'upper arms': { cx: 182, cy: 118, rx: 14, ry: 22 },
  'lower arms': { cx: 194, cy: 152, rx: 12, ry: 18 },
  waist: { cx: 140, cy: 146, rx: 22, ry: 22 },
  'upper legs': { cx: 140, cy: 196, rx: 30, ry: 28 },
  'lower legs': { cx: 140, cy: 236, rx: 24, ry: 18 },
  cardio: { cx: 140, cy: 108, rx: 22, ry: 22 },
  neck: { cx: 140, cy: 68, rx: 14, ry: 12 },
};

/**
 * Renders the live animated exercise GIF when available from RapidAPI,
 * and gracefully falls back to a bespoke anatomical form SVG illustration
 * so no card or detail view ever displays a broken image.
 */
const ExerciseIllustration = ({ exercise, loading = 'lazy' }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (exercise?.gifUrl && !imgFailed) {
    return (
      <img
        src={exercise.gifUrl}
        alt={exercise.name}
        loading={loading}
        onError={() => setImgFailed(true)}
      />
    );
  }

  const bodyPart = (exercise?.bodyPart || 'chest').toLowerCase();
  const equipment = (exercise?.equipment || 'body weight').toLowerCase();
  const highlight = MUSCLE_HIGHLIGHT_MAP[bodyPart] || MUSCLE_HIGHLIGHT_MAP.chest;
  const isBarbell = equipment.includes('barbell');
  const isDumbbell = equipment.includes('dumbbell') || equipment.includes('kettlebell');
  const isCableOrBand = equipment.includes('cable') || equipment.includes('band') || equipment.includes('rope');

  return (
    <svg
      viewBox="0 0 280 260"
      width="100%"
      height="100%"
      role="img"
      aria-label={`${exercise?.name || 'Exercise'} muscle focus illustration`}
      style={{ maxWidth: '100%', maxHeight: '100%' }}
    >
      <defs>
        <radialGradient id={`glow-${exercise?.id || 'default'}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FF2625" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#FF2625" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Subtle studio floor & grid ring */}
      <ellipse cx="140" cy="244" rx="78" ry="10" fill="#FFF0F0" />
      <circle cx="140" cy="130" r="102" fill="#FFF9F9" stroke="#F6E2E2" strokeWidth="1.5" strokeDasharray="5 5" />

      {/* Target muscle glow */}
      <ellipse
        cx={highlight.cx}
        cy={highlight.cy}
        rx={highlight.rx * 1.45}
        ry={highlight.ry * 1.45}
        fill={`url(#glow-${exercise?.id || 'default'})`}
      />

      {/* Stylized athletic figure */}
      <circle cx="140" cy="48" r="16" fill="#3A1212" />
      {/* Neck */}
      <rect x="134" y="62" width="12" height="14" rx="4" fill="#3A1212" />
      {/* Torso */}
      <path
        d="M104 84C104 78 112 74 140 74C168 74 176 78 176 84L166 158C165 166 156 172 140 172C124 172 115 166 114 158L104 84Z"
        fill="#3A1212"
      />
      {/* Arms */}
      <path
        d="M104 84L82 126L88 164M176 84L198 126L192 164"
        stroke="#3A1212"
        strokeWidth="13"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Legs */}
      <path
        d="M124 166L116 206L114 238M156 166L164 206L166 238"
        stroke="#3A1212"
        strokeWidth="15"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Active muscle highlight zone */}
      <ellipse
        cx={highlight.cx}
        cy={highlight.cy}
        rx={highlight.rx}
        ry={highlight.ry}
        fill="#FF2625"
        fillOpacity="0.88"
        stroke="#FFFFFF"
        strokeWidth="2"
      />
      {bodyPart === 'upper arms' && (
        <ellipse
          cx="98"
          cy="118"
          rx="14"
          ry="22"
          fill="#FF2625"
          fillOpacity="0.88"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
      )}
      {bodyPart === 'lower arms' && (
        <ellipse
          cx="86"
          cy="152"
          rx="12"
          ry="18"
          fill="#FF2625"
          fillOpacity="0.88"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
      )}

      {/* Equipment cue */}
      {isBarbell && (
        <g stroke="#FF2625" strokeLinecap="round">
          <line x1="54" y1="164" x2="226" y2="164" strokeWidth="4.5" />
          <rect x="46" y="150" width="9" height="28" rx="3" fill="#FF2625" />
          <rect x="225" y="150" width="9" height="28" rx="3" fill="#FF2625" />
        </g>
      )}
      {isDumbbell && (
        <g fill="#FF2625">
          <rect x="74" y="159" width="26" height="9" rx="3" />
          <rect x="180" y="159" width="26" height="9" rx="3" />
        </g>
      )}
      {isCableOrBand && (
        <path
          d="M88 164 Q140 190 192 164"
          stroke="#FF2625"
          strokeWidth="3.5"
          strokeDasharray="6 4"
          fill="none"
        />
      )}

      {/* Subtle target badge */}
      <rect x="86" y="10" width="108" height="22" rx="11" fill="#FFF3F4" stroke="#FFD6D6" />
      <text
        x="140"
        y="25"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="700"
        fill="#FF2625"
        fontFamily="Josefin Sans, sans-serif"
        style={{ textTransform: 'uppercase', letterSpacing: '0.06em' }}
      >
        {exercise?.target || bodyPart}
      </text>
    </svg>
  );
};

export default ExerciseIllustration;
