import './styles.scss'

export default function FlightGraphic() {
  return (
    <svg className="flight-graphic" viewBox="0 0 190 96" aria-hidden="true">
      <path
        className="flight-body"
        d="M8 48c27-3 52-5 76-5l29-29h15l-14 28 40-1 15-13h10l-9 20 9 20h-10l-15-13-40-1 14 28h-15L84 53c-24 0-49-2-76-5Z"
      />
      <path className="flight-accent" d="m84 43 29-29h15l-14 28m0 12 14 28h-15L84 53" />
      <path className="flight-window" d="M25 46h13m8-1h13m8-1h13" />
    </svg>
  )
}