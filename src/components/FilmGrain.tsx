import React from 'react';

export const FilmGrain: React.FC<{ opacity?: number; className?: string }> = ({
  opacity = 0.038,
  className = '',
}) => (
  <div
    aria-hidden="true"
    className={`film-grain pointer-events-none fixed inset-0 z-40 mix-blend-overlay ${className}`}
    style={{ opacity }}
  />
);
