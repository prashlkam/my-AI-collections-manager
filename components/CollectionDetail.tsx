
import React, { useState } from 'react';
import { Collection, Item } from '../types';
import ItemDetailModal from './ItemDetailModal';
import { CollectionsManager } from '../hooks/useCollections';
import { getValuation } from '../services/geminiService';
import { PlusCircleIcon, PencilIcon, TrashIcon, SparklesIcon } from './icons/Icons';

interface CollectionDetailProps {
  collection: Collection;
  collectionsManager: CollectionsManager;
}

const CollectionDetail: React.FC<CollectionDetailProps> = ({ collection, collectionsManager }) => {
  const [isModalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Item | null>(null);
  const [valuatingItemId, setValuatingItemId] = useState<string | null>(null);

  const handleOpenModal = (item: Item | null = null) => {
    setEditingItem(item);
    setModalOpen(true);
  };
  
  const handleCloseModal = () => {
    setModalOpen(false);
    setEditingItem(null);
  };

  const handleValuation = async (item: Item) => {
    setValuatingItemId(item.id);
    try {
        const value = await getValuation(item, collection);
        collectionsManager.updateItemValue(collection.id, item.id, value);
    } catch (error) {
        console.error("Valuation failed:", error);
        collectionsManager.updateItemValue(collection.id, item.id, "Valuation failed");
    } finally {
        setValuatingItemId(null);
    }
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-white">{collection.name}</h1>
          <p className="text-gray-400 mt-1">{collection.description || 'No description provided.'}</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="mt-4 md:mt-0 flex items-center justify-center px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-colors font-semibold"
        >
          <PlusCircleIcon className="h-5 w-5 mr-2" />
          Add New Item
        </button>
      </div>

      <div className="bg-gray-800 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-700">
              <tr>
                <th className="p-4 font-semibold text-sm text-gray-300 uppercase tracking-wider">Item</th>
                <th className="p-4 font-semibold text-sm text-gray-300 uppercase tracking-wider hidden md:table-cell">Count</th>
                {collection.attributeSchema.slice(0, 2).map(attr => (
                  <th key={attr.id} className="p-4 font-semibold text-sm text-gray-300 uppercase tracking-wider hidden lg:table-cell">{attr.name}</th>
                ))}
                <th className="p-4 font-semibold text-sm text-gray-300 uppercase tracking-wider">Est. Value</th>
                <th className="p-4 font-semibold text-sm text-gray-300 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {collection.items.map(item => (
                <tr key={item.id} className="hover:bg-gray-700/50 transition-colors">
                  <td className="p-4 flex items-center">
                    <img src={item.images[0]} alt={item.name} className="h-12 w-12 rounded-md object-cover mr-4"/>
                    <div>
                        <p className="font-semibold text-white">{item.name}</p>
                        <p className="text-sm text-gray-400 truncate max-w-xs">{item.description}</p>
                    </div>
                  </td>
                  <td className="p-4 text-gray-300 hidden md:table-cell">{item.count}</td>
                  {collection.attributeSchema.slice(0, 2).map(attr => (
                    <td key={attr.id} className="p-4 text-gray-300 hidden lg:table-cell">{item.attributes[attr.id] || 'N/A'}</td>
                  ))}
                  <td className="p-4 text-gray-300">
                     {valuatingItemId === item.id ? (
                        <div className="flex items-center text-yellow-400">
                            <svg className="animate-spin h-5 w-5 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Valuating...
                        </div>
                     ) : item.estimatedValue || 
                        <button onClick={() => handleValuation(item)} className="text-indigo-400 hover:text-indigo-300 text-sm">Not set</button>
                     }
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-2">
                      <button onClick={() => handleValuation(item)} className="p-2 text-yellow-400 hover:bg-gray-600 rounded-md" title="Estimate Value">
                          <SparklesIcon className="h-5 w-5"/>
                      </button>
                      <button onClick={() => handleOpenModal(item)} className="p-2 text-blue-400 hover:bg-gray-600 rounded-md" title="Edit Item">
                          <PencilIcon className="h-5 w-5"/>
                      </button>
                      <button onClick={() => collectionsManager.deleteItemFromCollection(collection.id, item.id)} className="p-2 text-red-400 hover:bg-gray-600 rounded-md" title="Delete Item">
                          <TrashIcon className="h-5 w-5"/>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
                {collection.items.length === 0 && (
                    <tr>
                        <td colSpan={6} className="text-center p-8 text-gray-500">
                            No items in this collection yet.
                        </td>
                    </tr>
                )}
            </tbody>
          </table>
        </div>
      </div>
      
      {isModalOpen && (
        <ItemDetailModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          collection={collection}
          item={editingItem}
          collectionsManager={collectionsManager}
        />
      )}
    </div>
  );
};

export default CollectionDetail;
