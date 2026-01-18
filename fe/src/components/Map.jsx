import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import React, { useEffect, useState } from "react";
import { useAuthStore } from "../store/authStore";
import { motion, AnimatePresence } from "framer-motion";
import "leaflet/dist/leaflet.css";
import projectStore from "../store/projectStore";
import permissionStore from "../store/permissionStore";
import ProjectDisplay from "./ProjectDisplay";
import { TbSearch, TbMapPin, TbInfoCircle, TbTag, TbLayoutGrid, TbMap, TbX } from "react-icons/tb";

// Custom Marker Icons
const createIcon = (url) => L.icon({
  iconUrl: url,
  iconSize: [38, 38],
  iconAnchor: [19, 38],
  popupAnchor: [0, -38],
});

const icons = {
  approved: createIcon("/images/accept.png"),
  pending: createIcon("/images/pending.png"),
  locked: createIcon("/images/locked.png"),
};

export default function Map() {
  const { user } = useAuthStore();
  const [locations, setLocations] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProjectName, setSelectedProjectName] = useState(null);
  const [allPermissions, setAllPermissions] = useState([]);
  const [viewingProject, setViewingProject] = useState(false);
  const [viewMode, setViewMode] = useState("map"); // 'map' or 'grid'

  const refreshPermissions = async () => {
    try {
      const perms = await permissionStore.fetchPermission();
      setAllPermissions(perms);
    } catch (error) { console.error(error); }
  };

  useEffect(() => {
    refreshPermissions();
    const fetchProjects = async () => {
      try {
        const projects = await projectStore.fetchProject();
        setLocations(projects.map(proj => ({
          id: proj._id,
          name: proj.projectName,
          lat: parseFloat(proj.latitude),
          lng: parseFloat(proj.longitude),
          locationName: proj.location,
          description: proj.description,
          type: proj.type
        })));
      } catch (err) { console.error(err); }
    };
    fetchProjects();
  }, []);

  const requestPermission = async (loc) => {
    if (!user) return alert("Please log in.");
    try {
      await permissionStore.createPermission({
        userId: user._id,
        userName: `${user.firstName} ${user.lastName}`,
        permissionId: Math.floor(100000 + Math.random() * 900000),
        userEmail: user.email,
        projectId: loc.id,
        projectName: loc.name,
        permissionStatus: "pending",
      });
      await refreshPermissions();
    } catch (error) { alert("Error sending request."); }
  };

  const filteredLocations = locations.filter(loc =>
    loc.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (viewingProject && selectedProjectName) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="fixed inset-0 z-[5000] bg-white flex flex-col"
      >
        <div className="bg-transparent p-5 flex justify-between items-center text-white shadow-2xl">
          <button 
            onClick={() => setViewingProject(false)}
            className="group flex items-center gap-2 bg-red-700/70 mt-15 hover:bg-red-500 px-5 py-2 rounded-full transition-all duration-300"
          >
            <span className="font-bold">Exit Project</span>
            <TbX className="group-hover:rotate-90 transition-transform text-xl" />
          </button>
        </div>
        <div className="flex-grow overflow-auto bg-gray-50">
          <ProjectDisplay projectName={selectedProjectName} />
        </div>
      </motion.div>
    );
  }

  return (
    <div className="relative w-full h-[85vh] md:h-[800px] overflow-hidden rounded-3xl border border-gray-200 shadow-2xl bg-slate-50">
      
      {/* --- TOP LEFT: SEARCH BAR --- */}
      <div className="absolute top-6 left-6 z-[1000] w-64 md:w-96">
        <div className="relative shadow-xl rounded-2xl overflow-hidden">
          <input
            type="text"
            placeholder="Search projects..."
            className="w-full p-4 pl-12 bg-white/95 backdrop-blur-md border-none outline-none text-slate-800 font-medium placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500 transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <TbSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-600 text-xl" />
        </div>
      </div>

      {/* --- TOP RIGHT: CONTROL CLUSTER (Legend + View Switcher) --- */}
      <div className="absolute top-6 right-6 z-[1000] flex flex-col items-end gap-4">
        
        {/* VIEW SWITCHER */}
        <div className="flex bg-white/95 backdrop-blur-md p-1.5 rounded-2xl shadow-xl border border-gray-100">
          <button 
            onClick={() => setViewMode("map")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-sm transition-all duration-300 ${viewMode === "map" ? "bg-blue-600 text-white shadow-lg" : "text-slate-500 hover:bg-gray-100"}`}
          >
            <TbMap className="text-lg" /> Map
          </button>
          <button 
            onClick={() => setViewMode("grid")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-sm transition-all duration-300 ${viewMode === "grid" ? "bg-blue-600 text-white shadow-lg" : "text-slate-500 hover:bg-gray-100"}`}
          >
            <TbLayoutGrid className="text-lg" /> Grid
          </button>
        </div>

        {/* LEGEND */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="hidden md:flex flex-col gap-3 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-gray-100 text-[10px] uppercase tracking-wider font-bold text-slate-600"
        >
          <div className="flex items-center gap-3"><img src="/images/accept.png" className="w-5 h-5" alt="v"/> Approved</div>
          <div className="flex items-center gap-3"><img src="/images/pending.png" className="w-5 h-5" alt="v"/> Pending</div>
          <div className="flex items-center gap-3"><img src="/images/locked.png" className="w-5 h-5" alt="v"/> Locked</div>
        </motion.div>
      </div>

      {/* --- MAIN CONTENT AREA --- */}
      <AnimatePresence mode="wait">
        {viewMode === "map" ? (
          <motion.div 
            key="map-view"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="h-full w-full"
          >
            <MapContainer 
              center={[7.8731, 80.7718]} 
              zoom={7.3} 
              className="h-full w-full z-0" 
              zoomControl={false}
            >
              <TileLayer url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png" />
              {filteredLocations.map((loc) => {
                const isApproved = allPermissions.some(p => p.projectId === loc.id && p.userId === user?._id && p.permissionStatus === "accept");
                const isPending = allPermissions.some(p => p.projectId === loc.id && p.userId === user?._id && p.permissionStatus === "pending");
                let currentIcon = isApproved ? icons.approved : isPending ? icons.pending : icons.locked;

                return (
                  <Marker key={loc.id} position={[loc.lat, loc.lng]} icon={currentIcon}>
                    <Popup className="custom-popup">
                      <div className="p-2 min-w-[200px]">
                        <h3 className="font-black text-slate-800 text-base mb-2">{loc.name}</h3>
                        <div className="space-y-1.5 mb-4 text-xs text-slate-600">
                          <div className="flex items-center gap-2"><TbMapPin className="text-blue-500" /> {loc.locationName}</div>
                          <div className="flex items-center gap-2"><TbTag className="text-blue-500" /> {loc.type || "General"}</div>
                        </div>
                        {isApproved ? (
                          <button onClick={() => { setSelectedProjectName(loc.name); setViewingProject(true); }} className="w-full bg-green-500 text-white py-2 rounded-lg font-bold text-xs">Enter Space</button>
                        ) : isPending ? (
                          <div className="w-full py-2 bg-amber-50 text-amber-600 rounded-lg text-center text-[10px] font-bold">Pending Approval</div>
                        ) : (
                          <button onClick={() => requestPermission(loc)} className="w-full bg-slate-800 text-white py-2 rounded-lg font-bold text-xs">Request Access</button>
                        )}
                      </div>
                    </Popup>
                  </Marker>
                );
              })}
            </MapContainer>
          </motion.div>
        ) : (
          <motion.div 
            key="grid-view"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
            className="h-full w-full overflow-y-auto p-6 pt-24 bg-gray-50"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto pb-10">
              {filteredLocations.map((loc) => {
                const isApproved = allPermissions.some(p => p.projectId === loc.id && p.userId === user?._id && p.permissionStatus === "accept");
                const isPending = allPermissions.some(p => p.projectId === loc.id && p.userId === user?._id && p.permissionStatus === "pending");
                
                return (
                  <div key={loc.id} className="bg-green-50 rounded-3xl border border-gray-100 p-6 shadow-sm hover:shadow-xl transition-all flex flex-col">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="font-black text-slate-800 text-xl">{loc.name}</h3>
                      <img src={isApproved ? "/images/accept.png" : isPending ? "/images/pending.png" : "/images/locked.png"} className="w-8 h-8 object-contain" alt="status" />
                    </div>
                    <div className="space-y-2 flex-grow mb-6 text-sm text-slate-600">
                      <div className="flex items-center gap-2"><TbMapPin className="text-blue-500" /> {loc.locationName}</div>
                      <p className="text-slate-600 line-clamp-2 italic p-3 bg-blue-200 rounded">{loc.type}</p>
                    </div>
                    {isApproved ? (
                      <button onClick={() => { setSelectedProjectName(loc.name); setViewingProject(true); }} className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold shadow-lg shadow-blue-100">Open Project</button>
                    ) : isPending ? (
                      <div className="w-full py-3 bg-amber-50 text-amber-600 rounded-xl font-bold text-center text-sm border border-amber-100">Waiting for Approval</div>
                    ) : (
                      <button onClick={() => requestPermission(loc)} className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold">Request Access</button>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}