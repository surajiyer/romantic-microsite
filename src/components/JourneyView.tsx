import { useRef } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import CityGraphic from './CityGraphic.tsx'
import FlightGraphic from './FlightGraphic.tsx'
import TrainGraphic from './TrainGraphic.tsx'

export default function JourneyView() {
  const journeyRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: journeyRef,
    offset: ['start start', 'end end'],
  })
  const flightPosition = useTransform(
    scrollYProgress,
    [0, 0.08, 0.42, 1],
    ['0%', '0%', '50%', '50%'],
  )
  const trainPosition = useTransform(
    scrollYProgress,
    [0, 0.55, 0.9, 1],
    ['50%', '50%', '100%', '100%'],
  )
  const flightRouteProgress = useTransform(scrollYProgress, [0.04, 0.42], [0, 1])
  const trainRouteProgress = useTransform(scrollYProgress, [0.55, 0.9], [0, 1])
  const parisEmphasis = useTransform(
    scrollYProgress,
    [0.3, 0.48],
    [0.55, 1],
  )
  const montpellierEmphasis = useTransform(
    scrollYProgress,
    [0.68, 0.88],
    [0.55, 1],
  )
  return (
      <section ref={journeyRef} className="journey" aria-label="Our journey from Mumbai to Montpellier via Paris">
        <div className="journey-sticky">
          <header className="journey-heading">
            <p>June 14 · Two routes become one</p>
            <h3>You reached Paris. We left for Montpellier together.</h3>
          </header>

          <div className="journey-scene" aria-hidden="true">
          <svg className="journey-route" viewBox="0 0 1000 80" preserveAspectRatio="none">
            <path className="journey-route-base" d="M 24 40 C 260 8, 390 70, 510 40" />
            <path className="journey-route-base" d="M 510 40 C 650 10, 790 12, 976 40" />
            <motion.path
              className="journey-route-travelled"
              d="M 24 40 C 260 8, 390 70, 510 40"
              style={{ pathLength: reduceMotion ? 1 : flightRouteProgress }}
            />
            <motion.path
              className="journey-route-travelled"
              d="M 510 40 C 650 10, 790 12, 976 40"
              style={{ pathLength: reduceMotion ? 1 : trainRouteProgress }}
            />
          </svg>

          <div className="journey-station journey-station-mumbai">
            <CityGraphic city="Mumbai" className="journey-landmark" />
            <span className="journey-dot" />
            <strong>Mumbai</strong>
            <small>Your flight</small>
          </div>

          <motion.div className="journey-station journey-station-paris" style={{ opacity: parisEmphasis }}>
            <CityGraphic city="Paris" className="journey-landmark" />
            <span className="journey-dot" />
            <strong>Paris</strong>
            <small>Where I waited</small>
          </motion.div>

          <motion.div
            className="journey-station journey-station-montpellier"
            style={{ opacity: montpellierEmphasis }}
          >
            <CityGraphic city="Montpellier" className="journey-landmark" />
            <span className="journey-dot" />
            <strong>Montpellier</strong>
            <small>Our summer begins</small>
          </motion.div>

          <div className="journey-flight-track">
            <motion.div
              className="journey-flight"
              style={{ left: reduceMotion ? '50%' : flightPosition }}
            >
              <FlightGraphic />
            </motion.div>
          </div>

          <div className="journey-train-track">
            <motion.div
              className="journey-train"
              style={{ left: reduceMotion ? '100%' : trainPosition }}
            >
              <TrainGraphic />
            </motion.div>
          </div>
          </div>
        </div>
      </section>
  )
}