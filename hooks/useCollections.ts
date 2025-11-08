
import { useState } from 'react';
import { Collection, Item, AttributeDefinition } from '../types';
import { BookOpenIcon, CoinIcon, StampIcon, PlusCircleIcon } from '../components/icons/Icons';

const initialCollections: Collection[] = [
  {
    id: '1',
    name: '19th Century US Stamps',
    description: 'A collection of rare and historical stamps from the United States.',
    type: 'Stamps',
    icon: StampIcon,
    attributeSchema: [
      { id: 'attr1', name: 'Year', type: 'number', isRequired: true },
      { id: 'attr2', name: 'Condition', type: 'dropdown', options: ['Mint', 'Used', 'Damaged'], isRequired: true },
      { id: 'attr3', name: 'Color', type: 'text', isRequired: false },
    ],
    items: [
      { 
        id: 'item1', 
        name: 'Inverted Jenny', 
        description: 'A famous 24-cent postage stamp from 1918.',
        images: ['https://picsum.photos/seed/jenny/400/400'], 
        count: 1, 
        attributes: { attr1: 1918, attr2: 'Mint' },
        estimatedValue: '$1.6 million'
      },
       { 
        id: 'item2', 
        name: 'Benjamin Franklin Z Grill', 
        description: 'One of the rarest US stamps.',
        images: ['https://picsum.photos/seed/franklin/400/400'], 
        count: 1, 
        attributes: { attr1: 1868, attr2: 'Used', attr3: 'Blue' },
        estimatedValue: null
      },
    ],
  },
  {
    id: '2',
    name: 'Roman Empire Coins',
    description: 'Denarii and Sestertii from the height of the Roman Empire.',
    type: 'Coins',
    icon: CoinIcon,
    attributeSchema: [
      { id: 'attr10', name: 'Emperor', type: 'text', isRequired: true },
      { id: 'attr11', name: 'Metal', type: 'dropdown', options: ['Gold', 'Silver', 'Bronze'], isRequired: true },
      { id: 'attr12', name: 'Year', type: 'number', isRequired: false },
      { id: 'attr13', name: 'Grade', type: 'text', isRequired: false },
    ],
    items: [],
  },
  {
    id: '3',
    name: 'First Edition Sci-Fi',
    description: 'First edition prints of classic science fiction novels.',
    type: 'Books',
    icon: BookOpenIcon,
    attributeSchema: [
        { id: 'attr20', name: 'Author', type: 'text', isRequired: true },
        { id: 'attr21', name: 'Publisher', type: 'text', isRequired: true },
        { id: 'attr22', name: 'Published Year', type: 'number', isRequired: true },
        { id: 'attr23', name: 'Jacket Condition', type: 'dropdown', options: ['Excellent', 'Good', 'Fair', 'Poor'], isRequired: false },
    ],
    items: [
         { 
            id: 'item3', 
            name: 'Dune', 
            description: 'First edition, first printing by Chilton Books.',
            images: ['https://picsum.photos/seed/dune/400/400'], 
            count: 1, 
            attributes: { attr20: 'Frank Herbert', attr21: 'Chilton Books', attr22: 1965, attr23: 'Good' },
            estimatedValue: '$10,000 - $15,000'
        },
    ],
  },
];


const useCollections = () => {
  const [collections, setCollections] = useState<Collection[]>(initialCollections);

  const addCollection = (name: string, type: string) => {
    const newCollection: Collection = {
      id: Date.now().toString(),
      name,
      type,
      description: '',
      icon: PlusCircleIcon,
      attributeSchema: [],
      items: [],
    };
    setCollections(prev => [...prev, newCollection]);
  };
  
  const findCollection = (collectionId: string) => {
    const collection = collections.find(c => c.id === collectionId);
    if (!collection) throw new Error('Collection not found');
    return collection;
  }

  const addItemToCollection = (collectionId: string, item: Omit<Item, 'id' | 'images'>) => {
    const newItem: Item = {
      ...item,
      id: Date.now().toString(),
      images: [`https://picsum.photos/seed/${Date.now()}/400/400`],
    };

    setCollections(prev =>
      prev.map(c =>
        c.id === collectionId ? { ...c, items: [...c.items, newItem] } : c
      )
    );
  };
  
  const updateItemInCollection = (collectionId: string, updatedItem: Item) => {
      setCollections(prev =>
        prev.map(c =>
          c.id === collectionId
            ? { ...c, items: c.items.map(item => item.id === updatedItem.id ? updatedItem : item) }
            : c
        )
    );
  };
  
  const deleteItemFromCollection = (collectionId: string, itemId: string) => {
    setCollections(prev =>
      prev.map(c =>
        c.id === collectionId
          ? { ...c, items: c.items.filter(item => item.id !== itemId) }
          : c
      )
    );
  };

  const updateItemValue = (collectionId: string, itemId: string, value: string | null) => {
    setCollections(prev =>
      prev.map(c => {
        if (c.id === collectionId) {
          return {
            ...c,
            items: c.items.map(item =>
              item.id === itemId ? { ...item, estimatedValue: value } : item
            ),
          };
        }
        return c;
      })
    );
  };
  
  const updateCollectionSchema = (collectionId: string, schema: AttributeDefinition[]) => {
      setCollections(prev =>
        prev.map(c =>
            c.id === collectionId ? { ...c, attributeSchema: schema } : c
        )
      );
  };


  return {
    collections,
    addCollection,
    addItemToCollection,
    updateItemInCollection,
    deleteItemFromCollection,
    updateItemValue,
    updateCollectionSchema,
  };
};

export type CollectionsManager = ReturnType<typeof useCollections>;

export default useCollections;
