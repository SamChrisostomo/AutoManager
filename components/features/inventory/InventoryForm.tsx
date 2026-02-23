import React, { useState, useEffect } from 'react';
import { InventoryItem } from '../../../types';
import { Button } from '../../ui/button';
import { Input } from '../../ui/input';
import { Label } from '../../ui/label';

interface InventoryFormProps {
  initialData?: Partial<InventoryItem>;
  onSubmit: (data: any) => Promise<void>;
  onCancel: () => void;
  isSubmitting?: boolean;
}

export const InventoryForm: React.FC<InventoryFormProps> = ({ initialData, onSubmit, onCancel, isSubmitting }) => {
  const [formData, setFormData] = useState({
    name: '',
    type: 'PART',
    sku: '',
    description: '',
    stockQuantity: '0',
    unitPrice: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        type: initialData.type || 'PART',
        sku: initialData.sku || '',
        description: initialData.description || '',
        stockQuantity: initialData.stockQuantity?.toString() || '0',
        unitPrice: initialData.unitPrice?.toString() || ''
      });
    }
  }, [initialData]);

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => { const n = { ...prev }; delete n[field]; return n; });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.sku) newErrors.sku = "SKU is required";
    if (!formData.unitPrice) newErrors.unitPrice = "Price is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSubmit({
      ...formData,
      stockQuantity: parseInt(formData.stockQuantity) || 0,
      unitPrice: parseFloat(formData.unitPrice)
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="md:col-span-2">
          <Label className="mb-2 block">Type</Label>
          <div className="flex gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input 
                type="radio" 
                checked={formData.type === 'PART'} 
                onChange={() => handleChange('type', 'PART')}
                className="text-blue-600"
              />
              <span className="text-slate-700 dark:text-slate-300">Part (Stockable)</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input 
                type="radio" 
                checked={formData.type === 'SERVICE'} 
                onChange={() => handleChange('type', 'SERVICE')}
                className="text-blue-600"
              />
              <span className="text-slate-700 dark:text-slate-300">Service (Labor/Fee)</span>
            </label>
          </div>
        </div>

        <div>
          <Label htmlFor="sku">SKU / Code</Label>
          <Input 
            id="sku"
            value={formData.sku}
            onChange={(e) => handleChange('sku', e.target.value)}
            placeholder="e.g. OIL-5W30"
          />
          {errors.sku && <p className="text-xs text-red-500 mt-1">{errors.sku}</p>}
        </div>

        <div>
          <Label htmlFor="name">Item Name</Label>
          <Input 
            id="name"
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
            placeholder="e.g. Synthetic Oil"
          />
          {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
        </div>

        <div className="md:col-span-2">
          <Label htmlFor="description">Description</Label>
          <textarea
            id="description"
            value={formData.description}
            onChange={(e) => handleChange('description', e.target.value)}
            rows={2}
            className="w-full px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
            placeholder="Item details..."
          />
        </div>

        <div>
          <Label htmlFor="unitPrice">Unit Price ($)</Label>
          <Input 
            id="unitPrice"
            type="number"
            min="0"
            step="0.01"
            value={formData.unitPrice}
            onChange={(e) => handleChange('unitPrice', e.target.value)}
          />
          {errors.unitPrice && <p className="text-xs text-red-500 mt-1">{errors.unitPrice}</p>}
        </div>

        <div>
          <Label htmlFor="stockQuantity">Stock Quantity</Label>
          <Input 
            id="stockQuantity"
            type="number"
            min="0"
            disabled={formData.type === 'SERVICE'}
            value={formData.stockQuantity}
            onChange={(e) => handleChange('stockQuantity', e.target.value)}
            className={formData.type === 'SERVICE' ? 'opacity-50 cursor-not-allowed' : ''}
          />
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : 'Save Item'}
        </Button>
      </div>
    </form>
  );
};