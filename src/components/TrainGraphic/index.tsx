import './styles.scss'

export default function TrainGraphic() {
  return (
    <svg className="train-graphic" viewBox="0 0 190 76" aria-hidden="true">
      <path className="train-body" d="M8 52c16-30 48-39 100-39h39c13 0 24 8 30 21l7 18H8Z" />
      <path className="train-window" d="M50 24h34v16H38c3-7 7-12 12-16Zm45 0h27v16H95V24Zm38 0h14c8 0 15 5 20 16h-34V24Z" />
      <path className="train-stripe" d="M11 48h169" />
      <circle cx="51" cy="57" r="9" />
      <circle cx="145" cy="57" r="9" />
    </svg>
  )
}