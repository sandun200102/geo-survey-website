import React, { useEffect, useState, useMemo } from "react";
import projectStore from "../store/projectStore";
import permissionStore from "../store/permissionStore";
import { useAuthStore } from "../store/authStore";
import ProjectFiles from "./ProjectDisplay"; // Your existing asset component
import { TbLockCheck, TbArrowLeft, TbLayoutGrid, TbMapPin } from "react-icons/tb";
import { motion, AnimatePresence } from "framer-motion";

const AccessibleProjects = () => {
  const { user } = useAuthStore();
  const [allProjects, setAllProjects] = useState([]);
  const [userPermissions, setUserPermissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        // 1. Fetch all project metadata
        const projects = await projectStore.fetchProject();
        setAllProjects(projects);

        // 2. Fetch permissions
        const perms = await permissionStore.fetchPermission();
        // Filter permissions only for this user and only "accept" status
        const approved = perms.filter(
          (p) => p.userId === user?._id && p.permissionStatus === "accept"
        );
        setUserPermissions(approved);
      } catch (err) {
        console.error("Failed to load accessible projects", err);
      } finally {
        setLoading(false);
      }
    };

    if (user?._id) loadData();
  }, [user]);

  // Merge the metadata with the approved permissions
  const authorizedProjects = useMemo(() => {
    return userPermissions.map((perm) => {
      const meta = allProjects.find((proj) => proj._id === perm.projectId || proj.projectName === perm.projectName);
      return {
        ...perm,
        metadata: meta || {}
      };
    });
  }, [userPermissions, allProjects]);

  if (selectedProject) {
    return (
      <div className="min-h-screen bg-slate-50">
        <div className="bg-white border-b sticky top-0 z-10 px-8 py-4 flex justify-between items-center">
          <button 
            onClick={() => setSelectedProject(null)}
            className="flex items-center gap-2 text-slate-600 hover:text-blue-600 font-bold transition-colors"
          >
            <TbArrowLeft className="text-xl" /> Back to Projects
          </button>
          <div className="text-right">
            <h2 className="text-xl font-black text-slate-800 uppercase">{selectedProject.projectName}</h2>
            <p className="text-[10px] text-blue-500 font-bold uppercase tracking-widest">Authorized Access Only</p>
          </div>
        </div>
        
        {/* Reuse your ProjectFiles component here */}
        <ProjectFiles projectName={selectedProject.projectName} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-8 md:p-12">
      <header className="max-w-7xl mx-auto mb-12">
        <div className="flex items-center gap-4 mb-2">
            <div className="p-3 bg-blue-600 text-white rounded-2xl shadow-lg shadow-blue-200">
                <TbLockCheck className="text-3xl" />
            </div>
            <div>
                <h1 className="text-4xl font-black text-slate-900 tracking-tight">Authorized Projects</h1>
                <p className="text-slate-500 font-medium">Projects you have been granted permission to view</p>
            </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 text-slate-400">
             <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4" />
             <p className="font-bold uppercase tracking-widest text-xs">Verifying Credentials...</p>
          </div>
        ) : authorizedProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {authorizedProjects.map((project) => (
              <motion.div
                key={project._id}
                whileHover={{ y: -5 }}
                className="bg-white rounded-[2rem] overflow-hidden shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col group cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div className="h-48 bg-slate-200 relative overflow-hidden">
                   {/* Background Decorative Element */}
                   <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 z-0" />
                   <TbLayoutGrid className="absolute bottom-[-20px] right-[-20px] text-9xl text-white/20 rotate-12" />
                   
                   <div className="absolute inset-0 flex items-center justify-center">
                        <span className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-xl text-xs font-black uppercase tracking-tighter shadow-sm">
                            {project.metadata?.type || "Standard Project"}
                        </span>
                   </div>
                </div>

                <div className="p-8 flex flex-col flex-1">
                  <h3 className="text-2xl font-black text-slate-800 mb-2 group-hover:text-blue-600 transition-colors">
                    {project.projectName}
                  </h3>
                  
                  <div className="flex items-center gap-2 text-slate-500 mb-4">
                    <TbMapPin className="text-blue-500" />
                    <span className="text-sm font-medium">{project.metadata?.location || "Location not specified"}</span>
                  </div>

                  <p className="text-xs text-slate-400 line-clamp-2 mb-6 italic">
                    {project.metadata?.description || "No description provided for this authorized project."}
                  </p>

                  <div className="mt-auto pt-6 border-t border-slate-50 flex justify-between items-center">
                    <div className="flex flex-col">
                        <span className="text-[10px] text-slate-400 font-bold uppercase">Permission ID</span>
                        <span className="text-xs font-mono font-bold text-slate-600">#{project.permissionId}</span>
                    </div>
                    <button className="bg-slate-900 text-white px-5 py-2 rounded-xl text-xs font-bold hover:bg-blue-600 transition-all">
                        View Files
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-[3rem] p-16 text-center shadow-sm border border-slate-100">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
                <TbLockCheck className="text-4xl" />
            </div>
            <h3 className="text-2xl font-black text-slate-800 mb-2">No Access Granted</h3>
            <p className="text-slate-500 max-w-md mx-auto mb-8">
              You haven't been granted access to any projects yet. Please use the map to request permission from an administrator.
            </p>
            <button 
              onClick={() => window.location.href = '/map'} 
              className="bg-blue-600 text-white px-8 py-3 rounded-2xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all"
            >
              Go to Map
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AccessibleProjects;