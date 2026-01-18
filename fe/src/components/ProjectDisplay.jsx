import React, { useState, useEffect } from "react";
import axios from "axios";
import { useAuthStore } from "../store/authStore";
import projectStore from "../store/projectStore"; // IMPORT PROJECT STORE
import { TbFileUnknown, TbEye, TbLoader2, TbLock, TbInfoCircle } from "react-icons/tb";
import { Link } from "react-router-dom";

const API_URL = import.meta.env.MODE === "development" 
  ? import.meta.env.VITE_API_URL_DEV 
  : import.meta.env.VITE_API_URL_PROD;
  axios.defaults.withCredentials = true;

const ProjectFiles = ({ projectName }) => {
  const { user } = useAuthStore();
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
  // NEW STATE FOR PROJECT DETAILS
  const [projectDetails, setProjectDetails] = useState(null);

  useEffect(() => {
    if (!projectName) return;

    const fetchAllData = async () => {
      setLoading(true);
      setError("");
      try {
        // 1. Fetch Files (Existing Logic)
        const fileResponse = await axios.get(
          `${API_URL}/projects/${encodeURIComponent(projectName)}`
        );
        if (fileResponse.data.status === "success") {
          setFiles(fileResponse.data.files || []);
        }

        // 2. Fetch Project Metadata from ProjectStore
        // We find the project in the list that matches the projectName prop
        const allProjects = await projectStore.fetchProject();
        const currentProject = allProjects.find(p => p.projectName === projectName);
        if (currentProject) {
          setProjectDetails(currentProject);
        }

      } catch (err) {
        setError("Failed to load project assets or details.");
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, [projectName]);

  const handleSecureView = (file) => {
    const extension = file.key.split(".").pop().toLowerCase();
    const isVideo = ["mp4", "webm", "ogg"].includes(extension);
    const win = window.open("", "_blank");
    const watermark = user ? `${user.firstName} ${user.lastName} (${user.email})` : "UNAUTHORIZED ACCESS";

    const content = `
      <html>
        <head>
          <title>Protected Viewer - ${projectName}</title>
          <style>
            body { margin:0; background:#000; display:flex; align-items:center; justify-content:center; height:100vh; overflow:hidden; font-family:sans-serif; }
            .watermark {
              position:fixed; top:50%; left:50%; transform:translate(-50%, -50%) rotate(-30deg);
              color:rgba(255,255,255,0.12); font-size:4vw; pointer-events:none; z-index:100;
              white-space:nowrap; font-weight:bold; text-transform:uppercase; border:1px solid rgba(255,255,255,0.05); padding:20px;
            }
            .media-container { position:relative; max-width:100%; max-height:100%; }
            video, img { max-width:100%; max-height:100vh; display:block; }
            video::-internal-media-controls-download-button { display:none; }
            video::-webkit-media-controls-enclosure { overflow:hidden; }
            video::-webkit-media-controls-panel { width: calc(100% + 30px); }
          </style>
        </head>
        <body oncontextmenu="return false;">
          <div class="watermark">${watermark}</div>
          <div class="media-container">
            ${isVideo ? `
              <video autoplay controls controlsList="nodownload nofullscreen" disablePictureInPicture oncontextmenu="return false;" style="pointer-events: auto;">
                <source src="${file.url}" type="video/${extension}">
              </video>
            ` : `
              <img src="${file.url}" style="pointer-events:none;" oncontextmenu="return false;" />
            `}
          </div>
        </body>
      </html>
    `;
    win.document.write(content);
    win.document.close();
  };

  const renderFilePreview = (file) => {
    const extension = file.key.split(".").pop().toLowerCase();
    const fileName = file.key.split("/").pop();
    const watermarkText = user ? `${user.firstName} ${user.lastName}` : "INTERNAL";

    if (["jpg", "jpeg", "png", "gif", "webp"].includes(extension)) {
      return (
        <div className="relative h-48 w-full overflow-hidden rounded-t-xl select-none group">
          <div className="absolute inset-0 z-30 bg-transparent" onContextMenu={(e) => e.preventDefault()}/>
          <div className="absolute inset-0 z-20 pointer-events-none flex items-center justify-center opacity-20">
            <div className="rotate-[-30deg] text-[10px] font-bold text-white whitespace-nowrap border border-white/20 px-2 uppercase">{watermarkText}</div>
          </div>
          <img src={file.url} alt={fileName} className="w-full h-full object-cover pointer-events-none" draggable="false" />
        </div>
      );
    }

    if (["mp4", "webm", "ogg"].includes(extension)) {
      return (
        <div className="relative h-48 w-full bg-black rounded-t-xl overflow-hidden flex items-center justify-center">
          <div className="absolute top-2 left-2 z-20 pointer-events-none opacity-50 text-[9px] text-white font-mono bg-red-600/80 px-2 py-0.5 rounded">PROTECTED</div>
          <video muted controlsList="nodownload" disablePictureInPicture onContextMenu={(e) => e.preventDefault()} className="w-full h-full object-contain">
            <source src={file.url} type={`video/${extension}`} />
          </video>
        </div>
      );
    }

    return (
      <div className="w-full h-48 flex items-center justify-center bg-slate-100 rounded-t-xl border-b text-slate-400">
        <TbFileUnknown className="text-5xl" />
      </div>
    );
  };

  return (
    <div className="p-5 max-w-7xl mx-auto">
      <div className="mb-8 border-b border-slate-200 pb-4 flex justify-between items-end">
        <h2 className="text-3xl font-black text-blue-800">{projectName}</h2>
        <div className="flex items-center gap-2 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
          <TbLock className="text-blue-500" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-600">{user?.email}</span>
        </div>
      </div>

      {/* NEW PROJECT DETAILS SECTION */}
      {projectDetails && (
        <div className="mb-10 grid grid-cols-1 md:grid-cols-3 gap-4 bg-blue-50/50 p-6 rounded-2xl border border-blue-100">
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">Project Identity</p>
            <p className="text-sm text-slate-500 capitalize">Type: {projectDetails.type}</p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">Location Data</p>
            <p className="text-sm font-semibold text-slate-700">{projectDetails.location}</p>
            <p className="text-xs text-slate-500 font-mono">
              {projectDetails.latitude}, {projectDetails.longitude}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">Description</p>
            <p className="text-sm text-slate-600 leading-relaxed italic">
              "{projectDetails.description || "No description provided."}"
            </p>
          </div>
        </div>
      )}

      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {files.map((file, index) => (
            <div key={file.key || index} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-lg transition-shadow">
              {renderFilePreview(file)}
              <div className="p-4">
                <p className="text-xs font-bold text-slate-600 truncate mb-4">{file.key.split("/").pop()}</p>
                <button
                  onClick={() => handleSecureView(file)}
                  className="flex items-center justify-center gap-2 w-full bg-slate-900 hover:bg-blue-600 text-white py-2.5 rounded-lg text-xs font-bold transition-all"
                >
                  <TbEye className="text-base" />
                  Protected View
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      {loading && <div className="py-20 text-center text-slate-400 animate-pulse font-bold uppercase tracking-widest">Loading Secure Vault...</div>}
    </div>
  );
};

export default ProjectFiles;