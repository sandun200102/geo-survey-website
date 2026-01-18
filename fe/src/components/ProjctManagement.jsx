import React, { useState } from 'react';
import { User, Briefcase } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import ProjectViewer from './ProjectViewer';
import LargeFileUpload from './LargeFileUpload';

export default function ProjectManagement({ userRole }) {
  // Set default tab to 'all'
  const [activeTab, setActiveTab] = useState('view');
  const{ user } = useAuthStore();

  // Build tabs conditionally
  const tabs = [
    { id: 'view', label: 'View projects', icon: User, component: <ProjectViewer  /> },
    ...(userRole === 'super-admin'
      ? [
          {
            id: 'upload',
            label: 'Upload Projects files',
            icon: Briefcase,
            component: <LargeFileUpload />,
          },
        ]
      : []),
  ];

  const activeTabContent = tabs.find(tab => tab.id === activeTab)?.component;

  return (
    <div className="min-h-screen bg-white">
      
        {/* Tab Navigation */}
        <div className="bg-green-200 backdrop-blur-sm rounded-xl border border-slate-200 mb-8">
          <div className="flex space-x-0 overflow-x-auto">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center px-6 py-4 text-sm font-medium transition-all duration-300 border-b-2 ${
                  activeTab === tab.id
                    ? 'text-black border-emerald-400 bg-green-100'
                    : 'text-black border-transparent hover:text-white hover:bg-white/5'
                }`}
              >
                <tab.icon className="w-4 h-4 mr-2" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="bg-white backdrop-blur-sm rounded-xl p-8 border border-slate-200 min-h-[200px]">
          {activeTabContent}
        </div>
      </div>
    
  );
}
