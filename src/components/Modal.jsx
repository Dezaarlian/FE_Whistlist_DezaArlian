import React from 'react';

function Modal({ isOpen, title, message, onConfirm, onCancel, type }) {
  if (!isOpen) return null;

  const confirmBtnColor = type === 'delete' 
    ? 'bg-red-500 hover:bg-red-600' 
    : 'bg-indigo-600 hover:bg-indigo-700';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm transition-all">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden transform transition-all scale-100">
        
        {/* Header Modal */}
        <div className={`p-4 ${type === 'delete' ? 'bg-red-50' : 'bg-indigo-50'} border-b border-slate-100`}>
          <h3 className={`text-lg font-bold ${type === 'delete' ? 'text-red-600' : 'text-indigo-700'}`}>
            {title}
          </h3>
        </div>

        {/* Isi Pesan */}
        <div className="p-6">
          <p className="text-slate-600 text-base leading-relaxed">{message}</p>
        </div>

        {/* Tombol Aksi */}
        <div className="flex justify-end gap-3 p-4 bg-slate-50">
          <button
            onClick={onCancel}
            className="px-4 py-2 text-slate-600 font-medium bg-white border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors"
          >
            Batal
          </button>
          <button
            onClick={onConfirm}
            className={`px-4 py-2 text-white font-semibold rounded-lg shadow-md transition-all ${confirmBtnColor}`}
          >
            Ya, Lanjutkan
          </button>
        </div>
      </div>
    </div>
  );
}

export default Modal;