import React, { useEffect, useState, useRef, useMemo } from "react";
import { useProjectStore } from "../store/projectUploadStore";
import { useAuthStore } from "../store/authStore";
import projectStore from "../store/projectStore";

const ProjectViewer = () => {
  const {
    projects,
    loadingProjects,
    loadingFiles,
    modalProject,
    currentFileIndex,
    fetchProjects,
    loadFiles,
    appendFiles,
    deleteProject,
    setModalProject,
    setCurrentFileIndex,
  } = useProjectStore();

  const { user } = useAuthStore();
  
  const [searchTerm, setSearchTerm] = useState("");
  const [projectToDelete, setProjectToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  
  const [editingProject, setEditingProject] = useState(null);
  const [editFormData, setEditFormData] = useState({ 
    projectName: "", 
    location: "", 
    projectId: "", 
    latitude: "",
    longitude: "",
    description : "",
    type : ""
  });
  const [isUpdating, setIsUpdating] = useState(false);
  
  const fileInputRef = useRef(null);

  useEffect(() => {
    fetchProjects();
    projectStore.fetchProject();
  }, [fetchProjects]);

  // Merge metadata from projectStore into the file projects list
  const detailedProjects = useMemo(() => {
    return projects
      .filter((p) => p.name.toLowerCase().includes(searchTerm.toLowerCase()))
      .map((fileProj) => {
        const meta = projectStore.state.ProjectList.find(
          (m) => m.projectName?.toLowerCase() === fileProj.name?.toLowerCase()
        );
        return { ...fileProj, meta };
      });
  }, [projects, searchTerm, projectStore.state.ProjectList]);

  // --- EDIT HANDLERS ---
  const openEditModal = (e, project) => {
    e.stopPropagation();
    const metaData = project.meta;

    if (!metaData) {
      alert("Error: Project metadata not found.");
      return;
    }

    setEditingProject(project);
    setEditFormData({ 
        projectName: metaData.projectName || project.name, 
        location: metaData.location || "",
        projectId: metaData.projectId || metaData._id || "", 
        latitude: metaData.latitude || "",
        longitude: metaData.longitude || "",
        description: metaData.description || "",
        type: metaData.type || ""
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!editFormData.projectId) {
        alert("Error: Unique Project ID is missing.");
        return;
    }
    setIsUpdating(true);
    try {
      await projectStore.editProject(editingProject.name, editFormData);
      await fetchProjects(); 
      await projectStore.fetchProject();
      setEditingProject(null);
      alert("Project updated successfully!");
    } catch (err) {
      alert(err.message || "Failed to update project.");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleOpenProject = async (projectName) => {
    setCurrentFileIndex(null);
    await loadFiles(projectName);
  };

  const handleFileSelection = async (e) => {
    if (e.target.files?.length > 0) {
      await appendFiles(modalProject.name, e.target.files);
      fileInputRef.current.value = ""; 
    }
  };

  const confirmDelete = async () => {
    if (!projectToDelete) return;
    setIsDeleting(true);
    try {
      await deleteProject(projectToDelete); 
      await projectStore.deleteProjectByName(projectToDelete);
      await fetchProjects(); 
      setProjectToDelete(null);
    } catch (err) {
      alert("Error deleting project.");
    } finally {
      setIsDeleting(false);
    }
  };

  const getFileType = (fileName) => {
    const ext = fileName?.split(".").pop()?.toLowerCase();
    if (["jpg", "jpeg", "png", "gif", "webp"].includes(ext)) return "image";
    if (["mp4", "webm", "ogg"].includes(ext)) return "video";
    return "other";
  };

  const renderThumbnail = (file, index) => {
    const type = getFileType(file?.fileName);
    const mediaClass = "w-full h-56 object-cover rounded-xl cursor-pointer hover:brightness-110 transition-all duration-500";
    return (
      <div className="relative overflow-hidden rounded-xl shadow-sm hover:shadow-lg transition-all" onClick={() => setCurrentFileIndex(index)}>
        {type === "image" ? (
          <img src={file?.url} alt="" className={mediaClass} />
        ) : (
          <video src={file?.url} className={mediaClass} muted />
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 p-3 md:p-0 text-slate-900 font-sans">
      <header className="max-w-7xl mx-auto mb-16 flex flex-col md:flex-row justify-between items-end gap-6">
        <div>
          <h1 className="text-5xl font-black tracking-tight bg-gradient-to-r from-blue-900 to-slate-600 bg-clip-text text-transparent">All Project</h1>
          <p className="text-slate-500 mt-3 font-medium">Viewing {detailedProjects.length} active projects</p>
        </div>
        <input 
          type="text" 
          placeholder="Search by name..." 
          className="bg-white border border-slate-200 rounded-2xl px-5 py-3 w-72 outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </header>

      {/* PROJECT GRID */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {loadingProjects ? (
          <div className="col-span-full text-center py-20 text-slate-400 animate-pulse">Loading Projects...</div>
        ) : detailedProjects.map((project) => (
          <div key={project.name} onClick={() => handleOpenProject(project.name)} className="group relative bg-white rounded-[2rem] shadow-xl cursor-pointer hover:shadow-2xl transition-all border border-transparent hover:border-blue-100 flex flex-col overflow-hidden">
            
            {/* ADMIN ACTIONS */}
            {user?.role === "super-admin" && (
              <div className="absolute top-4 right-4 z-10 flex gap-2">
                <button onClick={(e) => openEditModal(e, project)} className="p-3 bg-white shadow-lg text-blue-600 rounded-xl opacity-0 group-hover:opacity-100 hover:bg-blue-600 hover:text-white transition-all">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                </button>
                <button onClick={(e) => { e.stopPropagation(); setProjectToDelete(project.name); }} className="p-3 bg-white shadow-lg text-red-500 rounded-xl opacity-0 group-hover:opacity-100 hover:bg-red-500 hover:text-white transition-all">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </button>
              </div>
            )}

            {/* PREVIEW IMAGE */}
            <div className="h-60 overflow-hidden">
              <img src={project.preview || "images/projectAcc.png"} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>

            {/* CONTENT AREA */}
            <div className="p-6 flex flex-col flex-1">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold text-slate-800">{project.name}</h3>
                <span className="text-[10px] bg-blue-50 text-blue-600 px-2 py-1 rounded-md font-black uppercase tracking-wider">
                  {project.meta?.type || "General"}
                </span>
              </div>

              {project.meta ? (
                <div className="space-y-3">
                  <p className="text-sm text-slate-500 flex items-center gap-2">
                    <span className="text-blue-500">📍</span> {project.meta.location || "No Location"}
                  </p>
                  <p className="text-xs text-slate-400 line-clamp-2 italic">
                    {project.meta.description || "No description provided."}
                  </p>
                  <div className="pt-4 mt-auto border-t border-slate-50 flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                    <span>LAT: {project.meta.latitude || 'N/A'}</span>
                    <span>LNG: {project.meta.longitude || 'N/A'}</span>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-slate-300 italic">Metadata syncing...</p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* --- EDIT MODAL --- */}
      {editingProject && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => !isUpdating && setEditingProject(null)} />
          <form onSubmit={handleUpdate} className="relative bg-white w-full max-w-lg p-10 rounded-[2.5rem] shadow-2xl overflow-y-auto max-h-[90vh]">
            <h3 className="text-2xl font-black mb-2">Edit Details</h3>
            <p className="text-xs text-slate-400 mb-6 font-mono">Ref: {editFormData.projectId}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <div className="md:col-span-2">
                <label className="text-[10px] font-bold uppercase text-slate-400 ml-2">Project Name</label>
                <input type="text" required className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-3 mt-1" value={editFormData.projectName} onChange={(e) => setEditFormData({...editFormData, projectName: e.target.value})} />
              </div>
              <div className="md:col-span-2">
                <label className="text-[10px] font-bold uppercase text-slate-400 ml-2">Location</label>
                <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-3 mt-1" value={editFormData.location} onChange={(e) => setEditFormData({...editFormData, location: e.target.value})} />
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase text-slate-400 ml-2">Latitude</label>
                <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-3 mt-1" value={editFormData.latitude} onChange={(e) => setEditFormData({...editFormData, latitude: e.target.value})} />
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase text-slate-400 ml-2">Longitude</label>
                <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-3 mt-1" value={editFormData.longitude} onChange={(e) => setEditFormData({...editFormData, longitude: e.target.value})} />
              </div>
              <div className="md:col-span-2">
                <label className="text-[10px] font-bold uppercase text-slate-400 ml-2">Type</label>
                <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-3 mt-1" value={editFormData.type} onChange={(e) => setEditFormData({...editFormData, type: e.target.value})} />
              </div>
              <div className="md:col-span-2">
                <label className="text-[10px] font-bold uppercase text-slate-400 ml-2">Description</label>
                <textarea rows="3" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-3 mt-1" value={editFormData.description} onChange={(e) => setEditFormData({...editFormData, description: e.target.value})} />
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <button type="submit" disabled={isUpdating} className="w-full py-4 bg-blue-600 text-white font-bold rounded-2xl shadow-lg hover:bg-blue-700 disabled:opacity-50">
                {isUpdating ? "Saving..." : "Update Project"}
              </button>
              <button type="button" onClick={() => setEditingProject(null)} className="w-full py-4 bg-slate-100 text-slate-600 font-bold rounded-2xl">Cancel</button>
            </div>
          </form>
        </div>
      )}

      {/* --- PREVIEW MODAL --- */}
      {modalProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-white/95 backdrop-blur-2xl" onClick={() => setModalProject(null)} />
          <div className="relative w-full max-w-7xl bg-white h-full rounded-[2.5rem] shadow-2xl flex flex-col overflow-hidden border border-slate-100">
            
            {/* ENHANCED MODAL HEADER */}
            <div className="px-8 py-6 border-b flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-50/50">
              <div>
                <div className="flex items-center gap-3">
                    <h2 className="text-2xl font-black text-slate-800 uppercase">{modalProject.name}</h2>
                    <span className="px-2 py-0.5 bg-blue-600 text-white text-[9px] font-bold rounded uppercase tracking-widest">
                        {detailedProjects.find(p => p.name === modalProject.name)?.meta?.type || 'Project'}
                    </span>
                </div>
                {detailedProjects.find(p => p.name === modalProject.name)?.meta && (
                    <div className="flex gap-4 mt-1">
                        <span className="text-xs text-slate-500 font-medium">📍 {detailedProjects.find(p => p.name === modalProject.name).meta.location}</span>
                        <span className="text-xs text-slate-400 font-mono italic">{detailedProjects.find(p => p.name === modalProject.name).meta.latitude}, {detailedProjects.find(p => p.name === modalProject.name).meta.longitude}</span>
                    </div>
                )}
              </div>
              <div className="flex items-center gap-4 w-full md:w-auto">
                {user?.role === "super-admin" && currentFileIndex === null && (
                  <>
                    <input type="file" multiple hidden ref={fileInputRef} onChange={handleFileSelection} accept="image/*,video/*" />
                    <button onClick={() => fileInputRef.current.click()} disabled={loadingFiles} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl text-xs font-black uppercase flex items-center gap-2 transition-all disabled:opacity-50">
                      {loadingFiles ? <div className="w-4 h-4 border-2 border-t-transparent border-white rounded-full animate-spin" /> : "+"}
                      {loadingFiles ? "Uploading..." : "Add Media"}
                    </button>
                  </>
                )}
                <button onClick={() => setModalProject(null)} className="p-3 hover:bg-slate-200 bg-slate-100 rounded-full ml-auto">✕</button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-8 bg-[#fcfdfe]">
              {currentFileIndex === null ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {loadingFiles && <div className="h-56 bg-slate-100 rounded-xl animate-pulse flex items-center justify-center text-blue-500 font-bold">Processing...</div>}
                  {modalProject.files?.map((file, index) => (
                    <div key={index} className="space-y-3 group/item">
                      {renderThumbnail(file, index)}
                      <p className="text-[10px] font-bold text-slate-400 uppercase truncate px-2 group-hover/item:text-blue-500 transition-colors">{file?.fileName}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center gap-6">
                  <div className="flex items-center gap-6 w-full max-w-5xl">
                    <button onClick={() => setCurrentFileIndex(currentFileIndex - 1)} disabled={currentFileIndex === 0} className="h-14 w-14 flex items-center justify-center rounded-full bg-white shadow-xl hover:bg-blue-600 hover:text-white transition-all disabled:opacity-20 disabled:hover:bg-white disabled:hover:text-slate-900">←</button>
                    <div className="flex-1 bg-black/5 rounded-[2rem] overflow-hidden border-4 border-white shadow-2xl">
                      {getFileType(modalProject.files[currentFileIndex]?.fileName) === "image" ? 
                        <img src={modalProject.files[currentFileIndex].url} className="max-h-[65vh] mx-auto object-contain w-full" alt="" /> : 
                        <video src={modalProject.files[currentFileIndex].url} controls autoPlay className="max-h-[65vh] mx-auto" />
                      }
                    </div>
                    <button onClick={() => setCurrentFileIndex(currentFileIndex + 1)} disabled={currentFileIndex === modalProject.files.length - 1} className="h-14 w-14 flex items-center justify-center rounded-full bg-white shadow-xl hover:bg-blue-600 hover:text-white transition-all disabled:opacity-20 disabled:hover:bg-white disabled:hover:text-slate-900">→</button>
                  </div>
                  <button onClick={() => setCurrentFileIndex(null)} className="text-xs font-black text-blue-600 uppercase hover:bg-blue-50 px-6 py-3 rounded-2xl border border-blue-100">Back to Gallery</button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* --- DELETE CONFIRMATION --- */}
      {projectToDelete && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => !isDeleting && setProjectToDelete(null)} />
          <div className="relative bg-white w-full max-w-md p-8 rounded-[2.5rem] shadow-2xl text-center">
             <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">⚠️</div>
             <h3 className="text-2xl font-black mb-2">Delete Project?</h3>
             <p className="text-slate-500 mb-8 italic">"{projectToDelete}"</p>
             <div className="flex flex-col gap-3">
               <button onClick={confirmDelete} disabled={isDeleting} className="w-full py-4 bg-red-600 text-white font-bold rounded-2xl shadow-lg shadow-red-200">{isDeleting ? "Deleting..." : "Yes, Delete"}</button>
               <button onClick={() => setProjectToDelete(null)} className="w-full py-4 bg-slate-100 text-slate-600 font-bold rounded-2xl">Cancel</button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectViewer;