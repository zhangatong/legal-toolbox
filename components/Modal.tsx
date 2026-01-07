import React from 'react';
import { LegalResource } from '../types';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  resource: LegalResource | null;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, resource }) => {
  if (!isOpen || !resource) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 transition-opacity">
      <div className="bg-white rounded-lg shadow-xl max-w-lg w-full overflow-hidden transform transition-all">
        <div className="bg-slate-800 p-4 flex justify-between items-center text-white">
          <h3 className="text-lg font-semibold">{resource.name}</h3>
          <button onClick={onClose} className="hover:text-gray-300">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="p-6">
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">资源类别</label>
            <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2.5 py-0.5 rounded-full font-semibold">
              {resource.category}
            </span>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">网站介绍</label>
            <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">
              {resource.description || "暂无详细介绍。"}
            </p>
          </div>

          <div className="flex justify-end pt-4 border-t">
            <a
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center px-4 py-3 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md transition-colors"
            >
              立即访问官方网站
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;