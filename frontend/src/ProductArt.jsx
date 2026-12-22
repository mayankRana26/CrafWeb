import { useId } from 'react'
// Decorative, non-interactive illustrations. The admin can supply an image instead.
const colours = [
  ['#281b69', '#8960ff', '#ebcbff'],
  ['#264263', '#f59659', '#ffedac'],
  ['#251435', '#ad486a', '#ffcf84'],
  ['#12353b', '#248873', '#f7e7b9'],
  ['#11285b', '#3188cb', '#a5f3ff'],
]
const schemes = {
  UKYRO: 0,
  'Kridha Tour and Travels': 1,
  'Virasat Hotel': 2,
  'Divine Kalptaru': 3,
  Rentify: 4,
}
function Peaks({ dark, accent }) {
  return (
    <>
      <path
        fill={dark}
        opacity=".52"
        d="M0 182 80 95l30 30L213 35l64 85 65-63 110 98 60-33 105 60v140H0Z"
      />
      <path
        fill={accent}
        opacity=".88"
        d="m167 75 46-40 34 45-29-20-1 20-16-21zm143 13 32-31 56 50-42-25-2 15-17-21z"
      />
      <path
        fill={dark}
        opacity=".72"
        d="M0 137q100 45 172 45t150-28q105-48 278 15v151H0Z"
      />
      <path fill={dark} opacity=".75" d="M0 248q90-57 242-40t358-34v146H0Z" />
    </>
  )
}
function Road({ dark, accent }) {
  const road = 'M480 159C442 182 124 169 263 207S574 227 221 355'
  return (
    <>
      <path d={road} stroke={accent} strokeWidth="39" fill="none" />
      <path d={road} stroke={dark} strokeWidth="34" fill="none" />
      <path
        d={road}
        strokeDasharray="15 14"
        stroke={accent}
        strokeWidth="2.6"
        fill="none"
      />
      <g transform="translate(318,205) rotate(11)">
        <rect fill={accent} width="83" height="33" rx="9" />
        <path d="M10 2 20-15h38L74 2Z" fill={accent} />
        <path fill={dark} d="m18 1 7-12h28L65 1Z" />
        {[17, 66].map((x) => (
          <circle
            key={x}
            cx={x}
            cy="32"
            r="10"
            stroke={accent}
            strokeWidth="3"
            fill={dark}
          />
        ))}
      </g>
      <path
        fill={accent}
        d="M472 151c-5-7-29-32-29-51a29 29 0 1 1 58 0c0 19-24 44-29 51Z"
      />
      <circle cx="472" cy="100" r="12" fill={dark} />
    </>
  )
}
function Temple({ dark, accent }) {
  return (
    <g fill={dark} stroke={accent} strokeWidth="2.5" strokeLinejoin="round">
      <path d="M253 246 267 109h66l14 137z M260 110h80L300 75z M284 89l16-42 16 42z" />
      <path d="M300 50V17l35 10-35 8" fill={accent} />
      {[130, 141, 152, 163].map((y) => (
        <path d={'M268 ' + y + 'h64'} key={y} />
      ))}
      <path d="M198 266v-69l102-49 102 49v69zM180 204l120-65 120 65-120-45z" />
      <path d="M274 266v-38a26 26 0 0 1 52 0v38" fill={accent} />
      {[220, 246, 354, 380].map((x) => (
        <path key={x} d={'M' + x + ' 201v65'} />
      ))}
      {[266, 276, 286, 296].map((y, i) => (
        <path
          key={y}
          d={'M' + (173 - i * 10) + ' ' + y + 'h' + (254 + i * 20)}
        />
      ))}
    </g>
  )
}
function Hotel({ dark, accent }) {
  return (
    <g fill={dark} stroke={accent} strokeWidth="2.4" strokeLinejoin="round">
      <path d="M97 267h406M143 267V136h314v131M131 137l36-38h266l36 38ZM235 267V113l65-48 65 48v154M220 114l80-65 80 65-80-44Z" />
      {[166, 201, 386, 421].flatMap((x) =>
        [154, 194, 232].map((y) => (
          <rect
            key={x + y}
            x={x}
            y={y}
            height="20"
            width="13"
            rx="2"
            fill={accent}
            opacity={x === 201 && y === 194 ? 0.2 : 0.88}
          />
        )),
      )}
      <circle cx="300" cy="114" r="13" />
      <path d="M300 104v11h7M250 266v-74h100v74M242 191h116l-14-26h-88Z" />
      <path d="M276 267v-37a24 24 0 0 1 48 0v37" fill={accent} />
      <path d="M300 206v60" />
    </g>
  )
}
function Lotus({ dark, accent }) {
  return (
    <g fill={dark} stroke={accent} strokeWidth="3">
      {[-74, 74, -45, 45, -22, 22, 0].map((r, i) => (
        <path
          key={i}
          transform={'rotate(' + r + ' 300 238)'}
          d="M300 238Q214 164 300 52Q386 164 300 238Z"
          opacity=".9"
        />
      ))}
      {[252, 264, 276, 288].map((y, i) => (
        <path
          key={i}
          d={'M' + (182 + i * 24) + ' ' + y + 'h' + (236 - i * 48)}
          opacity={1 - i * 0.17}
        />
      ))}
    </g>
  )
}
function Parcel({ dark, accent }) {
  return (
    <g fill={dark} stroke={accent} strokeWidth="2.4" strokeLinejoin="round">
      {[
        [300, 52],
        [217, 158],
        [383, 158],
      ].map(([x, y]) => (
        <g key={x} transform={'translate(' + x + ' ' + y + ')'}>
          <path d="M0 0 70 32v72L0 136l-70-32V32Z" />
          <path d="m-70 32 70 33 70-33M0 65v71" />
          <path fill={accent} d="M-42 19 27 52v22l15-7V45L-27 12Z" />
          <path d="m-55 82 24 11m-24-1 13 6" />
        </g>
      ))}
    </g>
  )
}
export function ProductArt({ name }) {
  const i = Object.hasOwn(schemes, name) ? schemes[name] : 4
  const [dark, mid, accent] = colours[i],
    Scene = [Road, Temple, Hotel, Lotus, Parcel][i]
  const id = 'colour-' + useId().replace(/[^a-z0-9]/gi, '')
  return (
    <svg
      viewBox="0 0 600 320"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="landscape"
    >
      <defs>
        <linearGradient id={id} x2="0" y2="1">
          <stop stopColor={dark} />
          <stop offset=".7" stopColor={mid} />
          <stop offset="1" stopColor={dark} />
        </linearGradient>
      </defs>
      <rect width="600" height="320" fill={'url(#' + id + ')'} />
      {Array.from({ length: 50 }, (_, j) => (
        <circle
          key={j}
          fill="white"
          cx={(j * 83) % 600}
          cy={(j * j * 11) % 138}
          r={j % 4 === 0 ? 1.4 : 0.65}
          opacity=".73"
        />
      ))}
      {[55, 78, 102, 128, 154].map((r, j) => (
        <circle
          key={r}
          cx={i > 2 ? 300 : i === 0 ? 135 : 413}
          cy={i > 2 ? 158 : 104}
          r={r}
          fill={j ? 'none' : accent}
          stroke={accent}
          opacity={j ? 0.23 : 0.88}
        />
      ))}
      {i <= 2 && <Peaks dark={dark} accent={accent} />}
      <Scene dark={dark} accent={accent} />
    </svg>
  )
}
