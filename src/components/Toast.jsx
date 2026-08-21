import React, { useEffect } from 'react';
import { CheckCircle2, X } from 'lucide-react';

export default function Toast({ message, onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  if (!message) return null;

  return (
    <div className="toast-notification">
      <CheckCircle2 size={18} color="#4ADE80" />
      <span>{message}</span>
      <button
        onClick={onClose}
        style={{ color: 'rgba(255,255,255,0.6)', marginLeft: '12px' }}
      >
        <X size={16} />
      </button>
    </div>
  );
}
