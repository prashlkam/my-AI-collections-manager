
import React, { useState, useEffect } from 'react';
import { Collection, Item, AttributeDefinition, ItemAttribute } from '../types';
import { CollectionsManager } from '../hooks/useCollections';
// Fix: Import TrashIcon
import { XIcon, TrashIcon } from './icons/Icons';

interface ItemDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  collection: Collection;
  item: Item | null;
  collectionsManager: CollectionsManager;
}

const ItemDetailModal: React.FC<ItemDetailModalProps> = ({ isOpen, onClose, collection, item, collectionsManager }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [count, setCount] = useState(1);
  const [attributes, setAttributes] = useState<ItemAttribute>({});
  
  const [showSchemaEditor, setShowSchemaEditor] = useState(false);
  const [localSchema, setLocalSchema] = useState<AttributeDefinition[]>([]);

  useEffect(() => {
    if (item) {
      setName(item.name);
      setDescription(item.description);
      setCount(item.count);
      setAttributes(item.attributes);
    } else {
      // Reset form for new item
      setName('');
      setDescription('');
      setCount(1);
      setAttributes({});
    }
    // Deep copy schema for local editing
    setLocalSchema(JSON.parse(JSON.stringify(collection.attributeSchema)));
  }, [item, collection.attributeSchema, isOpen]);

  if (!isOpen) return null;

  const handleAttributeChange = (id: string, value: string | number) => {
    setAttributes(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newItemData = { name, description, count, attributes };
    if (item) {
      collectionsManager.updateItemInCollection(collection.id, { ...item, ...newItemData });
    } else {
      collectionsManager.addItemToCollection(collection.id, newItemData);
    }
    onClose();
  };

  const handleSchemaChange = (index: number, field: keyof AttributeDefinition, value: any) => {
    const newSchema = [...localSchema];
    (newSchema[index] as any)[field] = value;
    if(field === 'type' && value !== 'dropdown') {
        delete newSchema[index].options;
    } else if(field === 'type' && value === 'dropdown' && !newSchema[index].options) {
        newSchema[index].options = [''];
    }
    setLocalSchema(newSchema);
  };
  
  const handleOptionChange = (attrIndex: number, optIndex: number, value: string) => {
    const newSchema = [...localSchema];
    if (newSchema[attrIndex].options) {
        newSchema[attrIndex].options![optIndex] = value;
    }
    setLocalSchema(newSchema);
  };
  
  const addOption = (attrIndex: number) => {
      const newSchema = [...localSchema];
      if (newSchema[attrIndex].options) {
          newSchema[attrIndex].options!.push('');
      }
      setLocalSchema(newSchema);
  };

  const removeOption = (attrIndex: number, optIndex: number) => {
    const newSchema = [...localSchema];
    if (newSchema[attrIndex].options && newSchema[attrIndex].options!.length > 1) {
        newSchema[attrIndex].options!.splice(optIndex, 1);
    }
    setLocalSchema(newSchema);
  }

  const addAttribute = () => {
    setLocalSchema([...localSchema, { id: `new_${Date.now()}`, name: '', type: 'text', isRequired: false }]);
  };

  const removeAttribute = (index: number) => {
    const newSchema = localSchema.filter((_, i) => i !== index);
    setLocalSchema(newSchema);
  };

  const saveSchema = () => {
    collectionsManager.updateCollectionSchema(collection.id, localSchema);
    setShowSchemaEditor(false);
  };

  const renderAttributeInput = (def: AttributeDefinition) => {
    const value = attributes[def.id] || '';
    switch (def.type) {
      case 'number':
        return <input type="number" value={value} onChange={e => handleAttributeChange(def.id, e.target.valueAsNumber)} required={def.isRequired} className="w-full bg-gray-700 text-white rounded-md p-2 border border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />;
      case 'date':
        return <input type="date" value={value as string} onChange={e => handleAttributeChange(def.id, e.target.value)} required={def.isRequired} className="w-full bg-gray-700 text-white rounded-md p-2 border border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />;
      case 'dropdown':
        return (
          <select value={value} onChange={e => handleAttributeChange(def.id, e.target.value)} required={def.isRequired} className="w-full bg-gray-700 text-white rounded-md p-2 border border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
            <option value="">Select...</option>
            {def.options?.map(opt => <option key={opt} value={opt}>{opt}</option>)}
          </select>
        );
      case 'text':
      default:
        return <input type="text" value={value} onChange={e => handleAttributeChange(def.id, e.target.value)} required={def.isRequired} className="w-full bg-gray-700 text-white rounded-md p-2 border border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />;
    }
  };
  
  const renderSchemaEditor = () => (
    <div>
        <h3 className="text-lg font-semibold mb-4 text-white">Edit Attributes for '{collection.type}'</h3>
        <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
        {localSchema.map((attr, index) => (
            <div key={index} className="bg-gray-700 p-4 rounded-lg space-y-3">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <input type="text" placeholder="Attribute Name" value={attr.name} onChange={e => handleSchemaChange(index, 'name', e.target.value)} className="bg-gray-600 text-white rounded-md p-2 border border-gray-500"/>
                    <select value={attr.type} onChange={e => handleSchemaChange(index, 'type', e.target.value)} className="bg-gray-600 text-white rounded-md p-2 border border-gray-500">
                        <option value="text">Text</option>
                        <option value="number">Number</option>
                        <option value="date">Date</option>
                        <option value="dropdown">Dropdown</option>
                    </select>
                     <div className="flex items-center justify-between">
                        <label className="flex items-center text-sm text-gray-300">
                            <input type="checkbox" checked={attr.isRequired} onChange={e => handleSchemaChange(index, 'isRequired', e.target.checked)} className="mr-2 h-4 w-4 bg-gray-600 border-gray-500 rounded text-indigo-500 focus:ring-indigo-500"/>
                            Required
                        </label>
                        <button onClick={() => removeAttribute(index)} className="p-1 text-red-400 hover:text-red-300"><TrashIcon className="h-5 w-5"/></button>
                    </div>
                </div>
                {attr.type === 'dropdown' && (
                    <div className="pl-4 space-y-2">
                        {attr.options?.map((opt, optIndex) => (
                            <div key={optIndex} className="flex items-center gap-2">
                                <input type="text" placeholder={`Option ${optIndex + 1}`} value={opt} onChange={e => handleOptionChange(index, optIndex, e.target.value)} className="flex-grow bg-gray-600 text-white rounded-md p-2 border border-gray-500"/>
                                <button onClick={() => removeOption(index, optIndex)} className="p-1 text-red-400 hover:text-red-300"><TrashIcon className="h-4 w-4"/></button>
                            </div>
                        ))}
                        <button onClick={() => addOption(index)} className="text-sm text-indigo-400 hover:text-indigo-300">+ Add Option</button>
                    </div>
                )}
            </div>
        ))}
        </div>
        <div className="flex justify-between items-center mt-6">
            <button onClick={addAttribute} className="py-2 px-4 text-sm font-semibold bg-gray-600 hover:bg-gray-500 rounded-md">Add Attribute</button>
            <div>
                 <button onClick={() => setShowSchemaEditor(false)} className="py-2 px-4 text-sm font-semibold hover:bg-gray-600 rounded-md mr-2">Cancel</button>
                <button onClick={saveSchema} className="py-2 px-4 text-sm font-semibold bg-indigo-500 hover:bg-indigo-600 rounded-md">Save Schema</button>
            </div>
        </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
          <h2 className="text-xl font-bold text-white">{showSchemaEditor ? "Edit Schema" : (item ? 'Edit Item' : 'Add New Item')}</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-700">
            <XIcon className="h-6 w-6 text-gray-400" />
          </button>
        </div>
        
        <div className="p-6 overflow-y-auto">
        {showSchemaEditor ? renderSchemaEditor() : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Name</label>
              <input type="text" value={name} onChange={e => setName(e.target.value)} required className="w-full bg-gray-700 text-white rounded-md p-2 border border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Description</label>
              <textarea value={description} onChange={e => setDescription(e.target.value)} rows={3} className="w-full bg-gray-700 text-white rounded-md p-2 border border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
            </div>
             <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Count</label>
              <input type="number" value={count} onChange={e => setCount(parseInt(e.target.value, 10))} min="1" required className="w-full bg-gray-700 text-white rounded-md p-2 border border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
            </div>

            {collection.attributeSchema.length > 0 && <hr className="border-gray-700"/>}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {collection.attributeSchema.map(def => (
                <div key={def.id}>
                  <label className="block text-sm font-medium text-gray-300 mb-1">{def.name} {def.isRequired && <span className="text-red-400">*</span>}</label>
                  {renderAttributeInput(def)}
                </div>
              ))}
            </div>
            {collection.attributeSchema.length === 0 && (
                <div className="text-center text-gray-400 p-4 bg-gray-700 rounded-md">
                    <p>No attributes defined for this collection type.</p>
                </div>
            )}
            
            <div className="pt-4 flex justify-between items-center">
                <button type="button" onClick={() => setShowSchemaEditor(true)} className="py-2 px-4 text-sm font-semibold text-indigo-400 hover:bg-gray-700 rounded-md">Edit Attributes</button>
                <div className="space-x-2">
                    <button type="button" onClick={onClose} className="py-2 px-4 font-semibold hover:bg-gray-700 rounded-md">Cancel</button>
                    <button type="submit" className="py-2 px-6 bg-indigo-500 text-white font-semibold rounded-lg hover:bg-indigo-600 transition-colors">Save</button>
                </div>
            </div>
          </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ItemDetailModal;
