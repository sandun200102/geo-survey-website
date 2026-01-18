import React, { useState } from 'react';
import { User, Shield, Activity, Briefcase } from 'lucide-react';
import PermissionManagement from './PermissionManagement';
import AllPermissions from './AllPermission';

export default function Permission() {
  // Set default tab to 'all'
  const [activeTab, setActiveTab] = useState('permissins');

  const tabs = [

    { id: 'permissins', label: 'Requested permissions', icon: Shield, component: <PermissionManagement /> },
    { id: 'all-per', label: 'All Permissions', icon: Activity, component: <AllPermissions /> },
    
  ];

  const activeTabContent = tabs.find(tab => tab.id === activeTab)?.component;

  return (
      <div >
        {/* Tab Navigation */}
        <div className="bg-green-200 backdrop-blur-sm rounded-xl border border-white/10 mb-8">
          <div className="flex space-x-0 overflow-x-auto">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center px-6 py-4 text-sm font-medium transition-all duration-300 border-b-2 ${
                  activeTab === tab.id
                    ? 'text-black border-blue bg-white'
                    : 'text-black border-black hover:text-white hover:bg-white/5'
                }`}
              >
                <tab.icon className="w-4 h-4 mr-2" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="bg-green-50 backdrop-blur-sm rounded-2xl p-8 border border-white min-h-[200px]">
          {activeTabContent}
        </div>
      </div>
 
  );
}
