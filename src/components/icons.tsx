import type { ReactNode } from 'react';

//* small stroke icons fr pin popup actions - same 24-grid / 2px round stroke as the header icons (theme toggle, feedback), sized to sit beside text-xs labels & inherit their color
const Icon = ({ children }: { children: ReactNode }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="shrink-0"
  >
    {children}
  </svg>
);

//& nav arrow - 'take me there'
export const DirectionsIcon = () => (
  <Icon>
    <path d="M3 11 22 2l-9 19-2-8-8-2Z" />
  </Icon>
);

//& 3 connected nodes - cross-platform share glyph
export const ShareIcon = () => (
  <Icon>
    <circle cx="18" cy="5" r="3" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" />
  </Icon>
);

//& show tick while 'link copied' confirm is up
export const CheckIcon = () => (
  <Icon>
    <path d="M20 6 9 17l-5-5" />
  </Icon>
);
