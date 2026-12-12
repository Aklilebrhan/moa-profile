interface WorkuLogoProps {
  className?: string;
  showText?: boolean;
  inverted?: boolean;
}

export function WorkuLogo({
  className = 'h-11 w-auto',
  showText = true,
  inverted = false,
}: WorkuLogoProps) {
  const fill = inverted ? '#9DF01B' : '#0B5D27';
  const textFill = inverted ? '#FFFFFF' : '#0B5D27';

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={showText ? '0 0 160 128' : '0 0 116 96'}
      fill="none"
      className={className}
      role="img"
      aria-label="Worku PLC Logo"
    >
      {showText ? (
        <>
          {/* Monogram centered at top */}
          <g transform="translate(22, 2)" fill={fill}>
            <path d="M16 12C23 12 27 18 27 26V72C27 80 22 84 16 84V12Z" />
            <path d="M49 38L71 84H59.5L49 61L38.5 84H27L49 38Z" />
            <path d="M42 10H75C93 10 103 20 103 33C103 46 93 55 75 55V74H64V33C70 33 74 37 74 43C84 43 90 39 90 33C90 26 84 22 75 22H49L42 10Z" />
          </g>

          {/* WORKU wordmark */}
          <text
            x="80"
            y="106"
            textAnchor="middle"
            fill={textFill}
            fontFamily="'Plus Jakarta Sans', 'Inter', sans-serif"
            fontWeight="800"
            fontSize="23"
            letterSpacing="2.5"
          >
            WORKU
          </text>

          {/* Horizontal rules + P L C */}
          <line x1="12" y1="120" x2="54" y2="120" stroke={fill} strokeWidth="1.8" strokeLinecap="round" />
          <text
            x="80"
            y="123.5"
            textAnchor="middle"
            fill={textFill}
            fontFamily="'Plus Jakarta Sans', 'Inter', sans-serif"
            fontWeight="700"
            fontSize="10"
            letterSpacing="3.5"
          >
            PLC
          </text>
          <line x1="106" y1="120" x2="148" y2="120" stroke={fill} strokeWidth="1.8" strokeLinecap="round" />
        </>
      ) : (
        <g fill={fill}>
          <path d="M16 12C23 12 27 18 27 26V72C27 80 22 84 16 84V12Z" />
          <path d="M49 38L71 84H59.5L49 61L38.5 84H27L49 38Z" />
          <path d="M42 10H75C93 10 103 20 103 33C103 46 93 55 75 55V74H64V33C70 33 74 37 74 43C84 43 90 39 90 33C90 26 84 22 75 22H49L42 10Z" />
        </g>
      )}
    </svg>
  );
}
