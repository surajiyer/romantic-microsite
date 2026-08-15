import { useMemo, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import RoseBouquet from './RoseBouquet.tsx'
import './App.css'

const SECRET_FIRST = 'sneha'
const SECRET_LAST = 'prasad'

type View = 'form' | 'reveal' | 'rejected'

export default function App() {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [view, setView] = useState<View>('form')

  const isMatch = useMemo(() => {
    return (
      firstName.trim().toLowerCase() === SECRET_FIRST &&
      lastName.trim().toLowerCase() === SECRET_LAST
    )
  }, [firstName, lastName])

  const canSubmit = firstName.trim() !== '' && lastName.trim() !== ''

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!canSubmit) return
    setView(isMatch ? 'reveal' : 'rejected')
  }

  function handleBack() {
    setView('form')
  }

  return (
    <main className="app">
      <AnimatePresence mode="wait">
        {view === 'form' ? (
          <motion.section
            key="form"
            className="card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, filter: 'blur(8px)' }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
          >
            <h1 className="title">What's your name?</h1>
            <p className="subtitle">Tell me who you are and something lovely might happen.</p>

            <form className="form" onSubmit={handleSubmit}>
              <label className="field">
                <span>First name</span>
                <input
                  type="text"
                  autoComplete="off"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="First name"
                />
              </label>

              <label className="field">
                <span>Last name</span>
                <input
                  type="text"
                  autoComplete="off"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Last name"
                />
              </label>

              <button type="submit" className="submit" disabled={!canSubmit}>
                Reveal
              </button>
            </form>
          </motion.section>
        ) : view === 'reveal' ? (
          <motion.section
            key="reveal"
            className="reveal"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          >
            <motion.h2
              className="love-note"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              love you blueberry
            </motion.h2>

            <motion.div
              className="bouquet"
              initial={{ opacity: 0, y: 40, scale: 0.7 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.9, ease: 'easeOut' }}
            >
              <RoseBouquet />
            </motion.div>
          </motion.section>
        ) : (
          <motion.section
            key="rejected"
            className="card rejected"
            initial={{ opacity: 0, scale: 0.9, filter: 'blur(8px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.9, filter: 'blur(8px)' }}
            transition={{ duration: 0.7, ease: 'easeInOut' }}
          >
            <motion.h2
              className="sorry-note"
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
            >
              Sorry darling, this isn't for you
            </motion.h2>

            <button type="button" className="submit back" onClick={handleBack}>
              Go back
            </button>
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  )
}
