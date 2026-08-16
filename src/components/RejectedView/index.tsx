import { motion } from 'framer-motion'
import './styles.scss'

type RejectedViewProps = {
  onBack: () => void
}

export default function RejectedView({ onBack }: RejectedViewProps) {
  return (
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

      <button type="button" className="submit back" onClick={onBack}>
        Go back
      </button>
    </motion.section>
  )
}