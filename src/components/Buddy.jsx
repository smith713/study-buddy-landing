/**
 * The Study Buddy book from the app icon, redrawn as a vector so it stays sharp at any size.
 * mood: "ready" (default), "happy" (right answer) or "oops" (wrong answer).
 */
export function Buddy({ mood = "ready", className = "" }) {
  return (
    <svg className={`buddy buddy--${mood} ${className}`.trim()} viewBox="0 0 240 200" aria-hidden="true">
      {/* Cover, page edges, pages */}
      <path d="M22 58h196a8 8 0 0 1 8 8v104a8 8 0 0 1-8 8h-76q-14 0-22 10-8-10-22-10H22a8 8 0 0 1-8-8V66a8 8 0 0 1 8-8Z" fill="#1F5FD0" />
      <path d="M28 48h184v116h-66q-18 0-26 14-8-14-26-14H28Z" fill="#8FC4FF" />
      <path d="M38 34q58-2 82 24 24-26 82-24v116q-60-2-82 22-22-24-82-22Z" fill="#fff" />
      <path d="M120 58v26" stroke="#C9DDF5" strokeWidth="5" strokeLinecap="round" />

      {/* Face */}
      <g stroke="#0D1325" strokeWidth="6" strokeLinecap="round" fill="none">
        {mood === "happy" ? (
          <>
            <path d="M70 104q12-16 24 0M146 104q12-16 24 0" />
            <path d="M100 122q20 28 40 0Z" fill="#0D1325" strokeLinejoin="round" />
          </>
        ) : (
          <>
            <path d={mood === "oops" ? "M68 76l22-8M150 68l22 8" : "M68 74q10-10 22-6M150 68q12-4 22 6"} />
            <path d={mood === "oops" ? "M106 132q14-12 28 0" : "M104 126q16 14 32 0"} />
          </>
        )}
      </g>
      {mood !== "happy" && (
        <>
          <ellipse cx="82" cy="101" rx="9" ry="13" fill="#0D1325" />
          <ellipse cx="158" cy="101" rx="9" ry="13" fill="#0D1325" />
          <circle cx="85" cy="96" r="3.5" fill="#fff" />
          <circle cx="161" cy="96" r="3.5" fill="#fff" />
        </>
      )}
      <ellipse cx="62" cy="124" rx="11" ry="7" fill="#BBD6FF" />
      <ellipse cx="178" cy="124" rx="11" ry="7" fill="#BBD6FF" />

      {mood === "happy" && (
        <g>
          <circle cx="204" cy="158" r="27" fill="#5EEAD4" stroke="#fff" strokeWidth="5" />
          <path d="M192 159l9 9 16-19" fill="none" stroke="#0D1325" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
    </svg>
  );
}
