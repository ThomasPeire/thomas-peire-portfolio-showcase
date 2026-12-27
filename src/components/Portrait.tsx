// The outline follows the photo in its original 1279 × 1920 coordinate system.
const Portrait = () => (
  <svg
    className="portrait"
    viewBox="0 0 560 500"
    role="img"
    aria-label="Thomas Peire, smiling"
  >
    <defs>
      <clipPath id="silhouette">
        <path d="
          M324 760 Q326 700 345 622 C356 550 380 520 405 508
          C445 490 483 472 493 464 Q498 456 511 452 L513 418
          Q506 407 504 385 Q494 390 489 367 Q481 333 490 327
          C493 296 482 282 487 256 Q490 241 508 228
          Q515 220 535 215 L532 214 Q542 211 553 212
          Q560 207 572 209 L570 207 Q590 208 606 218
          Q620 216 632 233 Q641 241 643 255 Q651 272 646 321
          Q654 322 652 339 L648 364 Q646 378 638 377
          Q637 396 631 410 L631 452 Q642 453 650 463
          C673 474 706 486 729 495 C774 515 797 562 810 631 L831 760Z"
        />
      </clipPath>
      <clipPath id="bust">
        <path d="M70 0H510V270a220 220 0 0 1-440 0Z" />
      </clipPath>
      <pattern id="dots" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
        <circle cx="2" cy="2" r="1" fill="#471809" />
      </pattern>
      <linearGradient id="fade" x2="0.35" y2="0.95">
        <stop offset="0.28" stopColor="white" stopOpacity="0" />
        <stop offset="1" stopColor="white" stopOpacity="0.7" />
      </linearGradient>
      <mask id="shading">
        <circle cx="290" cy="270" r="220" fill="url(#fade)" />
      </mask>
    </defs>

    <circle cx="290" cy="270" r="220" fill="var(--orange)" />
    <circle cx="290" cy="270" r="220" fill="url(#dots)" mask="url(#shading)" />
    <g clipPath="url(#bust)">
      <image
        href="/lovable-uploads/bf2ba6c5-4aec-4045-a754-d8261266b665.png"
        width="1279"
        height="1920"
        transform="translate(-248 -183) scale(.94)"
        clipPath="url(#silhouette)"
      />
    </g>

    <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <path strokeWidth="6" d="m391 53 13-38m6 51 35-31m-21 51 36-9" />
      <path strokeWidth="3.5" d="M5 160C37 143 96 87 69 75c-22-10-35 57 29 43q22-5 54-39m-31 6 34-10-6 33" />
      <path strokeWidth="4" d="M501 324q2 34 31 39-30 3-34 34-2-29-30-36 29-3 33-37Z" fill="var(--paper)" />
    </g>
    <path d="M531 299q1 18 17 20-15 2-18 17-1-15-16-18 15-2 17-19Z" fill="currentColor" />
  </svg>
);

export default Portrait;
