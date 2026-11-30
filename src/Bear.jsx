// Cute teddy bear drawn in SVG. mood: 'heart' | 'shy' ; <HugBears /> for the hug scene.
const fur = '#e8b48a', furDark = '#d49a6f', muzzle = '#fbe3cf', ink = '#5a3a3a'

const Heart = ({ x, y, s = 1, fill = '#ff5c8a' }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} fill={fill}
    d="M0 8 C-14 -4 -6 -16 0 -8 C6 -16 14 -4 0 8Z" />
)

function Face({ mood, cx = 60, cy = 52 }) {
  return (
    <g>
      <circle cx={cx - 32} cy={cy - 30} r="13" fill={fur} />
      <circle cx={cx + 32} cy={cy - 30} r="13" fill={fur} />
      <circle cx={cx - 32} cy={cy - 30} r="7" fill={muzzle} />
      <circle cx={cx + 32} cy={cy - 30} r="7" fill={muzzle} />
      <circle cx={cx} cy={cy} r="38" fill={fur} />
      <ellipse cx={cx} cy={cy + 12} rx="16" ry="12" fill={muzzle} />
      <ellipse cx={cx} cy={cy + 6} rx="5" ry="3.6" fill={ink} />
      {mood === 'shy' ? (
        <>
          <path d={`M${cx - 20} ${cy - 4} q6 -6 12 0`} stroke={ink} strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d={`M${cx + 8} ${cy - 4} q6 -6 12 0`} stroke={ink} strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d={`M${cx - 6} ${cy + 17} q6 -4 12 0`} stroke={ink} strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx={cx - 14} cy={cy - 4} r="4" fill={ink} />
          <circle cx={cx + 14} cy={cy - 4} r="4" fill={ink} />
          <circle cx={cx - 15.2} cy={cy - 5.4} r="1.3" fill="#fff" />
          <circle cx={cx + 12.8} cy={cy - 5.4} r="1.3" fill="#fff" />
          <path d={`M${cx - 7} ${cy + 15} q7 6 14 0`} stroke={ink} strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </>
      )}
      <circle cx={cx - 26} cy={cy + 8} r="6" fill="#ff9db8" opacity={mood === 'shy' ? 0.9 : 0.55} />
      <circle cx={cx + 26} cy={cy + 8} r="6" fill="#ff9db8" opacity={mood === 'shy' ? 0.9 : 0.55} />
    </g>
  )
}

export function Bear({ mood = 'heart', size = 150 }) {
  return (
    <svg className="bear float-soft" width={size} height={size * 1.12} viewBox="0 0 120 135" aria-hidden="true">
      <ellipse cx="60" cy="102" rx="33" ry="30" fill={fur} />
      <ellipse cx="60" cy="108" rx="19" ry="19" fill={muzzle} />
      <ellipse cx="38" cy="128" rx="13" ry="7" fill={furDark} />
      <ellipse cx="82" cy="128" rx="13" ry="7" fill={furDark} />
      <Face mood={mood} />
      {mood === 'heart' ? (
        <>
          <ellipse cx="38" cy="98" rx="9" ry="14" fill={furDark} transform="rotate(25 38 98)" />
          <ellipse cx="82" cy="98" rx="9" ry="14" fill={furDark} transform="rotate(-25 82 98)" />
          <g className="beat" style={{ transformOrigin: '60px 106px' }}><Heart x={60} y={106} s={1.9} /></g>
        </>
      ) : (
        <>
          <ellipse cx="50" cy="84" rx="9" ry="13" fill={furDark} transform="rotate(-35 50 84)" />
          <ellipse cx="70" cy="84" rx="9" ry="13" fill={furDark} transform="rotate(35 70 84)" />
        </>
      )}
    </svg>
  )
}

export function HugBears() {
  return (
    <svg className="float-soft" width="250" height="170" viewBox="0 0 250 170" aria-hidden="true">
      <g>
        <ellipse cx="88" cy="132" rx="38" ry="32" fill={fur} />
        <Face mood="heart" cx={88} cy={74} />
        <ellipse cx="86" cy="150" rx="15" ry="8" fill={furDark} />
      </g>
      <g>
        <ellipse cx="162" cy="132" rx="38" ry="32" fill="#d9a07a" />
        <g><circle cx={130} cy={44} r="13" fill="#d9a07a" /><circle cx={194} cy={44} r="13" fill="#d9a07a" />
        <circle cx={162} cy={74} r="38" fill="#d9a07a" /><ellipse cx={162} cy={86} rx="16" ry="12" fill={muzzle} />
        <ellipse cx={162} cy={80} rx="5" ry="3.6" fill={ink} />
        <path d="M148 69 q6 -6 12 0 M164 69 q6 -6 12 0" stroke={ink} strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M155 89 q7 6 14 0" stroke={ink} strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <circle cx={136} cy={82} r="6" fill="#ff9db8" opacity=".6" /><circle cx={188} cy={82} r="6" fill="#ff9db8" opacity=".6" /></g>
        <ellipse cx="164" cy="150" rx="15" ry="8" fill={furDark} />
      </g>
      <path d="M62 118 Q125 150 190 114" stroke={furDark} strokeWidth="16" strokeLinecap="round" fill="none" />
      <path d="M62 118 Q125 150 190 114" stroke={fur} strokeWidth="11" strokeLinecap="round" fill="none" />
      <g className="beat" style={{ transformOrigin: '125px 28px' }}><Heart x={125} y={28} s={2.2} /></g>
    </svg>
  )
}
