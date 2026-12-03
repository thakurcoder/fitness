import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Box } from '@mui/material';
import BodyPart from './BodyPart';
import ExerciseCard from './ExerciseCard';
import { LeftArrowIcon, RightArrowIcon } from './Icons';

const HorizontalScrollbar = ({ data, bodyParts, setBodyPart, bodyPart, label = 'Items' }) => {
  const trackRef = useRef(null);
  const prevBtnRef = useRef(null);
  const nextBtnRef = useRef(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const [statusMessage, setStatusMessage] = useState('');
  const userInteractedRef = useRef(false);

  const syncScrollControls = useCallback((announce = false) => {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const atStart = track.scrollLeft <= 4;
    const atEnd = track.scrollLeft >= maxScroll - 4;

    // Redirect focus if the currently focused button becomes disabled
    if (atStart && document.activeElement === prevBtnRef.current && !atEnd) {
      nextBtnRef.current?.focus();
    } else if (atEnd && document.activeElement === nextBtnRef.current && !atStart) {
      prevBtnRef.current?.focus();
    }

    setCanScrollPrev(!atStart);
    setCanScrollNext(!atEnd);

    if (announce && userInteractedRef.current && data.length > 0) {
      const children = Array.from(track.children);
      let nearestIndex = 0;
      let smallestDist = Infinity;
      children.forEach((child, idx) => {
        const dist = Math.abs(child.offsetLeft - track.scrollLeft);
        if (dist < smallestDist) {
          smallestDist = dist;
          nearestIndex = idx;
        }
      });
      setStatusMessage(`Item ${nearestIndex + 1} of ${data.length}`);
    }
  }, [data.length]);

  useEffect(() => {
    syncScrollControls(false);
    const track = trackRef.current;
    if (!track) return undefined;

    let debounceTimer = null;
    const hasScrollEnd = 'onscrollend' in window;

    const handleSettle = () => syncScrollControls(true);
    const handleScroll = () => {
      if (!hasScrollEnd) {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(handleSettle, 120);
      }
    };

    const resizeObserver = new ResizeObserver(() => syncScrollControls(false));
    resizeObserver.observe(track);

    track.addEventListener('scroll', handleScroll, { passive: true });
    if (hasScrollEnd) {
      track.addEventListener('scrollend', handleSettle);
    }

    return () => {
      clearTimeout(debounceTimer);
      resizeObserver.disconnect();
      track.removeEventListener('scroll', handleScroll);
      if (hasScrollEnd) {
        track.removeEventListener('scrollend', handleSettle);
      }
    };
  }, [syncScrollControls, data]);

  const scrollStep = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    userInteractedRef.current = true;
    const firstCard = track.firstElementChild;
    const stepDistance = firstCard ? firstCard.getBoundingClientRect().width + 28 : 300;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    track.scrollBy({
      left: direction * stepDistance * 1.5,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <Box
      component="section"
      className="carousel-section"
      aria-roledescription="carousel"
      aria-label={label}
    >
      <div className="carousel-controls">
        <button
          ref={prevBtnRef}
          type="button"
          className="carousel-arrow-btn"
          aria-label={`Previous ${label.toLowerCase()}`}
          disabled={!canScrollPrev}
          onClick={() => scrollStep(-1)}
        >
          <LeftArrowIcon />
        </button>
        <button
          ref={nextBtnRef}
          type="button"
          className="carousel-arrow-btn"
          aria-label={`Next ${label.toLowerCase()}`}
          disabled={!canScrollNext}
          onClick={() => scrollStep(1)}
        >
          <RightArrowIcon />
        </button>
      </div>

      <div
        ref={trackRef}
        className="carousel-track"
        tabIndex={0}
        role="group"
        aria-label={`${label} list`}
        onPointerDown={() => {
          userInteractedRef.current = true;
        }}
      >
        {data.map((item, index) => {
          const itemKey = typeof item === 'string' ? item : item.id || item.name;
          return (
            <Box
              key={itemKey}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${data.length}`}
              sx={{ display: 'flex' }}
            >
              {bodyParts ? (
                <BodyPart item={item} setBodyPart={setBodyPart} bodyPart={bodyPart} />
              ) : (
                <Box sx={{ width: { xs: '290px', sm: '360px' } }}>
                  <ExerciseCard exercise={item} />
                </Box>
              )}
            </Box>
          );
        })}
      </div>

      <p className="visually-hidden" role="status" aria-live="polite">
        {statusMessage}
      </p>
    </Box>
  );
};

export default HorizontalScrollbar;
