import React, { useState } from 'react';

function WishItem({ wish, onRequestToggle, onRequestDelete, onRequestEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(wish.text);

  const handleEditClick = () => {
    // Saat tombol simpan ditekan, minta konfirmasi dulu
    if (isEditing && editText.trim() !== wish.text) {
      onRequestEdit(wish.id, editText, () => setIsEditing(false)); 
    } else {
      setIsEditing(!isEditing);
    }
  };

  return (
    <div className={`group relative flex items-center justify-between p-5 mb-4 bg-white rounded-xl border transition-all duration-300 ${wish.completed ? 'border-indigo-100 bg-indigo-50/50' : 'border-slate-100 shadow-sm hover:shadow-lg hover:-translate-y-1'}`}>
      
      <div className="flex items-center gap-4 flex-1 overflow-hidden">
        {/* Tombol Checklist Custom */}
        <button
          onClick={() => onRequestToggle(wish.id)}
          className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all ${wish.completed ? 'bg-green-500 border-green-500 text-white' : 'border-slate-300 text-transparent hover:border-indigo-400'}`}
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </button>

      
        {isEditing ? (
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="flex-1 p-2 text-lg font-medium text-indigo-900 bg-indigo-50 border-b-2 border-indigo-500 focus:outline-none"
            autoFocus
          />
        ) : (
          <span className={`text-lg font-medium truncate transition-all ${wish.completed ? 'line-through text-slate-400' : 'text-slate-700'}`}>
            {wish.text}
          </span>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-2 ml-4 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
        <button 
          onClick={handleEditClick}
          disabled={wish.completed} 
          className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all disabled:opacity-30"
          title="Edit"
        >
          {isEditing ? (
            // Ikon Save
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            // Ikon Edit Pencil
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
          )}
        </button>
        
        <button 
          onClick={() => onRequestDelete(wish.id)} 
          className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
          title="Hapus"
        >
          {/* Ikon Sampah */}
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default WishItem;