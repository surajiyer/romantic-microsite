import './styles.scss'

type CityGraphicProps = {
  city: string
  className: string
}

export default function CityGraphic({ city, className }: CityGraphicProps) {
  const graphicClassName = `city-graphic ${className}`

  if (city === 'Amsterdam') {
    return (
      <svg className={graphicClassName} viewBox="0 0 100 74" aria-hidden="true">
        <path d="M5 64h90M12 62V29h22v33M38 62V20h24v42M66 62V27h22v35M12 29l11-11 11 11M38 20 50 8l12 12M66 27l11-10 11 10M19 39h8m-8 10h8m26-19h-6m6 10h-6m6 10h-6m26-12h8m-8 10h8" />
      </svg>
    )
  }

  if (city === 'Mumbai') {
    return (
      <svg className={graphicClassName} viewBox="0 0 100 74" aria-hidden="true">
        <path d="M7 64h86M17 62V29h66v33M23 29v-9h54v9M29 20 34 9l6 11m20 0 6-11 5 11M35 62V43c0-10 6-16 15-16s15 6 15 16v19M23 39h7m40 0h7M23 49h7m40 0h7" />
      </svg>
    )
  }

  if (city === 'Paris') {
    return (
      <svg className={graphicClassName} viewBox="0 0 100 74" aria-hidden="true">
        <path d="M8 64h84M35 62 50 8l15 54M39 48h22M43 33h14M28 64c7-10 12-12 22-12s15 2 22 12" />
      </svg>
    )
  }

  if (city === 'Montpellier') {
    return (
      <svg className={graphicClassName} viewBox="0 0 100 74" aria-hidden="true">
        <path d="M7 64h86M16 62V25h68v37M25 25v-8h50v8M33 62V43c0-11 7-17 17-17s17 6 17 17v19M22 34h8m40 0h8" />
      </svg>
    )
  }

  return null
}