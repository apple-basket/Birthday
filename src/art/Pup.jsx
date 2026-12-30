// Biscuit is drawn in a 600 by 640 stage. Each hinged part keeps its own pivot.
const ink = '#281e26',
  milk = '#fff9e9',
  toast = '#bf652e',
  sun = '#ffdc48',
  red = '#ff4848',
  sea = '#4864f8'
const pen = { stroke: ink, strokeWidth: 7, strokeLinejoin: 'round', strokeLinecap: 'round', fill: milk }

export function Biscuit({ mood = 0, hat = true }) {
  return (
    <g {...pen}>
      <g className="puppyHead">
        <g className="ears">
          <path
            className="earL"
            fill={toast}
            d="M185 204Q105 177 51 261C12 319 53 362 96 347Q155 334 185 204Z"
          />
          <path
            className="earR"
            fill={toast}
            d="M412 190Q488 174 547 246C603 320 558 358 505 337Q444 315 412 190Z"
          />
        </g>
        <path d="M114 288C115 195 193 145 301 151C391 142 479 194 481 286C520 342 474 404 404 418C333 434 236 444 157 412C95 390 79 327 114 288Z" />
        <path
          fill="#f1d4aa"
          stroke="none"
          d="M104 350C163 423 409 427 489 328C491 419 314 440 203 420Q122 409 104 350"
        />
        <path
          fill="#e4964c"
          stroke="none"
          d="M348 156Q443 163 471 249Q459 327 388 312C321 302 345 238 323 210Q309 179 348 156Z"
        />
        <path fill="none" strokeWidth="6" d="M277 172q10-13 24-7m-24 7q-8-7-19 1" />
        {hat && (
          <g className="partyHat">
            <path fill={sea} d="M155 203Q197 136 210 22Q239 82 325 153Q229 155 155 203Z" />
            <path fill={sun} stroke="none" d="M190 141l84-28 17 17-110 35zm13-54 33-12 14 19-52 17Z" />
            <path
              fill="#fffaf0"
              d="M150 192Q232 147 316 142Q340 143 329 164Q218 175 161 212Q139 220 150 192Z"
            />
            <path
              fill={red}
              d="M180 34q-14-18 6-25 9-15 25-6 19-6 23 11 15 15-3 27-3 16-21 11-15 9-23-8Z"
              transform="translate(0 5)"
            />
          </g>
        )}
        <g className="pupFace">
          <path
            d={mood === 1 ? 'M177 225q28 12 51-2m124-1q20 9 48-4' : 'M172 238q15-24 40-14m144-6q24-15 43 8'}
            fill="none"
            strokeWidth="10"
          />
          <g className="peepers" stroke="none" fill={ink}>
            {[203, 383].map((x, i) =>
              mood === 2 || (!i && mood === 0) ? (
                <path
                  key={x}
                  d={'M' + (x - 23) + ' 297q18-35 45-6'}
                  stroke={ink}
                  strokeWidth="11"
                  fill="none"
                />
              ) : (
                <g key={x}>
                  <ellipse cx={x} cy="281" rx="21" ry="29" />
                  <circle fill="white" cx={x - 7} cy="270" r="7" />
                  <circle fill="white" cx={x + 8} cy="292" r="3.6" />
                </g>
              ),
            )}
          </g>
          <g stroke="none" fill="#ff9287">
            <ellipse cx="161" cy="331" rx="32" ry="18" />
            <ellipse cx="434" cy="325" rx="32" ry="18" />
          </g>
          <path
            d="M145 336l5-12m8 12 5-12m8 12 5-12m242 6 5-12m8 12 5-12m8 12 5-12"
            stroke="#ed5950"
            strokeWidth="4"
          />
          {mood === 1 ? (
            <g>
              <path fill="none" d="M264 344q16 10 26-5 15 13 29 2" />
              <path fill="#ff7e76" d="M295 344q18 33 31 12l-7-14Z" />
            </g>
          ) : (
            <g>
              <path fill="#55282d" d="M231 338Q285 303 350 335Q337 397 294 398Q251 399 231 338Z" />
              <path fill="#ff777d" strokeWidth="5" d="M251 378q33-38 81 0-35 42-81 0Z" />
              <path d="M212 321Q236 362 292 323Q337 358 365 317" />
            </g>
          )}
          <path fill={ink} d="M271 304C279 294 309 295 315 304Q315 320 292 326Q267 318 271 304Z" />
          <path d="M282 306l9-1" strokeWidth="4" stroke="white" />
        </g>
      </g>
    </g>
  )
}
export function PuppyBadge() {
  return (
    <svg viewBox="20 0 560 448" aria-hidden="true">
      <Biscuit />
    </svg>
  )
}
export function Delivery({ mood = 0 }) {
  return (
    <svg viewBox="0 -8 600 658" aria-hidden="true" {...pen}>
      <ellipse cx="300" cy="610" rx="235" ry="28" fill="#5d994a" stroke="none" opacity=".48" />
      <path
        className="tail"
        d="M427 544C524 558 559 489 530 463C498 436 476 491 515 490C506 440 576 425 590 488Q611 581 459 599Z"
      />
      <path d="M201 386Q110 418 106 548C99 605 137 606 235 607L433 606Q531 596 465 453L404 394Z" />
      <path fill={red} d="M161 396Q279 431 443 388L435 449L280 500L154 450Z" />
      <circle cx="291" cy="459" r="30" fill={sun} />
      <path d="M278 456h25m-12 0v23" fill="none" />
      <g transform="rotate(-4 304 534)" className="parcel">
        <path fill="#fa4343" d="M152 478H447V608Q446 619 437 619H167Q152 619 152 604Z" />
        <path fill="#d72a39" stroke="none" d="M156 495H443V522H156Z" />
        <path fill={sun} d="M268 489h65v130h-65Z" />
        <g className="boxLid">
          <path
            fill={sun}
            d="M296 452C238 455 174 432 211 389Q243 354 296 438Q341 361 382 380C424 413 368 447 296 452Z"
          />
          <path
            fill="#f69423"
            strokeWidth="5"
            d="M281 440q-46-45-59-24-2 22 59 24zm38-3q48-49 62-25-1 16-62 25z"
          />
          <rect fill={sun} x="272" y="417" width="51" height="44" rx="17" />
          <rect fill="#ff5853" x="130" y="445" width="338" height="59" rx="11" />
          <path fill={sun} d="M259 446h80v58h-80Z" />
          <path stroke="#ffaba0" d="M161 459h69" strokeWidth="6" />
        </g>
        <g stroke="none" fill={milk}>
          {[193, 241, 358, 404].map((x, i) => (
            <g key={x}>
              <circle cx={x} cy={i % 2 ? 571 : 541} r="7" />
              <circle cx={x} cy={i % 2 ? 534 : 587} r="7" />
            </g>
          ))}
        </g>
      </g>
      <Biscuit mood={mood} />
      <path d="M144 439C94 434 81 508 132 527Q185 547 188 508C201 497 191 470 175 467M118 493l-3 14m24-8-4 19" />
      <path d="M450 420C496 414 518 467 493 494C476 519 435 517 428 496Q398 473 426 447M483 476l3 15m-23-11 4 19" />
      <g transform="rotate(18 114 580)">
        <ellipse cx="116" cy="578" rx="53" ry="60" />
        <path fill="#ff9880" stroke="none" d="M83 590q33-58 61-1 0 29-30 13-25 16-31-12Z" />
        {[92, 114, 136].map((x, i) => (
          <ellipse key={x} cx={x} cy={i === 1 ? 545 : 557} rx="8" ry="10" fill="#ff9880" stroke="none" />
        ))}
      </g>
      <g transform="rotate(-23 475 578)">
        <ellipse cx="475" cy="578" rx="53" ry="60" />
        <path fill="#ff9880" stroke="none" d="M444 590q33-58 61-1 0 29-30 13-25 16-31-12Z" />
        {[452, 474, 496].map((x, i) => (
          <ellipse key={x} cx={x} cy={i === 1 ? 545 : 557} rx="8" ry="10" fill="#ff9880" stroke="none" />
        ))}
      </g>
    </svg>
  )
}
