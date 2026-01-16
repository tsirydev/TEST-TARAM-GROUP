export default function HandDrawnArrow() {
  return (
    <div className="relative w-40 md:w-48 h-32 md:h-40">
      {/* Curved arrow - thicker, more hand-drawn style */}
      <svg
        viewBox="0 0 200 150"
        className="w-full h-full absolute"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Curved arrow path - starts top-left, curves down and right */}
        <path
          d="M 180 10 Q 140 30, 100 50 Q 60 70, 30 90 Q 10 110, 5 125"
          stroke="white"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Arrowhead pointing to text */}
        <path
          d="M 5 125 L 0 118 L 5 112"
          stroke="white"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      
      {/* Handwritten text - positioned near arrow start */}
      <div
        className="absolute top-2 left-4 md:top-4 md:left-6 text-white text-sm md:text-base font-handwritten italic whitespace-nowrap"
        style={{
          transform: "rotate(5deg)",
          fontFamily: '"Comic Sans MS", "Marker Felt", "Kalam", cursive',
          fontWeight: "normal",
        }}
      >
        Un ptit click ?
      </div>
    </div>
  );
}

