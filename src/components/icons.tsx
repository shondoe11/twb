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

//^ glyph paths in this file are based on open-source lucide set (lucide.dev, isc licence)

//& wheelchair user - wheelchair access tag (popup) & chip (list)
export const WheelchairIcon = () => (
  <Icon>
    <circle cx="16" cy="4" r="1" />
    <path d="m18 19 1-7-6 1" />
    <path d="m5 8 3-3 5.5 3-2.36 3.5" />
    <path d="M4.24 14.5a5 5 0 0 0 6.88 6" />
    <path d="M13.76 17.5a5 5 0 0 0-6.88-6" />
  </Icon>
);

//& baby face - baby changing tag (popup) & chip (list)
export const BabyIcon = () => (
  <Icon>
    <path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5" />
    <path d="M15 12h.01" />
    <path d="M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1" />
    <path d="M9 12h.01" />
  </Icon>
);

//& pencil - community remarks edit button
export const PencilIcon = () => (
  <Icon>
    <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
    <path d="m15 5 4 4" />
  </Icon>
);
