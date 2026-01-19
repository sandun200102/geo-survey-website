import React, { useEffect, useState, useCallback } from "react";
import { AlertCircle, CheckCircle, XCircle, History, Calendar, Briefcase, Mail } from "lucide-react";
import permissionStore from "../store/permissionStore";
import { useAuthStore } from "../store/authStore";

const ConfirmationDialog = ({ isOpen, onClose, onConfirm, title, message, confirmText, type = "default" }) => {
  if (!isOpen) return null;
  
  const getButtonStyles = () => {
    switch (type) {
      case "danger": return "bg-red-600 hover:bg-red-700 text-white";
      case "success": return "bg-emerald-600 hover:bg-emerald-700 text-white";
      default: return "bg-blue-600 hover:bg-blue-700 text-white";
    }
  };

  return (
    // Changed "items-center" to "items-start" and added "pt-20" to move it to the top
    <div className="fixed inset-0 z-[100] backdrop-blur-sm bg-slate-900/40 flex justify-center items-start pt-20 px-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-sm w-full p-6 border border-slate-200 animate-in fade-in zoom-in duration-200">
        <div className="flex items-center space-x-3 mb-4">
          <div className={`p-2 rounded-full ${type === "danger" ? "bg-red-50" : "bg-emerald-50"}`}>
             <AlertCircle className={type === "danger" ? "text-red-500" : "text-emerald-500"} size={20} />
          </div>
          <h2 className="text-lg font-bold text-slate-800">{title}</h2>
        </div>
        <p className="text-slate-600 text-sm mb-6 leading-relaxed">{message}</p>
        <div className="flex justify-end space-x-3">
          <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-slate-500 hover:text-slate-700">Cancel</button>
          <button onClick={onConfirm} className={`px-5 py-2 rounded-lg text-sm font-bold shadow-md transition-transform active:scale-95 ${getButtonStyles()}`}>
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

const PermissionManagement = () => {
  const [permissions, setPermissions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [dialog, setDialog] = useState({ isOpen: false, type: "default", title: "", message: "", confirmText: "", permissionId: null, newStatus: null });
  const { updatePermission } = useAuthStore();

  const loadData = useCallback(async () => {
    try { await permissionStore.fetchPermission(); } catch (err) { console.error(err); }
  }, []);

  useEffect(() => {
    const unsubscribe = permissionStore.subscribe((state) => {
      setPermissions(state.PermissionList);
      setLoading(state.isLoading);
    });
    loadData();
    return unsubscribe;
  }, [loadData]);

  const handleConfirm = async () => {
    const targetUser = permissions.find((p) => p._id === dialog.permissionId);
    const finalStatus = dialog.newStatus === "accept" ? "accept" : (dialog.newStatus === "pending" ? "pending" : "null");
    
    try {
      await permissionStore.updatePermissionProj(dialog.permissionId, { permissionStatus: finalStatus });
      // await updatePermission(targetUser.userId, finalStatus);
      await loadData(); // Manual refresh after action
      setDialog(prev => ({ ...prev, isOpen: false }));
    } catch (err) { console.error(err); }
  };

  const openDialog = (user, newStatus) => {
    setDialog({
      isOpen: true,
      permissionId: user._id,
      newStatus,
      type: newStatus === "accept" ? "success" : "danger",
      title: `${newStatus === "accept" ? "Approve" : "Decline"} Request`,
      message: `Confirm change for ${user.userName}?`,
      confirmText: newStatus === "accept" ? "Approve Access" : "Decline Access",
    });
  };

  const pending = permissions.filter(p => p.permissionStatus === "pending");
  const history = permissions.filter(p => p.permissionStatus !== "pending");

  return (
    <div className="space-y-6 max-w-6xl mx-auto p-4">
      {/* PENDING TABLE WITH PROJECT & DATE */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-md font-bold text-slate-800">Pending Requests</h2>
            <span className="text-[10px] font-bold bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">{pending.length} Waiting</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 font-bold text-[11px] uppercase tracking-wider">
              <tr>
                <th className="px-6 py-3">User</th>
                <th className="px-6 py-3">Project</th>
                <th className="px-6 py-3">Date</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {pending.map(user => (
                <tr key={user._id} className="hover:bg-slate-50/50">
                  <td className="px-6 py-4">
                    <div className="font-bold text-slate-900">{user.userName}</div>
                    <div className="text-[11px] text-slate-400">{user.userEmail}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-slate-600">
                      <Briefcase size={14} /> {user.projectName || "General Access"}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-500 text-xs">
                    <div className="flex items-center gap-2">
                      <Calendar size={14} /> {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "Today"}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <button onClick={() => openDialog(user, "accept")} className="px-3 py-1 bg-emerald-600 text-white rounded-md text-xs font-bold hover:bg-emerald-700">Approve</button>
                    <button onClick={() => openDialog(user, "reject")} className="px-3 py-1 bg-white text-slate-600 border border-slate-200 rounded-md text-xs font-bold hover:bg-slate-50">Decline</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* HISTORY TABLE */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-200">
          <h2 className="text-sm font-bold text-slate-700 flex items-center gap-2"><History size={16}/> History</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <tbody className="divide-y divide-slate-100">
              {history.map(user => (
                <tr key={user._id} className="hover:bg-slate-50/30">
                  <td className="px-6 py-3 font-medium text-slate-700">{user.userName}</td>
                  <td className="px-6 py-3 text-xs text-slate-400 font-mono uppercase">{user.projectName || "N/A"}</td>
                  <td className="px-6 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${user.permissionStatus === 'accept' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                        {user.permissionStatus === 'accept' ? 'APPROVED' : 'REJECTED'}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-right">
                    <button onClick={() => openDialog(user, "pending")} className="text-blue-500 text-[10px] font-bold">Reset</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmationDialog {...dialog} onClose={() => setDialog({ ...dialog, isOpen: false })} onConfirm={handleConfirm} />
    </div>
  );
};

export default PermissionManagement;