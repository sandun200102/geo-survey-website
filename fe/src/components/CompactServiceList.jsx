import React, { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Mountain, Search, Zap, Layers, Map, Compass, ArrowUpRight } from "lucide-react";

const surveyTypes = [
  { title: "Topographic Surveys", icon: <Mountain size={24} />, color: "#22d3ee", shadow: "shadow-cyan-500/20" },
  { title: "Geotechnical Investigation", icon: <Search size={24} />, color: "#34d399", shadow: "shadow-emerald-500/20" },
  { title: "Utility & GPR Mapping", icon: <Zap size={24} />, color: "#fbbf24", shadow: "shadow-amber-500/20" },
  { title: "Lidar & Aerial Photogrammetry", icon: <Layers size={24} />, color: "#a855f7", shadow: "shadow-purple-500/20" },
  { title: "Boundary & Cadastral Surveying", icon: <Map size={24} />, color: "#3b82f6", shadow: "shadow-blue-500/20" },
  { title: "Hydrographic Surveying", icon: <Compass size={24} />, color: "#2dd4bf", shadow: "shadow-teal-500/20" }
];

const ServiceCard = ({ survey, index }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative h-48 w-full"
    >
      {/* Enhanced Border Glow */}
      <div className="absolute -inset-[1px] rounded-[2.5rem] bg-gradient-to-br from-white/30 via-transparent to-white/10 group-hover:from-white/50 transition-all duration-500" />
      
      {/* Main Card Body: Solidified Background for Contrast */}
      <div 
        style={{ transform: "translateZ(50px)" }}
        className="relative h-full w-full rounded-[2.5rem] bg-slate-950/80 backdrop-blur-3xl border border-white/20 p-8 flex items-center gap-6 overflow-hidden transition-all duration-500 group-hover:bg-slate-900 group-hover:border-white/40 shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
      >
        {/* Animated Light Beam */}
        <div className="absolute -inset-x-20 top-0 h-[2px] bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-0 group-hover:opacity-100 group-hover:translate-y-48 transition-all duration-1000" />

        {/* Icon Container */}
        <div 
          className={`relative z-10 w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-500 ${survey.shadow} group-hover:shadow-[0_0_40px_-5px_rgba(255,255,255,0.4)]`}
          style={{ backgroundColor: `${survey.color}20`, border: `2px solid ${survey.color}60`, color: survey.color }}
        >
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            {survey.icon}
          </motion.div>
        </div>

        {/* Text Content */}
        <div className="flex flex-col flex-grow">
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: survey.color }} />
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] font-bold text-slate-300">
              Sector: Alpha_{index + 1}
            </span>
          </div>
          <h3 className="text-2xl font-bold text-white tracking-tight drop-shadow-md group-hover:translate-x-1 transition-transform duration-300">
            {survey.title}
          </h3>
        </div>

        {/* Aesthetic Corner Element */}
        <div className="absolute bottom-6 right-8 text-white/20 group-hover:text-white/60 group-hover:rotate-12 transition-all duration-500">
          <ArrowUpRight size={24} />
        </div>
      </div>
    </motion.div>
  );
};

export default function ProfessionalServiceList() {
  return (
    <div className="relative min-h-screen w-full bg-slate-800 overflow-hidden py-32 px-6">
      
      {/* Decorative Blobs (Kept from original) */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 blur-[150px] rounded-full animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 blur-[150px] rounded-full animate-pulse" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <header className="mb-20 text-center">
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            className="h-[1px] w-40 bg-gradient-to-r from-transparent via-cyan-400 to-transparent mx-auto mb-8"
          />
          <h1 className="text-7xl font-black text-white tracking-tighter mb-6 drop-shadow-2xl">
            CORE <span className="italic font-light text-blue-200/50">ENGINEERING</span>
          </h1>
          <p className="text-white/80 font-mono tracking-widest text-sm uppercase bg-black/20 backdrop-blur-sm inline-block px-4 py-1 rounded-full">
            Advancing Infrastructure Through Precision Data
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {surveyTypes.map((survey, index) => (
            <ServiceCard key={index} survey={survey} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}