import { useMemo, useState, type FormEvent } from 'react'
import { AnimatePresence } from 'framer-motion'
import FormView from './components/FormView.tsx'
import RevealView from './components/RevealView.tsx'
import DevView from './components/DevView.tsx'
import RejectedView from './components/RejectedView.tsx'
import './App.scss'

const SECRET_FIRST = 'sneha'
const SECRET_LAST = 'prasad'

const DEV_FIRST = 'suraj'
const DEV_LAST = 'iyer'

type View = 'form' | 'reveal' | 'rejected' | 'dev'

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

  const isDev = useMemo(() => {
    return (
      firstName.trim().toLowerCase() === DEV_FIRST &&
      lastName.trim().toLowerCase() === DEV_LAST
    )
  }, [firstName, lastName])

  const canSubmit = firstName.trim() !== '' && lastName.trim() !== ''

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!canSubmit) return
    setView(isDev ? 'dev' : isMatch ? 'reveal' : 'rejected')
  }

  function handleBack() {
    setView('form')
  }

  return (
    <main className="app">
      <AnimatePresence mode="wait">
        {view === 'form' ? (
          <FormView
            firstName={firstName}
            lastName={lastName}
            canSubmit={canSubmit}
            onFirstNameChange={setFirstName}
            onLastNameChange={setLastName}
            onSubmit={handleSubmit}
          />
        ) : view === 'reveal' ? (
          <RevealView />
        ) : view === 'dev' ? (
          <DevView onBack={handleBack} />
        ) : (
          <RejectedView onBack={handleBack} />
        )}
      </AnimatePresence>
    </main>
  )
}
