import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-black flex flex-col items-center justify-center px-4 py-8 md:py-16">
      {/* Header - Search Bar / CTA Element */}
      <div className="w-full max-w-4xl mb-8 md:mb-12">
        <div className="relative mx-auto max-w-2xl">
          <div className="bg-white border-2 border-accent rounded-2xl px-4 md:px-6 py-4 md:py-5 flex items-center gap-3 md:gap-4 shadow-[0_0_20px_rgba(78,205,196,0.3)]">
            {/* Magnifying Glass Icon with Hashtag */}
            <div className="flex-shrink-0">
              <svg
                width="32"
                height="32"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6 md:w-8 md:h-8"
              >
                <circle
                  cx="14"
                  cy="14"
                  r="8"
                  stroke="#4ECDC4"
                  strokeWidth="2"
                  fill="none"
                />
                <line
                  x1="20"
                  y1="20"
                  x2="26"
                  y2="26"
                  stroke="#4ECDC4"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <text
                  x="14"
                  y="18"
                  fontSize="10"
                  fill="#4ECDC4"
                  textAnchor="middle"
                  fontWeight="bold"
                >
                  #
                </text>
              </svg>
            </div>
            {/* Text */}
            <h1 className="text-black font-bold text-sm md:text-base lg:text-lg uppercase tracking-tight">
              CRÉER UN SITE WEB{" "}
              <span className="underline">VRAIMENT UNIQUE</span>
            </h1>
          </div>
        </div>
      </div>

      {/* Main Headline */}
      <div className="w-full max-w-5xl mb-6 md:mb-8 text-center">
        <h2 className="text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight md:leading-tight">
          <span className="text-white">Votre site doit</span>{" "}
          <span className="text-accent">donner envie de</span>
          <br />
          <span className="text-accent">rester,</span>{" "}
          <span className="text-white">pas de revenir en</span>
          <br />
          <span className="text-accent">arrière.</span>
        </h2>
      </div>

      {/* Descriptive Paragraph */}
      <div className="w-full max-w-3xl mb-8 md:mb-12 text-center">
        <p className="text-base md:text-lg lg:text-xl text-white leading-relaxed">
          Design moderne, SEO solide, Suivi complet :
          <br />
          on construit un site qui retient vos visiteurs et vous apporte des
          résultats.
        </p>
      </div>

      {/* Call-to-Action Buttons */}
      <div className="w-full max-w-2xl mb-8 md:mb-16">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6 relative pb-12 sm:pb-16">
          {/* Left Button - Prendre RDV */}
          <div className="relative">
            <button className="bg-accent hover:bg-accent-dark text-white font-bold uppercase px-6 md:px-8 py-3 md:py-4 rounded-xl md:rounded-2xl flex items-center gap-2 md:gap-3 transition-colors duration-200 shadow-lg hover:shadow-xl hover:shadow-accent/50 text-sm md:text-base">
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5"
              >
                <rect
                  x="3"
                  y="4"
                  width="14"
                  height="12"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="2"
                  fill="none"
                />
                <line
                  x1="3"
                  y1="8"
                  x2="17"
                  y2="8"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <line
                  x1="7"
                  y1="2"
                  x2="7"
                  y2="6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <line
                  x1="13"
                  y1="2"
                  x2="13"
                  y2="6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              Prendre RDV
            </button>
            {/* Hand-drawn "Un ptit click ?" Element - positioned below and to the left of the button */}
            <div className="absolute -bottom-8 sm:-bottom-10 -left-4 sm:-left-6">
              <div className="relative w-28 md:w-36 h-auto">
                <Image
                  src="/images/un-ptit-click.png"
                  alt="Un ptit click ?"
                  width={144}
                  height={72}
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Right Button - Découvrir nos projets */}
          <button className="border-2 border-accent text-white font-bold uppercase px-6 md:px-8 py-3 md:py-4 rounded-xl md:rounded-2xl flex items-center gap-2 md:gap-3 hover:bg-accent/10 transition-colors duration-200 text-sm md:text-base">
            Découvrir nos projets
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
            >
              <path
                d="M10 4V16M10 16L4 10M10 16L16 10"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </main>
  );
}
