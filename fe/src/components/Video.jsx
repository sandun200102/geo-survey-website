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
    name: "images/vid1.mp4", 
    title: "Lidar Point Cloud", 
    category: "Infrastructure", 
    color: "#34d399",
    metrics: ["Real-time Mesh", "Drone-Captured", "Thermal Overlay"]
  },
  { 
    id: 3, 
    name: "images/vid1.mp4", 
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
    <div className="w-full bg-transparent py-2 md:py-6 flex flex-col items-center overflow-hidden">
      
      {/* 1. TOP HEADER SECTION (Numbers Removed) */}
      <div className="w-full max-w-[95%] px-4 md:px-8 mb-6">
        <motion.div
          key={`header-${index}`}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-black text-blue-950 tracking-tighter italic leading-none">
            PROJECT <span className="text-green-700" style={{ WebkitTextStroke: "1px rgba(255,255,255,0.3)" }}>REALITY</span>
          </h1>
        </motion.div>
      </div>

      {/* 2. MAIN VIEWPORT */}
      <div className="relative w-full max-w-[95%] px-4 md:px-8 flex flex-col lg:flex-row gap-6">
        
        {/* LEFT SIDE: Metrics Panel */}
        <div className="order-2 lg:order-1 flex flex-row lg:flex-col gap-3 md:gap-4 w-full lg:w-72 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0">
          {current.metrics.map((metric, i) => (
            <motion.div
              key={`${index}-${i}`}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="flex-shrink-0 p-4 md:p-5 rounded-xl md:rounded-2xl bg-white/40 border border-white/20 backdrop-blur-md flex items-center gap-3"
            >
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: current.color }} />
              <span className="text-[12px] md:text-[16px] font-mono text-black uppercase tracking-tighter whitespace-nowrap font-bold">{metric}</span>
            </motion.div>
          ))}
          
          {/* Animated System Box */}
          <div className="hidden lg:flex mt-auto p-6 rounded-3xl border border-dashed border-white/40 flex-col gap-4 bg-white/5">
            <div className="flex justify-between items-center opacity-60">
              <BarChart3 size={18} className="text-green-900" />
              <span className="text-[10px] text-blue-900 font-mono font-bold">SYSTEM_DATA</span>
            </div>
            <div className="flex gap-1.5 items-end h-12">
              {[...Array(15)].map((_, i) => (
                <motion.div 
                  key={i}
                  animate={{ height: [10, 40, 15] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.1 }}
                  className="w-1.5 bg-green-700/50 rounded-full"
                />
              ))}
            </div>
          </div>
        </div>

        {/* CENTER: LARGE Video Window */}
        <div className="order-1 lg:order-2 relative flex-grow min-h-[450px] lg:h-[78vh] rounded-[2.5rem] md:rounded-[4rem] overflow-hidden group shadow-[0_50px_100px_-20px_rgba(0,0,0,0.6)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, filter: "brightness(0.5) blur(10px)" }}
              animate={{ opacity: 1, filter: "brightness(1) blur(0px)" }}
              exit={{ opacity: 0, filter: "brightness(2) blur(20px)" }}
              transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
              className="relative w-full h-full"
            >
              {/* Glow Effect */}
              <div 
                className="absolute inset-0 opacity-30 blur-[120px] transition-colors duration-1000"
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

              {/* Dark Overlay for Text Readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              
              {/* Decorative Corner Brackets */}
              <div className="absolute top-10 left-10 w-24 h-24 border-t-2 border-l-2 border-white/30 rounded-tl-3xl pointer-events-none" />
              <div className="absolute bottom-10 right-10 w-24 h-24 border-b-2 border-r-2 border-white/30 rounded-br-3xl pointer-events-none" />

              {/* Video Text Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-16 lg:p-20">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="px-4 py-1 rounded-full bg-white/20 border border-white/20 backdrop-blur-xl">
                      <span className="text-[10px] md:text-xs font-mono font-bold text-white uppercase tracking-[0.3em]">{current.category}</span>
                    </div>
                  </div>
                  <h3 className="text-4xl sm:text-6xl md:text-8xl font-black text-white mb-6 md:mb-10 tracking-tighter uppercase leading-[0.85]">
                    {current.title.split(" ").map((word, i) => (
                      <span key={i} className={i === 1 ? "block opacity-50 font-light italic" : "block"}>{word} </span>
                    ))}
                  </h3>
                  
                  <motion.button
                    whileHover={{ scale: 1.05, x: 10 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedVideo(current)}
                    className="flex items-center gap-6 bg-white py-4 px-10 md:py-6 md:px-14 rounded-full group/btn overflow-hidden relative shadow-2xl"
                  >
                    <span className="text-black text-sm md:text-lg font-black tracking-tighter z-10">OPEN_EXPANDED_VIEW</span>
                    <div className="bg-black p-2 rounded-full z-10 group-hover/btn:rotate-45 transition-transform duration-500">
                      <ChevronRight size={20} className="text-white" />
                    </div>
                    <div className="absolute inset-0 bg-cyan-400 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500" />
                  </motion.button>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Progress Scrubber (Timeline) */}
          <div className="absolute bottom-0 left-0 w-full h-2 md:h-3 bg-white/10 backdrop-blur-md">
            <motion.div 
              key={`progress-${index}`}
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 6, ease: "linear" }}
              className="h-full bg-white shadow-[0_0_20px_white]"
            />
          </div>
        </div>
      </div>
      
      {/* Fullscreen Modal View */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black p-0 md:p-4"
          >
            <button 
              onClick={() => setSelectedVideo(null)}
              className="absolute top-6 right-6 p-4 rounded-full bg-white text-black hover:scale-110 transition-transform z-[110] shadow-xl"
            >
              <X size={24} strokeWidth={3} />
            </button>
            
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-full h-full md:rounded-[2rem] overflow-hidden"
            >
              <video src={`/${selectedVideo.name}`} controls autoPlay className="w-full h-full object-cover" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}