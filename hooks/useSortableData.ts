import { useState, useMemo } from 'react';
import { Icons } from '../constants';
import React from 'react';

type SortConfig<T> = {
  key: keyof T | string;
  direction: 'ascending' | 'descending';
};

export const useSortableData = <T>(items: T[], config: SortConfig<T> | null = null) => {
  const [sortConfig, setSortConfig] = useState<SortConfig<T> | null>(config);

  const sortedItems = useMemo(() => {
    const sortableItems = [...items];
    if (sortConfig !== null) {
      sortableItems.sort((a, b) => {
        // Handle nested keys (e.g. 'client.name') if we pass a string dot notation, 
        // but for safety in this strict TS env, we'll cast to any for dynamic access 
        // or expect simple keys.
        const aValue = (a as any)[sortConfig.key];
        const bValue = (b as any)[sortConfig.key];

        if (aValue < bValue) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [items, sortConfig]);

  const requestSort = (key: keyof T | string) => {
    let direction: 'ascending' | 'descending' = 'ascending';
    if (
      sortConfig &&
      sortConfig.key === key &&
      sortConfig.direction === 'ascending'
    ) {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  const getSortIcon = (key: keyof T | string) => {
    if (!sortConfig || sortConfig.key !== key) {
      return React.createElement(Icons.ChevronsUpDown, {});
    }
    return sortConfig.direction === 'ascending' 
      ? React.createElement(Icons.ChevronUp, {})
      : React.createElement(Icons.ChevronDown, {});
  };

  return { items: sortedItems, requestSort, sortConfig, getSortIcon };
};