export default function ShieldLogo({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M24 3L6 10v13.5C6 34.6 13.6 42.9 24 45c10.4-2.1 18-10.4 18-21.5V10L24 3z"
        fill="url(#cs-grad)"
        stroke="#B7E4FE"
        strokeWidth="1.5"
      />
      <path
        d="M24 9L12 13.6v10.4c0 7.9 5.1 13.9 12 15.8 6.9-1.9 12-7.9 12-15.8V13.6L24 9z"
        fill="#0B1830"
        fillOpacity="0.35"
      />
      <path
        d="M24 15.5l2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4-3.9-3.8 5.4-.8 2.4-4.9z"
        fill="white"
      />
      <path d="M16.5 33.5h15" stroke="#7DD1FD" strokeWidth="2" strokeLinecap="round" />
      <defs>
        <linearGradient id="cs-grad" x1="6" y1="3" x2="42" y2="45" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38BDF8" />
          <stop offset="0.55" stopColor="#2C5391" />
          <stop offset="1" stopColor="#122545" />
        </linearGradient>
      </defs>
    </svg>
  );
}
