
import React from 'react';
import { Collection } from '../types';
import { PlusCircleIcon, DashboardIcon } from './icons/Icons';

interface SidebarProps {
  collections: Collection[];
  onSelectCollection: (collection: Collection) => void;
  onGoToDashboard: () => void;
  addCollection: (name: string, type: string) => void;
  isOpen: boolean;
  toggleSidebar: () => void;
  selectedCollectionId?: string | null;
}

const Sidebar: React.FC<SidebarProps> = ({ collections, onSelectCollection, onGoToDashboard, addCollection, isOpen, selectedCollectionId }) => {
  const handleAddCollection = () => {
    const name = prompt("Enter new collection name:");
    if (name) {
      addCollection(name, 'Custom');
    }
  };

  return (
    <aside className={`bg-gray-800 flex-shrink-0 transition-all duration-300 ${isOpen ? 'w-64' : 'w-0'} overflow-hidden flex flex-col`}>
      <div className="flex-1 overflow-y-auto">
        <nav className="p-4">
          <ul>
            <li className="mb-4">
              <button 
                onClick={onGoToDashboard} 
                className={`w-full flex items-center p-3 rounded-lg transition-colors ${!selectedCollectionId ? 'bg-indigo-600 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white'}`}>
                <DashboardIcon className="h-6 w-6 mr-3" />
                <span className="font-semibold">Dashboard</span>
              </button>
            </li>
            
            <li className="mb-2">
              <h2 className="text-xs font-bold text-gray-500 uppercase tracking-wider px-3">My Collections</h2>
            </li>

            {collections.map(collection => (
              <li key={collection.id} className="mb-1">
                <button
                  onClick={() => onSelectCollection(collection)}
                  className={`w-full flex items-center p-3 rounded-lg transition-colors text-left ${selectedCollectionId === collection.id ? 'bg-indigo-600 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white'}`}
                >
                  <collection.icon className="h-5 w-5 mr-3 flex-shrink-0" />
                  <span className="truncate">{collection.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="p-4 border-t border-gray-700">
        <button
          onClick={handleAddCollection}
          className="w-full flex items-center justify-center p-3 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-colors font-semibold"
        >
          <PlusCircleIcon className="h-6 w-6 mr-2" />
          New Collection
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
