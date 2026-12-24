import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader({ show }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #102343 0%, #17479E 50%, #006B43 100%)' }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
          <motion.div
            initial={{ scale: 0, rotate: -30 }}
            animate={{ scale: [0, 1.2, 1], rotate: [-30, 10, 0] }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="mb-6"
          >
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
              <motion.path
                d="M45 5L15 45H38L35 75L65 35H42L45 5Z"
                fill="url(#bolt-grad)"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              />
              <defs>
                <linearGradient id="bolt-grad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#80BC41" />
                  <stop offset="100%" stopColor="#17479E" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="text-white text-3xl font-bold tracking-wider mb-2"
          >
            LUMINOUS
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-[#80BC41] text-sm tracking-widest uppercase"
          >
            Power Solutions
          </motion.p>

          <motion.div className="mt-8 w-48 h-1 bg-white/20 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: 'linear-gradient(90deg, #80BC41, #17479E)' }}
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.8, ease: 'easeInOut' }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
