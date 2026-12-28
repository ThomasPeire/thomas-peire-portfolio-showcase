// The silhouette uses the original 1254 × 1254 coordinates of the portrait.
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
          M164 980 Q185 910 212 840 Q225 803 276 770
          Q295 758 326 745 Q424 701 483 660 Q504 645 518 642
          Q518 608 510 545 Q499 525 492 488
          Q470 492 473 466 C474 449 448 425 447 389 Q446 360 456 360
          Q448 340 449 325 L435 272 L437 258 L432 246 L440 225
          L434 215 L445 219 L442 195 L447 202 L444 182 L451 188
          Q455 161 470 153 L472 145 L488 135 L486 121 L493 128
          Q496 111 513 105 L526 99 L552 97 L546 92 L570 96
          L563 85 L581 92 L578 81 L598 87 L617 88 L627 84
          L639 79 L648 84 L648 75 L663 85 L672 76 L674 83
          Q692 84 704 100 L721 104 L736 120 L741 116 L744 131
          L754 148 L761 145 L761 155 L776 179 L784 181 L788 193
          L794 188 Q817 219 812 259 L817 280 L812 331
          Q823 333 824 365 C828 394 810 418 810 441 Q810 475 788 469
          Q790 507 775 536 Q773 592 781 642 Q804 644 833 665
          Q893 704 1014 756 Q1080 809 1099 845 L1132 980
          V1254 H164Z"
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
        href="/thomas.webp"
        width="1254"
        height="1254"
        transform="translate(29 -19) scale(.41)"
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
