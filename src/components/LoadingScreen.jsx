import { motion } from 'framer-motion';
import siteConfig from '../config/siteConfig';

export default function LoadingScreen({ onComplete }) {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-navy-950"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      onAnimationComplete={() => {
        setTimeout(onComplete, 1200);
      }}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="text-center"
      >
        <div className="w-20 h-20 mx-auto mb-6 rounded-full border-2 border-gold-500/30 flex items-center justify-center">
          <span className="font-display text-3xl font-bold text-gold-500">
            {siteConfig.personal.name.charAt(0)}
          </span>
        </div>
        <h1 className="font-display text-2xl text-white mb-2">
          {siteConfig.personal.name}
        </h1>
        <p className="text-navy-300 text-sm tracking-wide">
          Education Professional
        </p>
      </motion.div>

      <motion.div
        className="mt-10 w-48 h-0.5 bg-navy-800 rounded-full overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <motion.div
          className="h-full bg-gradient-to-r from-gold-500 to-gold-400 rounded-full"
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 1, ease: 'easeInOut' }}
        />
      </motion.div>
    </motion.div>
  );
}
