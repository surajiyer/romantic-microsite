import { motion } from 'framer-motion'
import RoseBouquet from './RoseBouquet.tsx'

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
  )
}
