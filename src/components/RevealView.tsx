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

      <motion.figure
        className="memory"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.8, ease: 'easeOut' }}
      >
        <img
          src="https://images.pixieset.com/334620511/f0fbec7864b807a41bf2e75b9771f62c-xxlarge.jpg"
          alt="A favorite memory of Sneha and Suraj"
        />
        <figcaption>
          <span>A memory I think about, always.</span>
          Some moments never really leave you. This is one of mine.
        </figcaption>
      </motion.figure>

      <motion.div
        className="bouquet"
        initial={{ opacity: 0, y: 40, scale: 0.7 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 1.4, duration: 0.9, ease: 'easeOut' }}
      >
        <img src="/rose.svg" alt="A bouquet of red roses" />
      </motion.div>
    </motion.section>
  )
}
