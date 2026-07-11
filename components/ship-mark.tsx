// Small brand emblem: a caravel silhouette with a cross on the mainsail —
// echoes the real Santa Maria (Vodice) logo, redrawn simply for the web.
export function ShipMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <path d="M24 4v22" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path
        d="M24 6c6.5 1.4 10 6.6 10.5 12.4H24V6Z"
        fill="currentColor"
        opacity="0.92"
      />
      <path d="M28.4 12.2v8.2M20.6 12.2v8.2" stroke="var(--background)" strokeWidth="1.1" />
      <path
        d="M13.5 18.6c3-1 7-1.6 10.5-1.6s7.5.6 10.5 1.6L24 21.2 13.5 18.6Z"
        fill="currentColor"
        opacity="0.55"
      />
      <path
        d="M6 27c3.6 1.6 8.2 2.4 18 2.4s14.4-.8 18-2.4l-3.4 9.4c-.4 1-1.3 1.7-2.4 1.7H11.8c-1.1 0-2-0.7-2.4-1.7L6 27Z"
        fill="currentColor"
      />
      <path d="M11 29.5h26" stroke="var(--background)" strokeWidth="1" opacity="0.5" />
    </svg>
  );
}
