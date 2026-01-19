import React, { useEffect, useState, useCallback } from "react";
import { CheckCircle, XCircle, AlertCircle, Mail, Briefcase, Calendar } from "lucide-react";
import permissionStore from "../store/permissionStore";
import { useAuthStore } from "../store/authStore";

const AllPermissions = () => {
  const [permissions, setPermissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const { updatePermission } = useAuthStore();

  // 1. Memoized fetch function to be called on mount or after actions
  const fetchPermissionData = useCallback(async () => {
    setLoading(true);
    await permissionStore.fetchPermission();
    // The subscription in useEffect handles setting the permissions state
  }, []);

  useEffect(() => {
    // 2. Subscribe to store changes to keep local state in sync
    const unsubscribe = permissionStore.subscribe((state) => {
      setPermissions(state.PermissionList);
      setLoading(state.isLoading);
    });

    fetchPermissionData();

    return () => unsubscribe();
  }, [fetchPermissionData]);

  // 3. Action handler that triggers the refresh/update logic
  const handleChangePermission = async (permissionDoc, newStatus) => {
    try {
      // Perform the API updates
      console.log("Updating permission:", permissionDoc._id, "to status:", newStatus);
      await permissionStore.updatePermissionProj(permissionDoc._id, {
        permissionStatus: newStatus,
      });
      
      // await updatePermission(permissionDoc.userId, newStatus);

      // Refresh the data from the server to ensure accuracy
      await fetchPermissionData();
      
    } catch (error) {
      console.error("Permission update failed:", error);
      alert("Failed to update status. Please try again.");
    }
  };

  const getBadge = (status) => {
    const baseClass = "flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold w-fit";
    switch (status) {
      case "accept":
        return (
          <span className={`${baseClass} bg-emerald-50 text-emerald-600 border border-emerald-100`}>
            <CheckCircle className="w-3.5 h-3.5" /> Approved
          </span>
        );
      case "reject":
        return (
          <span className={`${baseClass} bg-red-50 text-red-600 border border-red-100`}>
            <XCircle className="w-3.5 h-3.5" /> Rejected
          </span>
        );
      default:
        return (
          <span className={`${baseClass} bg-amber-50 text-amber-600 border border-amber-100`}>
            <AlertCircle className="w-3.5 h-3.5" /> Pending
          </span>
        );
    }
  };

  if (loading && permissions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-slate-200 shadow-sm">
        <div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full mb-4" />
        <p className="text-slate-500 font-medium">Loading history...</p>
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
        <div>
          <h2 className="text-lg font-bold text-slate-800">Master Permissions Log</h2>
          <p className="text-xs text-slate-500">Manage user access and project requests</p>
        </div>
        <span className="text-xs font-medium text-slate-500 bg-white px-3 py-1 rounded-lg border border-slate-200 shadow-sm">
          {permissions.length} total entries
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-600 text-[11px] uppercase tracking-widest font-bold border-b border-slate-100">
              <th className="px-6 py-4">Requester</th>
              <th className="px-6 py-4">Project Context</th>
              <th className="px-6 py-4">Submission Date</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Administrative Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {permissions.map((p) => (
              <tr key={p._id} className="hover:bg-slate-50/30 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold text-xs border border-indigo-100">
                      {(p.userName || "U").charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-900">{p.userName || "Unknown User"}</div>
                      <div className="text-xs text-slate-500 flex items-center gap-1">
                        <Mail size={12} /> {p.userEmail}
                      </div>
                    </div>
                  </div>
                </td>

                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 text-slate-700">
                    <Briefcase size={14} className="text-slate-400" />
                    <span className="text-sm font-medium">{p.projectName || "Default Project"}</span>
                  </div>
                  <div className="text-[10px] text-slate-400 ml-5 font-mono">ID: {p.projectId || "N/A"}</div>
                </td>

                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 text-slate-500 text-sm">
                    <Calendar size={14} className="text-slate-400" />
                    {p.createdAt ? new Date(p.createdAt).toLocaleDateString() : "N/A"}
                  </div>
                </td>

                <td className="px-6 py-4">{getBadge(p.permissionStatus)}</td>

                <td className="px-6 py-4 text-right">
                  {p.permissionStatus === "pending" ? (
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => handleChangePermission(p, "accept")}
                        className="px-3 py-1 bg-emerald-600 text-white rounded-lg text-xs font-bold hover:bg-emerald-700 transition-shadow shadow-sm active:scale-95"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleChangePermission(p, "reject")}
                        className="px-3 py-1 bg-white text-slate-600 rounded-lg text-xs font-bold hover:bg-slate-50 transition-colors border border-slate-200 active:scale-95"
                      >
                        Decline
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleChangePermission(p, "pending")}
                      className="text-[11px] font-bold text-blue-600 hover:text-blue-700 bg-blue-50 px-3 py-1.5 rounded-full transition-colors border border-blue-100"
                    >
                      Reset to Pending
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {permissions.length === 0 && !loading && (
          <div className="py-20 text-center">
            <p className="text-slate-400 text-sm font-medium">No permission history found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AllPermissions;