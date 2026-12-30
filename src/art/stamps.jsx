import { Biscuit } from './Pup'
// Eight small screen prints. All colour and linework travel with the SVG to the print room.
const black = '#10100f',
  blue = '#133cff',
  pink = '#ffa9c8',
  paper = '#fff9e9',
  lemon = '#e5ff54',
  red = '#ff501b'
const designs = [
  <>
    <path fill={blue} d="M20 66h128v19q44-11 42 26t-54 30q-12 34-52 34t-55-42Z" />
    <path fill="none" d="M146 101q30-9 25 9-4 15-29 14" />
    <ellipse fill={paper} cx="84" cy="66" rx="64" ry="17" />
    <ellipse cx="84" cy="69" rx="50" ry="10" />
    <path d="M53 36q53-33 60-10T65 46" stroke={red} strokeWidth="10" fill="none" />
    <path stroke={paper} strokeWidth="6" d="M61 114q24 37 50-1" fill="none" />
    <path d="M72 98v5m26-5v5" stroke={paper} />
  </>,
  <>
    <circle cx="100" cy="100" r="89" />
    {[79, 75, 66, 58, 52].map((r) => (
      <circle key={r} cx="100" cy="100" r={r} fill="none" stroke="#73716e" strokeWidth="1.2" />
    ))}
    <circle cx="100" cy="100" r="38" fill={red} />
    <circle cx="100" cy="100" r="7" fill={paper} />
    <path stroke="none" fill={paper} d="M33 56l35 22-12-42M165 145l-34-23 14 41" />
  </>,
  <>
    {Array.from({ length: 10 }, (_, i) => (
      <ellipse
        key={i}
        cx="100"
        cy="55"
        rx="19"
        ry="47"
        fill={lemon}
        transform={'rotate(' + i * 36 + ' 100 100)'}
      />
    ))}
    <circle cx="100" cy="100" r="39" fill={paper} />
    <path d="M87 86v10m26-10v10M78 107q21 31 44 0" fill="none" strokeWidth="7" />
  </>,
  <>
    <path
      fill={red}
      d="M19 51C20 12 53 15 73 19L67 70 51 75q22 53 75 73l5-23 48-4q15 38-10 55C131 198 12 125 19 51Z"
    />
    <path
      d="M61 19l-6 52m74 65 51-5M89 37q66-5 73 67M90 57q42-3 51 45M92 78q20-2 27 23"
      fill="none"
      strokeWidth="9"
    />
  </>,
  <>
    <path fill={paper} d="M13 110l114-67q45 14 59 50v64L13 172Z" />
    <path d="M13 110l173-17v21L13 130Z" fill={pink} />
    <path d="M14 148l172-16" stroke={red} strokeWidth="13" />
    <path d="M13 110l114-67q45 14 59 50Z" fill={lemon} />
    <path d="M131 56q-6-23 18-38" fill="none" />
    <circle cx="130" cy="63" r="20" fill={red} />
  </>,
  <>
    <path d="M37 35l126 130M163 35L37 165" strokeWidth="17" />
    <path d="M11 57Q-1 1 63 11Zm178 0q12-56-52-46Z" fill={lemon} />
    <circle cx="100" cy="100" r="76" fill={blue} />
    <circle cx="100" cy="100" r="61" fill={paper} />
    <path d="M100 52v48l-31 15" fill="none" strokeWidth="10" />
    <path stroke={red} d="M100 100l45 24" />
  </>,
  <>
    <path d="M103 90q-4 70 42 92" strokeWidth="11" fill="none" />
    {[0, 90, 180, 270].map((a) => (
      <path
        key={a}
        fill="#45b978"
        d="M100 100Q1 92 20 39q13-23 33-11 19-26 41-9 19 15 6 81Z"
        transform={'rotate(' + a + ' 100 100)'}
      />
    ))}
  </>,
  <>
    <rect x="8" y="42" width="184" height="120" rx="7" fill={paper} />
    <path d="M10 156l70-62m110 62-70-62" fill="none" />
    <path d="M11 45l89 76 89-76Z" fill={blue} />
    <path d="M100 140C19 86 81 66 100 94c19-28 81-8 0 46" fill={red} />
  </>,
]
export function Stamp({ id }) {
  return (
    <svg
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      fill={black}
      stroke={black}
      strokeWidth="5.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {id === 8 ? (
        <g transform="translate(0 23) scale(.33)">
          <Biscuit />
        </g>
      ) : (
        designs[id]
      )}
    </svg>
  )
}
