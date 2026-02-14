import React from 'react';
import { motion } from 'motion/react';
import { Heart } from 'lucide-react';

export const HeartBackground: React.FC = () => {
  const hearts = Array.from({ length: 20 });

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10 bg-gradient-to-br from-pink-50 to-white">
      {hearts.map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            opacity: 0, 
            scale: 0, 
            x: Math.random() * 100 + 'vw', 
            y: '110vh' 
          }}
          animate={{
            opacity: [0, 0.7, 0],
            scale: [0, Math.random() * 1.5 + 0.5, 0],
            y: '-20vh',
            x: `calc(${Math.random() * 100}vw + ${Math.random() * 200 - 100}px)`
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            delay: Math.random() * 15,
            ease: "linear"
          }}
          className="absolute"
        >
          <Heart 
            size={Math.random() * 24 + 16} 
            className="text-pink-200 fill-pink-200" 
          />
        </motion.div>
      ))}
    </div>
  );
};
