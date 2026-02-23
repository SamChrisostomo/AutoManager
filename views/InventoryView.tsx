import React, { useState, useEffect } from 'react';
import { useInventory } from '../hooks/useInventory';
import { InventoryItem } from '../types';
import { Icons } from '../constants';
import { Modal } from '../components/Modal';
import { Button } from '../components/ui/button';
import { PageTemplate } from '../components/templates/PageTemplate';
import { SearchInput } from '../components/ui/search-input';
import { InventoryTable } from '../components/features/inventory/InventoryTable';
import { InventoryForm } from '../components/features/inventory/InventoryForm';

export const InventoryView: React.FC = () => {
  const { items, loading, fetchInventory, createItem, updateItem, deleteItem } = useInventory();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);
  const [itemToDelete, setItemToDelete] = useState<InventoryItem | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchInventory();
  }, [fetchInventory]);

  const filteredItems = items.filter(item => {
    const query = searchQuery.toLowerCase();
    return (
      item.name.toLowerCase().includes(query) ||
      item.sku.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query)
    );
  });

  const handleCreateOrUpdate = async (data: any) => {
    try {
      if (editingItem) {
        await updateItem(editingItem.id, data);
      } else {
        await createItem(data);
      }
      handleCloseModal();
    } catch (e: any) {
      alert(e.message);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
  };

  const handleEditClick = (item: InventoryItem) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleDelete = async () => {
    if (!itemToDelete) return;
    await deleteItem(itemToDelete.id);
    setItemToDelete(null);
  };

  return (
    <>
      <PageTemplate
        title="Inventory"
        description="Manage parts and services"
        filters={
          <SearchInput 
            placeholder="Search items..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        }
        actions={
          <Button onClick={() => setIsModalOpen(true)} className="w-full sm:w-auto">
            <Icons.Plus />
            <span className="ml-2">New Item</span>
          </Button>
        }
      >
        <InventoryTable 
          items={filteredItems} 
          onEdit={handleEditClick} 
          onDelete={setItemToDelete} 
          searchQuery={searchQuery} 
        />
      </PageTemplate>

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingItem ? 'Edit Item' : 'Add New Item'}
        description={editingItem ? 'Update inventory details' : 'Register a new part or service'}
        maxWidth="lg"
      >
        <InventoryForm 
          initialData={editingItem || undefined}
          onSubmit={handleCreateOrUpdate}
          onCancel={handleCloseModal}
          isSubmitting={loading}
        />
      </Modal>

      {itemToDelete && (
        <Modal
          isOpen={!!itemToDelete}
          onClose={() => setItemToDelete(null)}
          title="Delete Item"
          maxWidth="sm"
        >
          <div className="space-y-4">
             <div className="flex justify-center">
                <div className="p-4 bg-red-100 dark:bg-red-900/30 rounded-full text-red-600">
                  <Icons.Trash />
                </div>
             </div>
             <p className="text-center text-slate-600 dark:text-slate-300">
               Are you sure you want to delete <strong>{itemToDelete.name}</strong>?
             </p>
             <div className="flex gap-3 pt-2">
               <Button variant="outline" className="flex-1" onClick={() => setItemToDelete(null)}>Cancel</Button>
               <Button variant="destructive" className="flex-1" onClick={handleDelete}>Delete</Button>
             </div>
          </div>
        </Modal>
      )}
    </>
  );
};