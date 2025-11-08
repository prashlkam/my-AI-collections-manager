
import React from 'react';
import { Collection } from '../types';

interface DashboardProps {
  collections: Collection[];
  onSelectCollection: (collection: Collection) => void;
}

const StatCard: React.FC<{ title: string; value: string | number; children: React.ReactNode }> = ({ title, value, children }) => (
    <div className="bg-gray-800 rounded-xl p-6 flex items-center">
        <div className="bg-gray-700 p-4 rounded-lg mr-4">
            {children}
        </div>
        <div>
            <p className="text-sm text-gray-400">{title}</p>
            <p className="text-2xl font-bold">{value}</p>
        </div>
    </div>
);

const Dashboard: React.FC<DashboardProps> = ({ collections, onSelectCollection }) => {
  const totalItems = collections.reduce((sum, c) => sum + c.items.length, 0);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-gray-400">Welcome back, here's a summary of your collections.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard title="Total Collections" value={collections.length}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
        </StatCard>
        <StatCard title="Total Items" value={totalItems}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" /></svg>
        </StatCard>
        <StatCard title="Estimated Value" value="$--,--">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01M12 14v1m0-1v-.01m0-4.01V10m0 4.01v-.01M12 6a2 2 0 110-4 2 2 0 010 4zm0 14a2 2 0 110-4 2 2 0 010 4z" /></svg>
        </StatCard>
      </div>

      <div className="bg-gray-800 rounded-xl p-6">
        <h2 className="text-xl font-bold mb-4">My Collections</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {collections.map(collection => (
            <div key={collection.id} className="bg-gray-700 rounded-lg p-4 flex flex-col justify-between hover:shadow-lg hover:shadow-indigo-500/20 hover:border-indigo-500 border-2 border-transparent transition-all duration-300">
              <div>
                <div className="flex items-center mb-2">
                  <collection.icon className="h-6 w-6 mr-3 text-indigo-400" />
                  <h3 className="text-lg font-bold truncate">{collection.name}</h3>
                </div>
                <p className="text-sm text-gray-400 mb-4">{collection.items.length} items</p>
              </div>
              <button
                onClick={() => onSelectCollection(collection)}
                className="w-full bg-indigo-500 text-white py-2 rounded-md text-sm font-semibold hover:bg-indigo-600 transition-colors"
              >
                View Collection
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
