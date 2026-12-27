// The outline follows the photo in its original 1024 × 1536 coordinate system.
const Portrait = ({ label }: { label: string }) => (
  <svg
    className="portrait"
    viewBox="0 0 560 500"
    role="img"
    aria-label={label}
  >
    <defs>
      <clipPath id="silhouette">
        <path d="
          M193 590 Q208 497 246 414 Q264 394 285 386
          Q318 369 344 358 Q352 355 359 346 Q365 339 376 336
          Q379 317 375 290 Q368 278 367 263
          Q358 266 356 252 Q348 241 349 220 Q350 215 355 217
          Q348 209 348 189 L346 176 Q349 179 347 170
          Q346 164 348 161 L346 156 L351 159
          Q348 151 353 143 L356 145 Q359 135 368 129
          Q373 125 374 119 L376 123 Q379 116 389 115
          L386 113 Q396 114 408 109 L407 111
          Q417 108 427 109 L423 106 Q430 108 434 108
          L433 106 Q440 110 446 110 Q452 116 466 121
          Q486 135 489 152 L491 153 Q500 174 500 196
          Q502 202 498 216 Q506 218 500 235 Q497 256 487 254
          Q488 271 483 286 L483 326 Q483 332 490 336
          Q504 338 516 352 Q556 375 592 394
          Q613 404 622 431 Q652 495 664 590Z"
        />
      </clipPath>
      <clipPath id="bust">
        <path d="M70 0H510V270a220 220 0 0 1-440 0Z" />
      </clipPath>
      <pattern id="dots" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
        <circle cx="2" cy="2" r="1" fill="#063c39" />
      </pattern>
      <linearGradient id="fade" x2="0.35" y2="0.95">
        <stop offset="0.28" stopColor="white" stopOpacity="0" />
        <stop offset="1" stopColor="white" stopOpacity="0.7" />
      </linearGradient>
      <mask id="shading">
        <circle cx="290" cy="270" r="220" fill="url(#fade)" />
      </mask>
    </defs>

    <circle cx="290" cy="270" r="220" fill="var(--brand)" />
    <circle cx="290" cy="270" r="220" fill="url(#dots)" mask="url(#shading)" />
    <g clipPath="url(#bust)">
      <image
        href="/thomas.jpg"
        width="1024"
        height="1536"
        transform="translate(-146 -92) scale(1.025)"
        clipPath="url(#silhouette)"
      />
    </g>

    <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <path strokeWidth="6" d="m391 53 13-38m6 51 35-31m-21 51 36-9" />
      <path strokeWidth="3.5" d="M5 160C37 143 96 87 69 75c-22-10-35 57 29 43q22-5 54-39m-31 6 34-10-6 33" />
    </g>
  </svg>
);

export default Portrait;
