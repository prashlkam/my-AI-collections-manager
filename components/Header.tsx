
import React from 'react';
import { MenuIcon, XIcon, CollectionIcon } from './icons/Icons';

interface HeaderProps {
  toggleSidebar: () => void;
  isSidebarOpen: boolean;
}

const Header: React.FC<HeaderProps> = ({ toggleSidebar, isSidebarOpen }) => {
  return (
    <header className="flex-shrink-0 bg-gray-800 border-b border-gray-700 p-4 flex items-center justify-between">
      <div className="flex items-center">
        <button onClick={toggleSidebar} className="p-2 rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500">
          {isSidebarOpen ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
        <div className="flex items-center ml-4">
          <CollectionIcon className="h-8 w-8 text-indigo-400"/>
          <h1 className="text-xl font-bold ml-2 hidden sm:block">AI Collections Manager</h1>
        </div>
      </div>
      <div className="flex items-center">
        <img src="https://picsum.photos/seed/user/40/40" alt="User" className="h-10 w-10 rounded-full" />
      </div>
    </header>
  );
};

export default Header;
