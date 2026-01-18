import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, BarChart3, ChevronRight } from "lucide-react";

const videoProjects = [
  { 
    id: 1, 
    name: "images/vid1.mp4", 
    title: "Topographic Analysis", 
    category: "Geo Survey", 
    color: "#22d3ee",
    metrics: ["98.2% Accuracy", "12GB LiDAR Data", "Point Cloud V4"]
  },
  { 
    id: 2, 
    name: "images/vid2.mp4", 
    title: "Lidar Point Cloud", 
    category: "Infrastructure", 
    color: "#34d399",
    metrics: ["Real-time Mesh", "Drone-Captured", "Thermal Overlay"]
  },
  { 
    id: 3, 
    name: "images/vid3.mp4", 
    title: "Volumetric Mapping", 
    category: "Data Analysis", 
    color: "#a855f7",
    metrics: ["Stockpile Volume", "RTK GPS Sync", "± 2cm Precision"]
  },
];

export default function ProfessionalStepSlider() {
  const [index, setIndex] = useState(0);
  const [selectedVideo, setSelectedVideo] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % videoProjects.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const current = videoProjects[index];

  return (
    <div className="w-full bg-transparent py-4 md:py-12 flex flex-col items-center overflow-hidden">
      
      {/* 1. TOP HEADER SECTION */}
      <div className="w-full max-w-7xl px-4 md:px-8 mb-6 md:mb-12 flex justify-between items-end">
        <motion.div
          key={`header-${index}`}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-black text-blue-950 tracking-tighter italic leading-none">
            PROJECT <span className="text-green-700" style={{ WebkitTextStroke: "1px rgba(255,255,255,0.3)" }}>REALITY</span>
          </h1>
        </motion.div>

        {/* Dynamic Number Indicator */}
        <div className="flex items-baseline gap-2 md:gap-4 font-black">
          <span className="text-2xl md:text-5xl text-blue-600 italic">0{index + 1}</span>
          <div className="h-4 md:h-8 w-[1px] bg-blue-600 rotate-12" />
          <span className="text-sm md:text-xl text-blue-800 italic">0{videoProjects.length}</span>
        </div>
      </div>

      {/* 2. MAIN VIEWPORT */}
      <div className="relative w-full max-w-7xl px-4 md:px-8 flex flex-col lg:flex-row gap-6">
        
        {/* LEFT SIDE: Metrics Panel (Visible on Desktop, hidden or reflowed on mobile) */}
        <div className="order-2 lg:order-1 flex flex-row lg:flex-col gap-3 md:gap-4 w-full lg:w-64 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0">
          {current.metrics.map((metric, i) => (
            <motion.div
              key={`${index}-${i}`}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="flex-shrink-0 p-3 md:p-4 rounded-xl md:rounded-2xl bg-white/40 border border-white/20 backdrop-blur-md flex items-center gap-3"
            >
              <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: current.color }} />
              <span className="text-[12px] md:text-[15px] font-mono text-black uppercase tracking-tighter whitespace-nowrap">{metric}</span>
            </motion.div>
          ))}
          
          <div className="hidden lg:flex mt-auto p-4 rounded-2xl border border-dashed border-white/20 flex-col gap-2">
            <div className="flex justify-between items-center opacity-40">
              <BarChart3 size={14} className="text-green-900" />
              <span className="text-[9px] text-blue-900 font-mono">LIVE_STREAM</span>
            </div>
            <div className="flex gap-1">
              {[...Array(12)].map((_, i) => (
                <motion.div 
                  key={i}
                  animate={{ height: [5, 13, 5] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.1 }}
                  className="w-1 bg-green-900 rounded-full"
                />
              ))}
            </div>
          </div>
        </div>

        {/* CENTER: The Video Window */}
        <div className="order-1 lg:order-2 relative flex-grow aspect-square md:aspect-video lg:aspect-[16/8] rounded-[2rem] md:rounded-[3.5rem] overflow-hidden group shadow-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, filter: "brightness(0.5) blur(10px)" }}
              animate={{ opacity: 1, filter: "brightness(1) blur(0px)" }}
              exit={{ opacity: 0, filter: "brightness(2) blur(20px)" }}
              transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
              className="relative w-full h-full"
            >
              <div 
                className="absolute inset-0 opacity-20 blur-[100px] transition-colors duration-1000"
                style={{ backgroundColor: current.color }}
              />

              <video
                src={`/${current.name}`}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-[10s] ease-linear"
              />

              <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-tr from-black/90 via-black/20 to-transparent" />
              
              {/* Corner Brackets - Hidden on small mobile */}
              <div className="absolute top-6 left-6 md:top-10 md:left-10 w-12 h-12 md:w-20 md:h-20 border-t-2 border-l-2 border-white/20 rounded-tl-2xl md:rounded-tl-3xl pointer-events-none" />
              <div className="absolute bottom-6 right-6 md:bottom-10 md:right-10 w-12 h-12 md:w-20 md:h-20 border-b-2 border-r-2 border-white/20 rounded-br-2xl md:rounded-br-3xl pointer-events-none" />

              {/* Text Centerpieces */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-12 lg:p-16">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="px-2 py-1 md:px-3 md:py-1 rounded-full bg-white/10 border border-white/10 backdrop-blur-md">
                      <span className="text-[8px] md:text-[10px] font-mono font-bold text-white uppercase tracking-widest">{current.category}</span>
                    </div>
                  </div>
                  <h3 className="text-3xl sm:text-5xl md:text-7xl font-black text-white mb-4 md:mb-8 tracking-tighter uppercase leading-[0.9]">
                    {current.title.split(" ").map((word, i) => (
                      <span key={i} className={i === 1 ? "block opacity-60 font-light italic" : "block"}>{word} </span>
                    ))}
                  </h3>
                  
                  <motion.button
                    whileHover={{ scale: 1.02, x: 5 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedVideo(current)}
                    className="flex items-center gap-3 md:gap-6 bg-white py-3 px-6 md:py-4 md:px-10 rounded-full group/btn overflow-hidden relative"
                  >
                    <span className="text-black text-xs md:text-base font-black tracking-tighter z-10">ANALYSIS_REPORT</span>
                    <div className="bg-black p-1.5 md:p-2 rounded-full z-10 group-hover/btn:rotate-45 transition-transform duration-500">
                      <ChevronRight size={16} className="text-white md:w-5 md:h-5" />
                    </div>
                    <div className="absolute inset-0 bg-cyan-400 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500" />
                  </motion.button>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Progress Scrubber */}
          <div className="absolute bottom-0 left-0 w-full h-1.5 md:h-2 bg-white/5 backdrop-blur-md">
            <motion.div 
              key={`progress-${index}`}
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 6, ease: "linear" }}
              className="h-full bg-gradient-to-r from-transparent via-white to-transparent opacity-50 shadow-[0_0_15px_white]"
            />
          </div>
        </div>
      </div>

      {/* 3. FULL SCREEN MODAL */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-3xl p-4 md:p-8"
          >
            {/* Modal Header */}
            <div className="absolute top-4 left-4 md:top-10 md:left-10 flex items-center gap-4">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/20 flex items-center justify-center text-white font-mono text-xs md:sm">
                0{selectedVideo.id}
              </div>
              <span className="text-white/60 font-mono tracking-widest text-[10px] md:text-xs uppercase hidden sm:block">
                {selectedVideo.title}
              </span>
            </div>
            
            <button 
              onClick={() => setSelectedVideo(null)}
              className="absolute top-4 right-4 md:top-10 md:right-10 p-3 md:p-5 rounded-full bg-white text-black hover:scale-110 transition-transform z-[110]"
            >
              <X size={20} className="md:w-6 md:h-6" strokeWidth={3} />
            </button>
            
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-full max-w-6xl aspect-video rounded-2xl md:rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl"
            >
              <video src={`/${selectedVideo.name}`} controls autoPlay className="w-full h-full object-cover" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}