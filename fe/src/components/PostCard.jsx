import React from "react"; 
import GetOneImage from "./GetOneImage";  

const PostCard = ({ title, image, description, onViewMore, onHire }) => {   
  return (    
    <div className="group relative w-full mb-4 px-4">
      {/* Background Decorative Glow (Visible on Hover) */}
      <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-1xl blur opacity-0 group-hover:opacity-20 transition duration-1000 group-hover:duration-200"></div>
      
      <div className="relative w-full bg-gradient-to-br from-green-100  to-white backdrop-blur-xl border border-gray-100 rounded-2xl overflow-hidden flex flex-col md:flex-row transition-all duration-500 ease-out hover:translate-y-[-2px] hover:shadow-[0_20px_50px_rgba(8,_112,_184,_0.1)]">              
        
        {/* 1. Image Section with Zoom & Overlay */}
        <div className="relative md:w-64 lg:w-80 shrink-0 h-48 md:h-50 overflow-hidden">         
          <div className="absolute inset-0 bg-black/10 z-10 group-hover:bg-transparent transition-colors duration-500"></div>
          <GetOneImage           
            imageKey={image}           
            className="object-cover w-full h-full transition-transform duration-1000 ease-in-out group-hover:scale-110"         
          />         
          
          {/* Status Badge */}
          <div className="absolute top-3 left-3 z-20">
            <span className="flex items-center gap-1.5 bg-white/90 backdrop-blur-md text-[10px] font-bold text-blue-600 px-2 py-1 rounded-lg shadow-sm border border-blue-50">
              <span className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-pulse"></span>
              ACTIVE
            </span>
          </div>
        </div>         

        {/* 2. Content Area */} 
        <div className="flex-1 flex flex-col md:flex-row items-center justify-between px-8 py-4 md:py-0 gap-6">         
          
          <div className="flex-1 min-w-0 py-2">
            <h2 className="text-xl md:text-2xl font-bold text-slate-800 tracking-tight transition-colors duration-300 group-hover:text-green-600">           
              {title}         
            </h2>         
            
            {/* <p className="text-slate-500 text-sm md:text-base font-medium line-clamp-1 mt-1 group-hover:text-slate-700 transition-colors duration-300">
              {description}
            </p>           */}

            {/* Micro-tags (Added for beauty) */}
            <div className="flex gap-4 mt-2 opacity-60 group-hover:opacity-100 transition-opacity">
              <span className="text-[11px] font-semibold text-slate-400">#Creative</span>
              <span className="text-[11px] font-semibold text-slate-400">#Verified</span>
              <span className="text-[11px] font-semibold text-slate-400">#Design</span>
            </div>
          </div>

          {/* 3. High-End Action Buttons */} 
          <div className="flex items-center gap-3 shrink-0 pb-4 md:pb-0">           
            <button             
              onClick={onViewMore}             
              className="relative px-6 bg-white py-2.5 text-sm font-bold text-green-700 transition-all duration-300 hover:text-blue-600 group/btn"           
            >             
              View Details
              <span className="absolute bottom-1 left-6 right-6 h-0.5 bg-blue-600 scale-x-0 group-hover/btn:scale-x-100 transition-transform duration-300 origin-left"></span>
            </button>           
            
            <button             
              onClick={onHire}             
              className="group/hire relative overflow-hidden bg-slate-900 text-white px-8 py-3 rounded-xl font-bold text-sm transition-all duration-300 hover:bg-blue-600 hover:ring-4 hover:ring-blue-100 active:scale-95 shadow-lg shadow-slate-200"           
            >             
              <span className="relative z-10 flex items-center gap-2">
                Request Now
                <svg className="w-4 h-4 transition-transform group-hover/hire:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
              </span>
            </button>         
          </div>       
        </div>     
      </div>     
    </div>   
  ); 
};   

export default PostCard;