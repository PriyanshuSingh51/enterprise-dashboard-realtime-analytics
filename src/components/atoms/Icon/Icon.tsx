import React from 'react';

interface IconProps {
  name: string;
  size?: number;
}

/**
 * Lightweight icon wrapper. Swap the implementation for
 * an icon library (e.g. Material Icons) as needed.
 */
export const Icon: React.FC<IconProps> = ({ name, size = 20 }) => (
  <span
    role="img"
    aria-label={name}
    style={{ fontSize: size, display: 'inline-block', lineHeight: 1 }}
  >
    {name}
  </span>
);
