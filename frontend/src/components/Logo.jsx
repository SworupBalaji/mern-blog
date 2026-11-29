// The Marginalia mark: a page with a highlighted margin rule.
export function Logo({ size = 30 }) {
  return (
    <svg width={size} height={size} viewBox='0 0 32 32' aria-hidden='true' focusable='false'>
      <rect x='0.5' y='0.5' width='31' height='31' rx='7.5' fill='#11172B' stroke='#3A4368' />
      <rect x='8' y='7' width='3.5' height='18' rx='1.75' fill='#FFE14D' />
      <rect x='15' y='9' width='9' height='2.6' rx='1.3' fill='#F5F6F8' />
      <rect x='15' y='14.7' width='9' height='2.6' rx='1.3' fill='#F5F6F8' />
      <rect x='15' y='20.4' width='5.5' height='2.6' rx='1.3' fill='#8E9BFF' />
    </svg>
  )
}

export default Logo
