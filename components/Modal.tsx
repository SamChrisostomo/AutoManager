import React, { useEffect } from 'react';
import { Icons } from '../constants';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
}

export const Modal: React.FC<ModalProps> = ({ 
  isOpen, 
  onClose, 
  title, 
  description, 
  children,
  maxWidth = 'lg' 
}) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const maxWidthClass = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    '2xl': 'max-w-2xl',
  }[maxWidth];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="absolute inset-0" 
        onClick={onClose}
        aria-hidden="true" 
      />
      
      <div className={`relative w-full ${maxWidthClass} z-50 animate-in zoom-in-95 duration-200`}>
        <Card className="shadow-xl">
          <CardHeader className="space-y-1">
            <div className="flex items-center justify-between">
              <CardTitle>{title}</CardTitle>
              <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8">
                <Icons.X />
              </Button>
            </div>
            {description && <CardDescription>{description}</CardDescription>}
          </CardHeader>
          <CardContent className="max-h-[80vh] overflow-y-auto">
            {children}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};