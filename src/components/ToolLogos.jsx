const marks = {
  'C#': {
    label: 'C#',
    shape: (
      <svg viewBox="0 0 128 128" aria-hidden="true">
        <path
          fill="#9B4F96"
          d="M115.4 30.7L67.1 2.9c-.8-.5-1.9-.7-3.1-.7-1.2 0-2.3.3-3.1.7l-48 27.9c-1.7 1-2.9 3.5-2.9 5.4v55.7c0 1.1.2 2.4 1 3.5l106.8-62c-.6-1.2-1.5-2.1-2.4-2.7z"
        />
        <path
          fill="#68217A"
          d="M10.7 95.3c.5.8 1.2 1.5 1.9 1.9l48.2 27.9c.8.5 1.9.7 3.1.7 1.2 0 2.3-.3 3.1-.7l48-27.9c1.7-1 2.9-3.5 2.9-5.4V36.1c0-.9-.1-1.9-.6-2.8l-106.6 62z"
        />
        <path
          fill="#fff"
          d="M85.3 76.1C81.1 83.5 73.1 88.5 64 88.5c-13.5 0-24.5-11-24.5-24.5s11-24.5 24.5-24.5c9.1 0 17.1 5 21.3 12.5l13-7.5c-6.8-11.9-19.6-20-34.3-20-21.8 0-39.5 17.7-39.5 39.5s17.7 39.5 39.5 39.5c14.6 0 27.4-8 34.2-19.8l-12.9-7.6zM97 66.2l.9-4.3h-4.2v-2.7h4.8l1.2-5.7h2.8l-1.2 5.7h3.8l1.2-5.7h2.8l-1.2 5.7h3.6v2.7h-4.2l-.9 4.3h4.1v2.7h-4.7l-1.2 5.8h-2.8l1.2-5.8h-3.8l-1.2 5.8h-2.8l1.2-5.8H93v-2.7h4zm4.7 0l.9-4.3h-3.8l-.9 4.3h3.8z"
        />
      </svg>
    ),
  },
  Python: {
    label: 'Python',
    shape: (
      <svg viewBox="0 0 128 128" aria-hidden="true">
        <linearGradient id="py-a" x1="70.252" x2="170.659" y1="1237.476" y2="1151.089" gradientTransform="matrix(.563 0 0 -.568 -29.215 707.817)" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#5A9FD4" />
          <stop offset="1" stopColor="#306998" />
        </linearGradient>
        <linearGradient id="py-b" x1="209.474" x2="173.62" y1="1098.811" y2="1149.537" gradientTransform="matrix(.563 0 0 -.568 -29.215 707.817)" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFD43B" />
          <stop offset="1" stopColor="#FFE873" />
        </linearGradient>
        <path
          fill="url(#py-a)"
          d="M63.391 1.988c-4.222.02-8.252.379-11.8 1.007-10.45 1.846-12.346 5.71-12.346 12.837v9.411h24.693v3.137H29.977c-7.176 0-13.46 4.313-15.426 12.521-2.268 9.405-2.368 15.275 0 25.096 1.755 7.311 5.947 12.519 13.124 12.519h8.491V67.234c0-8.151 7.051-15.34 15.426-15.34h24.665c6.866 0 12.346-5.654 12.346-12.548V15.833c0-6.693-5.646-11.72-12.346-12.837-4.244-.706-8.645-1.027-12.866-1.008zM50.037 9.557c2.55 0 4.634 2.117 4.634 4.721 0 2.593-2.083 4.69-4.634 4.69-2.56 0-4.633-2.097-4.633-4.69-.001-2.604 2.073-4.721 4.633-4.721z"
        />
        <path
          fill="url(#py-b)"
          d="M91.682 28.38v10.966c0 8.5-7.208 15.655-15.426 15.655H51.591c-6.756 0-12.346 5.783-12.346 12.549v23.515c0 6.691 5.818 10.628 12.346 12.547 7.816 2.297 15.312 2.713 24.665 0 6.216-1.801 12.346-5.423 12.346-12.547v-9.412H63.938v-3.138h37.012c7.176 0 9.852-5.005 12.348-12.519 2.578-7.735 2.467-15.174 0-25.096-1.774-7.145-5.161-12.521-12.348-12.521h-9.268zM77.809 87.927c2.561 0 4.634 2.097 4.634 4.692 0 2.602-2.074 4.719-4.634 4.719-2.55 0-4.633-2.117-4.633-4.719 0-2.595 2.083-4.692 4.633-4.692z"
        />
      </svg>
    ),
  },
  SQL: {
    label: 'SQL',
    shape: (
      <svg viewBox="0 0 128 128" aria-hidden="true">
        <path
          fill="#00758F"
          d="M64 12C33.1 12 12 20.6 12 32v64c0 11.4 21.1 20 52 20s52-8.6 52-20V32c0-11.4-21.1-20-52-20z"
        />
        <ellipse cx="64" cy="32" rx="44" ry="13" fill="#00A4C4" />
        <path
          fill="none"
          stroke="#fff"
          strokeWidth="5"
          strokeOpacity=".85"
          d="M20 54c0 7.2 19.7 13 44 13s44-5.8 44-13M20 76c0 7.2 19.7 13 44 13s44-5.8 44-13"
        />
      </svg>
    ),
  },
  FastAPI: {
    label: 'FastAPI',
    shape: (
      <svg viewBox="0 0 128 128" aria-hidden="true">
        <circle cx="64" cy="64" r="60" fill="#009688" />
        <path fill="#fff" d="M67.8 20L34 72h26l-3.8 36L94 56H68l-.2-36z" />
      </svg>
    ),
  },
  '.NET Framework': {
    label: '.NET Framework',
    shape: (
      <svg viewBox="0 0 128 128" aria-hidden="true">
        <rect width="120" height="120" x="4" y="4" rx="18" fill="#512BD4" />
        <path
          fill="#fff"
          d="M26 83a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9zm12.5-1V46h6.4l15.4 24.8V46h6.2v36h-6.3L44.7 57.2V82h-6.2zm36.2 0V46h21.5v5.6H81.1v9.4h13.8v5.5H81.1v9.9h15.5V82H74.7zm29.7 0V51.6h-9.8V46h26v5.6h-9.8V82h-6.4z"
        />
      </svg>
    ),
  },
  React: {
    label: 'React',
    shape: (
      <svg viewBox="0 0 128 128" aria-hidden="true">
        <circle cx="64" cy="64" r="11.4" fill="#61DAFB" />
        <g fill="none" stroke="#61DAFB" strokeWidth="5.5">
          <ellipse cx="64" cy="64" rx="56" ry="21.5" />
          <ellipse cx="64" cy="64" rx="56" ry="21.5" transform="rotate(60 64 64)" />
          <ellipse cx="64" cy="64" rx="56" ry="21.5" transform="rotate(120 64 64)" />
        </g>
      </svg>
    ),
  },
}

export function ToolLogo({ name }) {
  const mark = marks[name]
  if (!mark) return null

  return (
    <span className="tool-logo" role="img" aria-label={mark.label} title={mark.label}>
      {mark.shape}
    </span>
  )
}

export default function ToolLogos({ tools }) {
  return (
    <div className="tool-logos" aria-label="Herramientas utilizadas">
      {tools.map((name) => (
        <ToolLogo key={name} name={name} />
      ))}
    </div>
  )
}
