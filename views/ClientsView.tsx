import React, { useState, useEffect } from 'react';
import { useClients } from '../hooks/useClients';
import { Client } from '../types';
import { ClientSchema } from '../lib/schemas';
import { Icons } from '../constants';
import { Modal } from '../components/Modal';
import { Button } from '../components/ui/button';

// Atoms & Molecules
import { SearchInput } from '../components/ui/search-input';

// Templates
import { PageTemplate } from '../components/templates/PageTemplate';

// Organisms
import { ClientTable } from '../components/features/clients/ClientTable';
import { ClientForm } from '../components/features/clients/ClientForm';

export const ClientsView: React.FC = () => {
  // Logic
  const { clients, loading, fetchClients, createClient, updateClient, deleteClient } = useClients();
  
  // UI State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [clientToDelete, setClientToDelete] = useState<Client | null>(null);

  useEffect(() => {
    fetchClients();
  }, [fetchClients]);

  const filteredClients = clients.filter(client => {
    const query = searchQuery.toLowerCase();
    return (
      client.name.toLowerCase().includes(query) ||
      client.email.toLowerCase().includes(query) ||
      client.phone.includes(query)
    );
  });

  const handleFormSubmit = async (data: ClientSchema) => {
    try {
      if (editingClient) {
        await updateClient(editingClient.id, data);
      } else {
        await createClient(data);
      }
      handleCloseModal();
    } catch (e) {
      console.error(e);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingClient(null);
  };

  const handleEditClick = (client: Client) => {
    setEditingClient(client);
    setIsModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!clientToDelete) return;
    await deleteClient(clientToDelete.id);
    setClientToDelete(null);
  };

  return (
    <>
      <PageTemplate
        title="Client List"
        description="Manage your customer base"
        filters={
          <SearchInput 
            placeholder="Search clients..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        }
        actions={
          <Button onClick={() => setIsModalOpen(true)} className="w-full sm:w-auto">
            <Icons.Plus />
            <span className="ml-2">New Client</span>
          </Button>
        }
      >
        <ClientTable 
          clients={filteredClients}
          isLoading={loading}
          onEdit={handleEditClick}
          onDelete={setClientToDelete}
        />
      </PageTemplate>

      {/* Feature Component: Form Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingClient ? 'Edit Client' : 'Add New Client'}
        description={editingClient ? 'Update client details below' : 'Enter client details below'}
        maxWidth="md"
      >
        <ClientForm 
          initialData={editingClient ? {
            name: editingClient.name,
            email: editingClient.email,
            phone: editingClient.phone,
            address: editingClient.address
          } : undefined}
          onSubmit={handleFormSubmit}
          onCancel={handleCloseModal}
          isSubmitting={loading}
        />
      </Modal>

      {/* Delete Confirmation Modal */}
      {clientToDelete && (
        <Modal
          isOpen={!!clientToDelete}
          onClose={() => setClientToDelete(null)}
          title="Delete Client"
          maxWidth="sm"
        >
          <div className="space-y-4">
             <div className="flex justify-center">
                <div className="p-4 bg-red-100 dark:bg-red-900/30 rounded-full text-red-600">
                  <Icons.Trash />
                </div>
             </div>
             <p className="text-center text-slate-600 dark:text-slate-300">
               Are you sure you want to delete <strong>{clientToDelete.name}</strong>? This action cannot be undone.
             </p>
             <div className="flex gap-3 pt-2">
               <Button variant="outline" className="flex-1" onClick={() => setClientToDelete(null)}>Cancel</Button>
               <Button variant="destructive" className="flex-1" onClick={confirmDelete}>Delete</Button>
             </div>
          </div>
        </Modal>
      )}
    </>
  );
};