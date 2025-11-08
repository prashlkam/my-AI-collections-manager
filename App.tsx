
import React, { useState } from 'react';
import useCollections from './hooks/useCollections';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import CollectionDetail from './components/CollectionDetail';
import Header from './components/Header';
import { Collection } from './types';

export default function App() {
  const collectionsManager = useCollections();
  const [selectedCollection, setSelectedCollection] = useState<Collection | null>(null);
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  const handleSelectCollection = (collection: Collection) => {
    setSelectedCollection(collection);
  };
  
  const handleGoToDashboard = () => {
    setSelectedCollection(null);
  }

  const toggleSidebar = () => {
    setSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="flex h-screen bg-gray-900 text-gray-100 font-sans">
      <Sidebar 
        collections={collectionsManager.collections}
        onSelectCollection={handleSelectCollection}
        onGoToDashboard={handleGoToDashboard}
        addCollection={collectionsManager.addCollection}
        isOpen={isSidebarOpen}
        toggleSidebar={toggleSidebar}
        selectedCollectionId={selectedCollection?.id}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header toggleSidebar={toggleSidebar} isSidebarOpen={isSidebarOpen} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-900 p-4 md:p-6 lg:p-8">
          {selectedCollection ? (
            <CollectionDetail
              collection={selectedCollection}
              collectionsManager={collectionsManager}
            />
          ) : (
            <Dashboard 
              collections={collectionsManager.collections} 
              onSelectCollection={handleSelectCollection} 
            />
          )}
        </main>
      </div>
    </div>
  );
}
