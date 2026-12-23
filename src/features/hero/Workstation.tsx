// The front, side and key caps share the same oblique projection.
export function Workstation() {
  return (
    <svg
      className="workstation"
      viewBox="0 0 500 414"
      fill="none"
      stroke="var(--ink)"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id="hatch"
          width="5"
          height="5"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(25)"
        >
          <path d="M0 0v5" strokeWidth="1.5" opacity=".38" />
        </pattern>
        <pattern id="scan" width="4" height="4" patternUnits="userSpaceOnUse">
          <path d="M0 0h4" stroke="var(--paper)" opacity=".09" strokeWidth="1" />
        </pattern>
      </defs>
      <g fill="var(--shade)" stroke="none">
        <path d="m47 332 154-91 77-6 188 58-113 70-151 36Z" opacity=".52" />
        <ellipse cx="92" cy="273" rx="63" ry="16" />
        <ellipse cx="411" cy="328" rx="55" ry="15" />
      </g>
      <path
        d="M167 247c-60 49-106-4-139 27-30 29 38 44 86 43M365 249c127-28 147 42 57 48"
        strokeWidth="5"
      />
      <path d="m149 258 1 19q0 5 7 7l155 38q8 2 15-2l57-31q4-3 4-7v-19" fill="var(--ink)" />
      <path d="m147 255 1 17q0 4 7 6l156 38q6 2 13-1l62-34v-15" fill="var(--metal)" />
      <path
        d="M142 61 207 26q7-4 17-2l165 40q11 3 11 15v182q0 10-7 14l-74 39-182-49Z"
        fill="var(--paper)"
      />
      <path d="m320 110 77-40q3 4 3 10v181q0 10-7 14l-74 39Z" fill="var(--metal)" />
      <path d="m323 287 76-41v17q0 8-7 12l-73 38Z" fill="url(#hatch)" stroke="none" />
      <path d="m165 58 53-27 156 38" stroke="white" strokeWidth="5" />
      <path d="m234 56 22-11 59 14-22 11Z" fill="var(--metal)" strokeWidth="2" />
      <path d="m242 57 14-7 49 12" strokeWidth="2" />
      <path d="M342 107v193" strokeWidth="2" />
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} d={`M${352 + i * 5.4} ${116 - i * 2.9}v31`} strokeWidth="3" />
      ))}
      {Array.from({ length: 5 }, (_, i) => (
        <path key={i} d={`M354 ${233 + i * 6}l33-18`} strokeWidth="2.6" />
      ))}
      <g transform="matrix(1 .245 0 1 133 59)">
        <rect width="196" height="211" rx="14" fill="var(--paper)" />
        <path
          d="M4 185q57 8 188-4v17q0 9-10 9H14q-10 0-10-10Z"
          fill="var(--metal)"
          stroke="none"
          opacity=".5"
        />
        <rect x="14" y="15" width="168" height="130" rx="17" fill="var(--metal)" />
        <path d="m19 21 10 10m149-10-10 10M20 140l11-12m145 12-11-12" strokeWidth="2" />
        <rect x="23" y="25" width="150" height="110" rx="17" fill="var(--ink)" />
        <rect x="26" y="28" width="144" height="104" rx="15" fill="var(--screen)" stroke="none" />
        <path d="M33 64V45q0-10 12-10h53" stroke="var(--metal)" opacity=".26" />
        <path d="m59 63 21 15-21 15m34 0h25" stroke="var(--glow)" strokeWidth="8" />
        <path
          className="cursor"
          d="M132 74v21"
          stroke="var(--glow)"
          strokeWidth="8"
          strokeLinecap="butt"
        />
        <rect x="26" y="28" width="144" height="104" rx="15" fill="url(#scan)" stroke="none" />
        <rect x="21" y="163" width="22" height="22" rx="4" fill="var(--mint)" strokeWidth="2.5" />
        <path d="M27 171v2m9-2v2m-8 5q4 4 8 0" strokeWidth="2" />
        <rect x="86" y="166" width="87" height="6" rx="3" fill="var(--ink)" strokeWidth="1" />
        <path d="M161 181h10" strokeWidth="4" />
        <circle cx="76" cy="169" r="3" fill="var(--mint)" strokeWidth="1.8" />
      </g>
      <g transform="translate(10 0)">
        <path d="M73 207Q7 218 19 145q60 13 54 62Z" fill="var(--mint)" />
        <path d="M74 207Q24 150 68 104q39 40 6 103Z" fill="var(--leaf)" />
        <path d="M74 207q-4-62 46-74-2 62-46 74Z" fill="var(--mint)" />
        <path d="m73 214-6-80m3 71-39-44m42 44 32-51" strokeWidth="2.5" />
        <path d="M32 213l9 51c2 17 60 17 64 0l9-51" fill="var(--paper)" />
        <path d="m89 223-6 51q20-2 21-11l8-44" fill="var(--metal)" stroke="none" />
        <path d="m37 224 3 13q35 11 69 0l2-14" fill="url(#hatch)" stroke="none" />
        <path d="M28 206v14c1 18 90 18 90 0v-14" fill="var(--paper)" />
        <path d="M58 196c-49 3-36 23 15 23 57 0 57-21 13-23" fill="var(--metal)" />
        <path d="M47 208q24-11 53 0-23 9-53 0Z" fill="var(--ink)" />
      </g>
      <path d="m64 330 53-39 175 42-1 14-51 41q-5 3-11 1L67 350q-5-1-5-7Z" fill="var(--metal)" />
      <path
        d="m65 329 47-37q4-3 10-1l166 40q6 2 1 6l-49 38q-4 3-11 1L66 336q-6-2-1-7Z"
        fill="var(--paper)"
      />
      <path d="M236 377v11" strokeWidth="2" />
      <g transform="matrix(1 .243 -1 .78 119 296)" strokeWidth="1.5">
        {[0, 1, 2, 3].map((row) => (
          <g transform={`translate(0 ${row * 10})`} key={row}>
            {Array.from({ length: 13 }, (_, i) =>
              row === 3 && i > 2 && i < 9 ? null : (
                <rect
                  key={i}
                  x={i * 12}
                  width={row === 3 && i === 2 ? 82 : 10}
                  height="8"
                  rx="1.5"
                  fill={i === 12 || (!i && !row) ? 'var(--mint)' : 'var(--paper)'}
                />
              ),
            )}
          </g>
        ))}
      </g>
      <path d="M427 280c47-21 42 40-1 34v-11c27 5 29-25 1-13Z" fill="var(--paper)" />
      <path d="M357 270v42c0 27 76 27 76 0v-42" fill="var(--mint)" />
      <path d="M415 278v36q0 9-12 14 28-3 28-17v-38" fill="var(--leaf)" stroke="none" />
      <ellipse cx="395" cy="270" rx="38" ry="13" fill="var(--paper)" />
      <ellipse cx="395" cy="273" rx="28" ry="7" fill="var(--ink)" stroke="none" />
      <path d="M367 289v18" stroke="white" strokeWidth="4" />
      <path
        d="M386 240c-16-13 12-20-2-34m20 38c-13-12 12-20 1-31"
        stroke="var(--steam)"
        strokeWidth="3"
      />
      <path d="M126 25V9m-17 29L94 25m9 30-18-1" stroke="var(--accent)" strokeWidth="4" />
      <path
        d="M453 102q0 19 17 21-17 2-17 21-1-19-17-21 16-2 17-21ZM49 66q0 13 11 14-11 1-11 14 0-13-11-14 11-1 11-14Z"
        fill="var(--mint)"
        stroke="var(--steam)"
        strokeWidth="2.5"
      />
    </svg>
  )
}
