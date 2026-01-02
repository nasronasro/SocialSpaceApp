import { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import ProfileTab from './ui/ProfileTab';
import PasswordTab from './ui/PasswordTab';
import DangerTab from './ui/DangerTab';

type TabType = 'profile' | 'password' | 'danger';

export function EditProfile() {
  const [activeTab, setActiveTab] = useState<TabType>('profile');
  const { user, deleteAccount } = useAuth();
  
  // We'll implement the tabs one by one
  
  const tabs = [
    { id: 'profile', label: 'Profile', icon: '👤' },
    { id: 'password', label: 'Password', icon: '🔒' },
    { id: 'danger', label: 'Account', icon: '⚠️' },
  ];

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <div className="bg-white shadow rounded-lg overflow-hidden">
        {/* Header */}
        <div className="px-6 py-8 border-b border-gray-200">
          <div className="flex items-center space-x-4">
            <img
              src={user?.avatarUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.displayName || 'User')}&background=random`}
              alt={user?.displayName}
              className="h-20 w-20 rounded-full border-4 border-white shadow"
            />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{user?.displayName}</h1>
              <p className="text-gray-600">@{user?.username}</p>
              <p className="text-sm text-gray-500">Member since {new Date(user?.dateJoined || '').toLocaleDateString()}</p>
            </div>
          </div>
        </div>
        
        {/* Tabs Navigation */}
        <div className="border-b border-gray-200">
          <nav className="flex -mb-px">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as TabType)}
                className={`
                  flex-1 py-4 px-1 text-center border-b-2 font-medium text-sm
                  ${activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }
                `}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
        
        {/* Tab Content */}
        <div className="p-6">
          {activeTab === 'profile' && <ProfileTab />}
          {activeTab === 'password' && <PasswordTab />}
          {activeTab === 'danger' && <DangerTab />}
        </div>
      </div>
    </div>
  );
}


