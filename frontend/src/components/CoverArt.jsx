import PropTypes from 'prop-types'

// Posts have no cover-image field in the database, so every post gets a generated cover instead.
// It is derived only from the post's id/title, so the same post always gets the same cover.
const PALETTES = [
  ['#2F42E0', '#FFE14D', '#11172B', '#F5F6F8'],
  ['#11172B', '#8E9BFF', '#FFE14D', '#F5F6F8'],
  ['#FFE14D', '#2F42E0', '#11172B', '#FFFFFF'],
  ['#E4E8FF', '#2F42E0', '#FF6B57', '#11172B'],
  ['#17866A', '#F5F6F8', '#11172B', '#FFE14D'],
  ['#FF6B57', '#11172B', '#F5F6F8', '#FFE14D'],
  ['#F5F6F8', '#11172B', '#2F42E0', '#FF6B57'],
]

function hashString(text) {
  let hash = 2166136261
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return hash >>> 0
}

function seededRandom(seed) {
  let a = seed
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const TILE = 80
const COLUMNS = 5
const ROWS = 3

function Shape({ kind, color }) {
  switch (kind) {
    case 0:
      // 1px overlap hides hairline seams between neighbouring tiles on scaled screens
      return <rect width={TILE + 1} height={TILE + 1} fill={color} stroke={color} strokeWidth={0.6} />
    case 1:
      return <path d={`M0 0H${TILE}A${TILE} ${TILE} 0 0 1 0 ${TILE}Z`} fill={color} stroke={color} strokeWidth={0.6} />
    case 2:
      return <path d={`M0 ${TILE / 2}A${TILE / 2} ${TILE / 2} 0 0 1 ${TILE} ${TILE / 2}Z`} fill={color} stroke={color} strokeWidth={0.6} />
    case 3:
      return <circle cx={TILE / 2} cy={TILE / 2} r={TILE * 0.36} fill={color} stroke={color} strokeWidth={0.6} />
    case 4:
      return <path d={`M0 0L${TILE} ${TILE}H0Z`} fill={color} stroke={color} strokeWidth={0.6} />
    default:
      return <path d={`M0 ${TILE}A${TILE} ${TILE} 0 0 1 ${TILE} 0V${TILE}Z`} fill={color} stroke={color} strokeWidth={0.6} />
  }
}

Shape.propTypes = { kind: PropTypes.number.isRequired, color: PropTypes.string.isRequired }

export function CoverArt({ seed }) {
  const hash = hashString(String(seed))
  const random = seededRandom(hash)
  const [background, ...accents] = PALETTES[hash % PALETTES.length]
  const tiles = []
  for (let row = 0; row < ROWS; row += 1) {
    for (let col = 0; col < COLUMNS; col += 1) {
      const kind = Math.floor(random() * 6)
      const rotation = Math.floor(random() * 4) * 90
      const color = accents[Math.floor(random() * accents.length)]
      tiles.push({ key: `${row}-${col}`, kind, rotation, color, x: col * TILE, y: row * TILE })
    }
  }
  return (
    <svg
      className='cover-art'
      viewBox={`0 0 ${COLUMNS * TILE} ${ROWS * TILE}`}
      preserveAspectRatio='xMidYMid slice'
      aria-hidden='true'
      focusable='false'
    >
      <rect width={COLUMNS * TILE} height={ROWS * TILE} fill={background} />
      {tiles.map((tile) => (
        <g
          key={tile.key}
          transform={`translate(${tile.x} ${tile.y}) rotate(${tile.rotation} ${TILE / 2} ${TILE / 2})`}
        >
          <Shape kind={tile.kind} color={tile.color} />
        </g>
      ))}
    </svg>
  )
}

CoverArt.propTypes = { seed: PropTypes.string.isRequired }

export default CoverArt
