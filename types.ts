
import React from 'react';

export type AttributeType = 'text' | 'number' | 'date' | 'dropdown';

export interface AttributeDefinition {
  id: string;
  name: string;
  type: AttributeType;
  options?: string[];
  isRequired: boolean;
}

export interface ItemAttribute {
  [key: string]: string | number | undefined;
}

export interface Item {
  id: string;
  name: string;
  description: string;
  images: string[];
  count: number;
  attributes: ItemAttribute;
  estimatedValue?: string | null;
}

export interface Collection {
  id: string;
  name: string;
  description: string;
  type: string; // e.g., 'Stamps', 'Coins'
  attributeSchema: AttributeDefinition[];
  items: Item[];
  // Fix: Add React import to use React.ComponentType
  icon: React.ComponentType<{ className?: string }>;
}
