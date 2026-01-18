import { create } from "zustand";
import axios from "axios";

const API_URL = import.meta.env.MODE === "development" 
  ? import.meta.env.VITE_API_URL_DEV 
  : import.meta.env.VITE_API_URL_PROD;

axios.defaults.withCredentials = true;

export const useProjectStore = create((set) => ({
  projects: [],
  loadingProjects: false,
  loadingFiles: false,
  error: "",
  modalProject: null,
  currentFileIndex: null,

  fetchProjects: async () => {
    set({ loadingProjects: true, error: "" });
    try {
      // 1. Get the list of project names
      const res = await axios.get(`${API_URL}/projects`);
      const projectNames = res.data.projects || [];

      // 2. Get the files for each project to find the preview image
      const enriched = await Promise.all(
        projectNames.map(async (name) => {
          try {
            const f = await axios.get(`${API_URL}/projects/${encodeURIComponent(name)}/files`);
            const files = f.data.files || [];

            // Find the first image using the backend-provided URL
            const firstImage = files.find((file) =>
              /\.(jpg|jpeg|png|webp|gif)$/i.test(file.fileName)
            );

            return { 
              name, 
              preview: firstImage ? firstImage.url : null // Use the URL from backend!
            };
          } catch {
            return { name, preview: null };
          }
        })
      );

      set({ projects: enriched });
    } catch (err) {
      set({ error: "Failed to fetch projects" });
    } finally {
      set({ loadingProjects: false });
    }
  },

  loadFiles: async (projectName) => {
    if (!projectName) return;
    set({ loadingFiles: true, error: "" });
    try {
      // The backend already returns objects with signed URLs
      const res = await axios.get(`${API_URL}/projects/${encodeURIComponent(projectName)}/files`);
      
      // Map the backend structure (fileName, url) to your frontend structure if needed
      const files = (res.data.files || []).map(f => ({
        ...f,
        key: f.fileName, // mapping for internal consistency
        url: f.url      // this is the signed URL from S3
      }));

      set({ modalProject: { name: projectName, files } });
    } catch (err) {
      set({ error: "Failed to fetch files" });
    } finally {
      set({ loadingFiles: false });
    }
  },
  deleteProject: async (projectName) => {
  set({ loadingProjects: true });
  try {
    await axios.delete(`${API_URL}/delete-project/${encodeURIComponent(projectName)}`);
    
    // Use the functional version of set
    set((state) => ({
      projects: state.projects.filter((p) => p.name !== projectName),
      loadingProjects: false
    }));
  } catch (err) {
    set({ loadingProjects: false, error: "Delete failed" });
  }
},

// Add this inside your useProjectStore create((set) => ({ ... }))
appendFiles: async (projectName, fileList) => {
  set({ loadingFiles: true, error: "" });
  try {
    const formData = new FormData();
    // CRITICAL: Append projectName FIRST for Busboy
    formData.append("projectName", projectName);

    // Append multiple files
    Array.from(fileList).forEach((file) => {
      formData.append("files", file);
    });

    const res = await axios.post(`${API_URL}/projects/append`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    if (res.data.status === "success") {
      // Refresh the files in the modal view after successful upload
      const store = useProjectStore.getState();
      await store.loadFiles(projectName); 
    }
  } catch (err) {
    set({ error: err.response?.data?.message || "Failed to append files" });
  } finally {
    set({ loadingFiles: false });
  }
},

  setModalProject: (modalProject) => set({ modalProject }),
  setCurrentFileIndex: (currentFileIndex) => set({ currentFileIndex }),
  setError: (error) => set({ error }),
}));

export default useProjectStore;