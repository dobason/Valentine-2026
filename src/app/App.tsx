import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, HeartHandshake, Music, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { HeartBackground } from './components/heart-background';
import { CountdownTimer } from './components/countdown-timer';
import { PhotoGallery } from './components/photo-gallery';

export default function App() {
  const [answered, setAnswered] = useState(false);
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [hasHoveredNo, setHasHoveredNo] = useState(false);

  const handleYes = () => {
    setAnswered(true);
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff69b4', '#ff1493', '#ffc0cb', '#ffffff']
    });
  };

  const handleNoHover = useCallback(() => {
    // Generate a random position within the viewport
    // We'll use viewport relative units or pixels
    // Let's use pixels but bounded by window size
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 50);
    
    setNoButtonPos({ x, y });
    setHasHoveredNo(true);
  }, []);

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-6 relative overflow-x-hidden">
      <HeartBackground />
      
      <main className="w-full max-w-2xl z-10 font-['Quicksand']">
        <AnimatePresence mode="wait">
          {!answered ? (
            <motion.div
              key="question"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white/30 backdrop-blur-xl border border-white/40 p-10 rounded-3xl shadow-2xl text-center space-y-8"
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="inline-block"
              >
                <Heart size={80} className="text-pink-500 fill-pink-500 mx-auto" />
              </motion.div>

              <h1 className="text-5xl md:text-6xl font-bold text-pink-600 font-['Dancing_Script']">
                Em cùng anh đón valentine chứ?
              </h1>

              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-4 relative">
                <button
                  onClick={handleYes}
                  className="px-10 py-4 bg-pink-500 hover:bg-pink-600 text-white rounded-full text-xl font-bold shadow-lg shadow-pink-200 transition-all hover:scale-110 active:scale-95 z-20"
                >
                  Dạ ❤️
                </button>

                <motion.button
                  style={hasHoveredNo ? { 
                    position: 'fixed', 
                    left: noButtonPos.x, 
                    top: noButtonPos.y,
                    zIndex: 50
                  } : {}}
                  onMouseEnter={handleNoHover}
                  className={`px-10 py-4 bg-gray-100/80 backdrop-blur-sm text-gray-600 rounded-full text-xl font-bold shadow-md transition-all ${!hasHoveredNo ? 'relative' : ''}`}
                >
                  Khônggg 😢
                </motion.button>
              </div>

              <div className="pt-8 space-y-4">
                <p className="text-pink-400 font-medium italic">Hành trình mình đi qua</p>
                <CountdownTimer />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="letter"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white/40 backdrop-blur-2xl border border-white/50 p-8 md:p-12 rounded-[2.5rem] shadow-2xl space-y-8"
            >
              <div className="flex justify-center">
                <div className="bg-pink-100 p-4 rounded-full">
                  <HeartHandshake size={48} className="text-pink-600" />
                </div>
              </div>

              <div className="space-y-6 text-center">
                <h2 className="text-4xl font-bold text-pink-700 font-['Dancing_Script']">Yêu em bé nhiều lắm 🎉</h2>
                
                <div className="max-w-md mx-auto text-pink-800 leading-relaxed font-['Dancing_Script'] text-2xl">
                  "Anh cảm ơn vì em đã yêu thương anh, đã quan tâm và luôn ở bên anh. Từ ngày em đến, cuộc sống của anh đỡ áp lực hơn mặc dù bên ngoài kia bao 
                  nhiêu thứ vẫn còn dang dở. Em đã dạy cho anh về tính nhẫn nhịn, về cách xin lỗi và tha thứ cho nhau. Anh mong anh sẽ sửa sai những lỗi lầm của mình để em 
                  cảm thấy yêu thương hơn. Anh yêu em nhiều lắm, em bé của anh ❤️"
                </div>

                <div className="flex justify-center gap-4 text-pink-500">
                  <Sparkles size={24} />
                  <Music size={24} />
                  <Heart size={24} fill="currentColor" />
                </div>
              </div>

              <div className="pt-4">
                <p className="text-center text-pink-600 font-medium mb-6 uppercase tracking-widest text-sm">Kỉ niệm tụi mình</p>
                <PhotoGallery />
              </div>

              <div className="text-center pt-4">
                <button 
                  onClick={() => setAnswered(false)}
                  className="text-pink-400 hover:text-pink-600 text-sm underline transition-colors"
                >
                  Back to start
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="mt-12 text-pink-400/60 text-sm font-medium z-10">
        Made with ❤️ for my favorite person
      </footer>
    </div>
  );
}
