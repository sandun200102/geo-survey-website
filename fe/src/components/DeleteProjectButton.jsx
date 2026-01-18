import React, { useState } from "react";
import { useProjectStore } from "../store/projectUploadStore";

const DeleteProjectButton = ({ projectName }) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const deleteProject = useProjectStore((state) => state.deleteProject);
  const setError = useProjectStore((state) => state.setError);

  const handleDelete = async (e) => {
    // Stop event from bubbling up (prevents opening project modal)
    e.stopPropagation();

    const confirmed = window.confirm(
      `Are you sure you want to delete "${projectName}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    setIsDeleting(true);
    try {
      const result = await deleteProject(projectName);
      if (!result.success) {
        alert(result.error);
      }
    } catch (err) {
      setError("An unexpected error occurred during deletion.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={isDeleting}
      className={`delete-btn ${isDeleting ? "loading" : ""}`}
      style={{
        backgroundColor: isDeleting ? "#ccc" : "#ff4d4d",
        color: "white",
        border: "none",
        padding: "8px 12px",
        borderRadius: "4px",
        cursor: isDeleting ? "not-allowed" : "pointer",
        fontSize: "14px",
        fontWeight: "bold",
        transition: "0.3s"
      }}
    >
      {isDeleting ? "Deleting..." : "Delete Project"}
    </button>
  );
};

export default DeleteProjectButton;