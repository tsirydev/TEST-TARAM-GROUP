export default function Logo() {
  return (
    <div className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 relative flex items-center justify-center">
      {/* Magnifying glass frame */}
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Circular frame - dark gray */}
        <circle
          cx="40"
          cy="40"
          r="25"
          stroke="#666666"
          strokeWidth="5"
          fill="none"
        />
        {/* Handle - dark gray, diagonal */}
        <line
          x1="60"
          y1="60"
          x2="75"
          y2="75"
          stroke="#666666"
          strokeWidth="5"
          strokeLinecap="round"
        />
        {/* Light green circle inside (lens) */}
        <circle cx="40" cy="40" r="25" fill="#00FFA3" />
        {/* Not equal symbol - dark gray */}
        <g stroke="#666666" strokeWidth="4" strokeLinecap="round">
          <line x1="28" y1="33" x2="52" y2="33" />
          <line x1="28" y1="47" x2="52" y2="47" />
          <line x1="30" y1="30" x2="50" y2="50" />
        </g>
      </svg>
    </div>
  );
}

