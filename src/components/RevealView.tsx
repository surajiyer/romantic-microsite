import { motion } from 'framer-motion'

export default function RevealView() {
  return (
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
        Love you, blueberry!
      </motion.h2>

      <motion.div
        className="bouquet"
        initial={{ opacity: 0, y: 40, scale: 0.7 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.9, ease: 'easeOut' }}
      >
        <img src="/rose.svg" alt="A bouquet of red roses" />
      </motion.div>
    </motion.section>
  )
}
