import { motion } from 'framer-motion'
import './styles.scss'

type DevViewProps = {
  onBack: () => void
}

export default function DevView({ onBack }: DevViewProps) {
  return (
    <motion.section
      key="dev"
      className="card dev"
      initial={{ opacity: 0, scale: 0.9, filter: 'blur(8px)' }}
      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0, scale: 0.9, filter: 'blur(8px)' }}
      transition={{ duration: 0.7, ease: 'easeInOut' }}
    >
      <motion.h2
        className="love-note"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.7 }}
      >
        He is thinking about you, forever and always
      </motion.h2>

      <button type="button" className="submit back" onClick={onBack}>
        Go back
      </button>
    </motion.section>
  )
}