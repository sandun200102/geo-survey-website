
import { Project } from "../models/project.model.js";



export const UploadProject = async (req, res) => {
    const { projectName, projectId, location, longitude, latitude, description, type} = req.body;
    try {
        // Validate the request bodylongitude
        if (!projectName || !projectId ||  !location || !longitude || !latitude || !description || !type) {
            return res.status(400).json({ message: 'All fields are required' });
        }
        // Check if the project already exists
        const projectAlreadyExists = await Project.findOne({ projectId });
        if (projectAlreadyExists) {
            return res.status(400).json({ message: 'Project already exists' });
        }

        // Upload a new Project
        const project = new Project({
            projectName, 
            projectId, 
            location, 
            longitude, 
            latitude,
            description,
            type
        });
        await project.save();        
    
        res.status(200).json({ 
                success: true,
                message: 'project upload successfully',
                project:{
                    ...project._doc,
                },
            });

    } catch (error) {
        console.error(error); // Add this line
        res.status(400).json({ message: 'Internal server error' });
    }
}

// Update permission
export const updateProject= async (req, res) => {
  const { projectName } = req.params; // Original name from URL
  const updates = req.body;           // New data from Postman/Frontend

  try {
    const updatedProject = await Project.findOneAndUpdate(
      { projectName: { $regex: new RegExp(`^${projectName}$`, 'i') } },
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!updatedProject) {
      return res.status(404).json({ success: false, message: "Project not found" });
    }

    res.status(200).json({
      success: true,
      message: "Project updated successfully",
      project: updatedProject
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
// Get all permission
export const getAllProject = async (req, res) => {
  try {
    const project = await Project.find();
    res.status(200).json(project);
  } 
  catch (error) {
    res.status(500).json({ message: "Error fetching Project" });
  }
};


export const getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: "project not found" });
    res.status(200).json(project);
  } catch (error) {
    res.status(500).json({ message: "Error retrieving project" });
  }
};


export const removeProject = async (req, res) => {
  try {
    // 1. Get the name from the URL params
    const nameFromParams = req.params.projectName;
    const cleanName = nameFromParams.trim();

    // 2. Find and delete using the correct schema field: "projectName"
    // Using regex for case-insensitivity
    const deletedProject = await Project.findOneAndDelete({ 
      projectName: { $regex: new RegExp(`^${cleanName}$`, 'i') } 
    });

    if (!deletedProject) {
      return res.status(404).json({ 
        success: false, 
        message: `Project "${cleanName}" not found.` 
      });
    }

    res.status(200).json({ 
      success: true, 
      message: 'Project deleted successfully',
      deletedProject 
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};