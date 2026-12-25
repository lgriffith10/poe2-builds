/**
 * The site logo: a hooded exile with glowing eyes behind an open codex. Plain hex colours, because the
 * share images (lib/og.tsx) cannot read CSS variables. src/app/icon.svg holds the same drawing on a tile.
 */
export function LogoMark({ size, className }: { size: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden>
      <path d="M43 3C27 5 11 18 11 37c0 6 1.5 10 4 13h34c2.5-3 4-7 4-13 0-10-4-17-10-22-2.5-3-2.5-8 0-12z" fill="#ea6a57"/>
      <path d="M43 3c-4 5-5 9-3 13 6 6 8 13 8 21 0 6-1 10-3 13h4c2.5-3 4-7 4-13 0-10-4-17-10-22-2.5-3-2.5-8 0-12z" fill="#b9463c"/>
      <path d="M32 19c-9 5-14 11-14 19 0 5 2 9 5 12h18c3-3 5-7 5-12 0-8-5-14-14-19z" fill="#11151a"/>
      <path d="M22.5 33.5c4 0 6.5 1.8 7 5.5-4 .8-7-1.2-7-5.5zM41.5 33.5c-4 0-6.5 1.8-7 5.5 4 .8 7-1.2 7-5.5z" fill="#ffe3a6" stroke="#ffe3a6" strokeWidth="1.4" strokeLinejoin="round"/>
      <path d="M32 49.5C26 45 16 44 5 46v13c11-2 21-1 27 3 6-4 16-5 27-3V46c-11-2-21-1-27 3.5z" fill="#ffe3a6" stroke="#11151a" strokeWidth="2.5" strokeLinejoin="round"/>
      <path d="M32 49.5V62" stroke="#11151a" strokeWidth="2.5"/>
    </svg>
  );
}
