import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { Button } from './ui/button';

const Modal = ({ isOpen, onClose, children, title }) => {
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

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-quiet-off-white rounded-lg shadow-2xl">
        <div className="sticky top-0 bg-quiet-off-white border-b border-quiet-steel px-6 py-4 flex justify-between items-center">
          <h3 className="text-2xl font-serif font-bold text-quiet-charcoal">{title}</h3>
          <Button
            onClick={onClose}
            variant="ghost"
            size="icon"
            className="hover:bg-gray-100"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;
