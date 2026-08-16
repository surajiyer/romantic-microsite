import { motion } from 'framer-motion'
import type { ChangeEvent, FormEvent } from 'react'
import './styles.scss'

type FormViewProps = {
  firstName: string
  lastName: string
  canSubmit: boolean
  onFirstNameChange: (value: string) => void
  onLastNameChange: (value: string) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
}

export default function FormView({
  firstName,
  lastName,
  canSubmit,
  onFirstNameChange,
  onLastNameChange,
  onSubmit,
}: FormViewProps) {
  return (
    <motion.section
      key="form"
      className="card form-view"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, filter: 'blur(8px)' }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
    >
      <h1 className="title">What's your name?</h1>
      <p className="subtitle">Tell me who you are and something lovely might happen.</p>

      <form className="form" onSubmit={onSubmit}>
        <label className="field">
          <span>First name</span>
          <input
            type="text"
            autoComplete="off"
            value={firstName}
            onChange={(event: ChangeEvent<HTMLInputElement>) => onFirstNameChange(event.target.value)}
            placeholder="First name"
          />
        </label>

        <label className="field">
          <span>Last name</span>
          <input
            type="text"
            autoComplete="off"
            value={lastName}
            onChange={(event: ChangeEvent<HTMLInputElement>) => onLastNameChange(event.target.value)}
            placeholder="Last name"
          />
        </label>

        <button type="submit" className="submit" disabled={!canSubmit}>
          Reveal
        </button>
      </form>
    </motion.section>
  )
}