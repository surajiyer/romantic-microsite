import { useRef, useState, type ReactNode } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import CityGraphic from '../CityGraphic'
import FlightGraphic from '../FlightGraphic'
import JourneyView from '../JourneyView'
import TrainGraphic from '../TrainGraphic'
import './styles.scss'

const ENGAGEMENT_PHOTO =
  'https://images.pixieset.com/334620511/f0fbec7864b807a41bf2e75b9771f62c-xxlarge.jpg'

type ChapterDividerProps = {
  number: string
  title: string
  dates: string
  children: ReactNode
}

type StoryBeatProps = {
  date: string
  title: string
  children: ReactNode
  align?: 'left' | 'right'
}

type TravelMode = 'Flight' | 'Bus' | 'Train'

type TravelBeatProps = {
  date: string
  title: string
  from: string
  to: string
  mode: TravelMode
  children: ReactNode
}

function ChapterDivider({ number, title, dates, children }: ChapterDividerProps) {
  return (
    <motion.header
      className="chapter-divider"
      data-chapter={number}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.45 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <p className="chapter-number">Chapter {number}</p>
      <h2>{title}</h2>
      <p className="chapter-dates">{dates}</p>
      <p className="chapter-intro">{children}</p>
    </motion.header>
  )
}

function StoryBeat({ date, title, children, align = 'left' }: StoryBeatProps) {
  return (
    <motion.article
      className={`story-beat story-beat-${align}`}
      initial={{ opacity: 0, y: 42 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
    >
      <p className="story-date">{date}</p>
      <h3>{title}</h3>
      <p className="story-beat-copy">{children}</p>
    </motion.article>
  )
}

function PhotoPlaceholder({ path, label }: { path: string; label: string }) {
  const [isMissing, setIsMissing] = useState(false)

  return (
    <figure className={`photo-placeholder${isMissing ? '' : ' photo-placeholder-image'}`}>
      {isMissing ? (
        <>
          <span>{label}</span>
          <code>{path}</code>
        </>
      ) : (
        <img src={path} alt={label} onError={() => setIsMissing(true)} />
      )}
    </figure>
  )
}

function TravelVehicle({ mode }: { mode: TravelMode }) {
  if (mode === 'Flight') return <FlightGraphic />
  if (mode === 'Train') return <TrainGraphic />
  return mode
}

function TravelBeat({ date, title, from, to, mode, children }: TravelBeatProps) {
  const travelRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: travelRef,
    offset: ['start 85%', 'end 25%'],
  })
  const routeScale = useTransform(scrollYProgress, [0.1, 0.8], [0, 1])
  const vehiclePosition = useTransform(scrollYProgress, [0.1, 0.8], ['0%', '100%'])

  return (
    <motion.article
      ref={travelRef}
      className="travel-beat"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7 }}
    >
      <div className="travel-copy">
        <p className="story-date">{date}</p>
        <h3>{title}</h3>
        <p className="travel-description">{children}</p>
      </div>
      <div className="travel-graphic" aria-label={`${mode} from ${from} to ${to}`}>
        <div className="travel-city">
          <CityGraphic city={from} className="travel-landmark" />
          <span />
          <strong>{from}</strong>
        </div>
        <div className="travel-line">
          <motion.span
            className="travel-line-progress"
            style={{ scaleX: reduceMotion ? 1 : routeScale }}
          />
          <motion.span
            className={`travel-vehicle${mode === 'Flight' ? ' travel-vehicle-flight' : mode === 'Train' ? ' travel-vehicle-train' : ''}`}
            style={{ left: reduceMotion ? '100%' : vehiclePosition }}
          >
            <TravelVehicle mode={mode} />
          </motion.span>
        </div>
        <div className="travel-city">
          <CityGraphic city={to} className="travel-landmark" />
          <span />
          <strong>{to}</strong>
        </div>
      </div>
    </motion.article>
  )
}

function StoryOpening() {
  return (
    <header className="story-opening">
      <motion.p
        className="opening-kicker"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35, duration: 0.7 }}
      >
        Sneha + Suraj · 2026
      </motion.p>
      <motion.h1
        className="love-note"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        Love you, blueberry!
      </motion.h1>
      <motion.p
        className="opening-copy"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.75, duration: 0.8 }}
      >
        Somehow, one journey home became the beginning of every journey after it.
      </motion.p>
    </header>
  )
}

function DivineInterventionChapter() {
  return (
    <section className="story-chapter chapter-divine">
      <ChapterDivider number="One" title="The Divine Intervention" dates="February 2026">
        Before we knew what was happening, life had already started bringing us together.
      </ChapterDivider>
      <TravelBeat date="February 6" title="The flight that changed everything" from="Amsterdam" to="Mumbai" mode="Flight">
        I flew home for your sister&apos;s wedding and my parents&apos; sashtiapthapoorthi. I had no idea what else was waiting for me there.
      </TravelBeat>
      <div className="photo-story-row">
        <StoryBeat date="February 7" title="The first time I met you">
          One day after I landed, there you were. The first page of us, before either of us knew how much would follow.
        </StoryBeat>
        <PhotoPlaceholder path="/memories/first-meeting.jpg" label="Our first meeting" />
      </div>
      <div className="photo-story-row photo-story-row-reverse">
        <StoryBeat date="February 13" title="Dinner with our families" align="right">
          You came over with your family. What looked like dinner was quietly becoming something much bigger.
        </StoryBeat>
        <PhotoPlaceholder path="/memories/family-dinner.jpg" label="Family dinner" />
      </div>
      <StoryBeat date="February 26" title="The proposal arrived">
        Your family sent the proposal, and all those almost-ordinary February days suddenly felt like divine intervention.
      </StoryBeat>
    </section>
  )
}

function GettingToKnowYouChapter() {
  return (
    <section className="story-chapter chapter-knowing">
      <ChapterDivider number="Two" title="The Get to Know You Stage" dates="March - May 2026">
        A phone number became long conversations, and long conversations became a life we could imagine together.
      </ChapterDivider>
      <StoryBeat date="March 3" title="Hello, for real this time">
        I got your number and started talking to you that very day. We did not waste much time becoming us.
      </StoryBeat>
      <TravelBeat date="May 11" title="Back to you" from="Amsterdam" to="Mumbai" mode="Flight">
        This time, I knew exactly who was waiting at the other end.
      </TravelBeat>
      <div className="photo-story-row">
        <StoryBeat date="May 12" title="Our first date">
          After months of getting to know your voice, I finally got to sit across from you.
        </StoryBeat>
        <PhotoPlaceholder path="/memories/first-date.jpg" label="Our first date" />
      </div>
      <motion.figure
        className="engagement-memory"
        initial={{ opacity: 0, y: 42 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <img src={ENGAGEMENT_PHOTO} alt="Sneha and Suraj on their engagement day" />
        <figcaption>
          <span className="story-date">May 15</span>
          <strong>We got engaged</strong>
          Three days after our first date, we chose every day after it.
        </figcaption>
      </motion.figure>
      <div className="photo-story-row photo-story-row-reverse">
        <StoryBeat date="May 20" title="Married, on paper and in our hearts" align="right">
          We made it legal at the court. A quiet signature for the biggest promise.
        </StoryBeat>
        <PhotoPlaceholder path="/memories/court-marriage.jpg" label="Our court marriage" />
      </div>
      <TravelBeat date="May 29" title="Until the next arrival" from="Mumbai" to="Amsterdam" mode="Flight">
        I flew back carrying a new word for us: married.
      </TravelBeat>
    </section>
  )
}

function SummerChapter() {
  return (
    <section className="story-chapter chapter-summer">
      <ChapterDivider number="Three" title="The Most Amazing Summer" dates="June 2026">
        Two routes met in Paris, then summer opened itself in front of us.
      </ChapterDivider>
      <div className="photo-story-row">
        <StoryBeat date="June 11" title="Your birthday">
          The first birthday of yours I got to celebrate as your husband, even from afar.
        </StoryBeat>
        <PhotoPlaceholder path="/memories/sneha-birthday.jpg" label="Sneha's birthday" />
      </div>
      <div className="photo-story-row photo-story-row-reverse">
        <StoryBeat date="June 13" title="I arrived in Paris" align="right">
          I took the bus from Utrecht to Paris, one day before our paths met again.
        </StoryBeat>
        <PhotoPlaceholder path="/memories/paris-arrival.jpg" label="Arriving in Paris" />
      </div>
      <JourneyView />
      <section className="montpellier-days" aria-labelledby="montpellier-title">
        <div className="montpellier-copy">
          <p className="story-date">June 15 - 20</p>
          <h3 id="montpellier-title">Our Montpellier summer</h3>
          <p className="montpellier-description">First days of class, sunlit streets, and the ordinary little moments that made the trip ours.</p>
        </div>
        <div className="photo-montage">
          <PhotoPlaceholder path="/memories/montpellier-01.jpg" label="A favorite day" />
          <PhotoPlaceholder path="/memories/montpellier-02.jpg" label="Between classes" />
          <PhotoPlaceholder path="/memories/montpellier-03.jpg" label="Montpellier streets" />
          <PhotoPlaceholder path="/memories/montpellier-04.jpg" label="Summer together" />
        </div>
      </section>
      <TravelBeat date="June 21" title="Home, together" from="Montpellier" to="Netherlands" mode="Train">
        We boarded the train back, bringing the most amazing summer home with us.
      </TravelBeat>
    </section>
  )
}

function LifeBeyondChapter() {
  return (
    <section className="story-chapter chapter-beyond">
      <ChapterDivider number="Four" title="The Wedding and Life Beyond" dates="The rest of our lives">
        This chapter is still waiting for us to live it.
      </ChapterDivider>
      <motion.div
        className="bouquet"
        initial={{ opacity: 0, scale: 0.78, y: 50 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 1, ease: 'easeOut' }}
      >
        <img src="/rose.svg" alt="A bouquet of red roses" />
        <p>To be continued...</p>
      </motion.div>
    </section>
  )
}

export default function RevealView() {
  return (
    <motion.section
      key="reveal"
      className="reveal"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.9, ease: 'easeOut' }}
    >
      <StoryOpening />
      <DivineInterventionChapter />
      <GettingToKnowYouChapter />
      <SummerChapter />
      <LifeBeyondChapter />
    </motion.section>
  )
}
