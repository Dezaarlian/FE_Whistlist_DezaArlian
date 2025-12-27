import React, { useState, useEffect } from 'react';
import WishForm from './components/WishForm';
import WishItem from './components/WishItem';
import EmptyState from './components/EmptyState';
import Modal from './components/Modal';

function App() {
  const [wishes, setWishes] = useState(() => {
    const saved = localStorage.getItem('wishlist-plus');
    return saved ? JSON.parse(saved) : [];
  });

  // pop up
  const [modal, setModal] = useState({
    isOpen: false,
    type: '', 
    title: '',
    message: '',
    data: null, 
  });

  // Simpan ke LocalStorage otomatis
  useEffect(() => {
    localStorage.setItem('wishlist-plus', JSON.stringify(wishes));
  }, [wishes]);

  // crud

  const executeDelete = () => {
    setWishes(wishes.filter(w => w.id !== modal.data));
    closeModal();
  };

  const executeToggle = () => {
    setWishes(wishes.map(w => w.id === modal.data ? { ...w, completed: !w.completed } : w));
    closeModal();
  };

  const executeEdit = () => {
    const { id, newText, callback } = modal.data;
    setWishes(wishes.map(w => w.id === id ? { ...w, text: newText } : w));
    if (callback) callback(); // Mematikan mode edit di komponen item
    closeModal();
  };

  // handler

  const requestDelete = (id) => {
    setModal({
      isOpen: true,
      type: 'delete',
      title: 'Hapus Keinginan?',
      message: 'Barang ini akan dihapus permanen dari daftar kamu. Yakin?',
      data: id,
    });
  };

  const requestToggle = (id) => {
    const item = wishes.find(w => w.id === id);

    const isFinishing = !item.completed;
    
    setModal({
      isOpen: true,
      type: 'toggle',
      title: isFinishing ? 'Wujudkan Keinginan!' : 'Batalkan Status?',
      message: isFinishing 
        ? 'Wah! Kamu yakin sudah mendapatkan barang ini? Tandai sebagai selesai?' 
        : 'Yakin ingin menandai barang ini sebagai belum terbeli lagi?',
      data: id,
    });
  };

  const requestEdit = (id, newText, callback) => {
    setModal({
      isOpen: true,
      type: 'edit',
      title: 'Simpan Perubahan?',
      message: 'Kamu mengubah nama keinginan ini. Simpan perubahan?',
      data: { id, newText, callback },
    });
  };

  const addWish = (text) => {
    setWishes([{ id: Date.now(), text, completed: false }, ...wishes]);
  };

  const closeModal = () => {
    setModal({ ...modal, isOpen: false });
  };

  // Statistik Progress
  const completedCount = wishes.filter(w => w.completed).length;
  const progress = wishes.length > 0 ? (completedCount / wishes.length) * 100 : 0;

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 pb-20">
      
      {/* Background Decoration */}
      <div className="fixed top-0 left-0 w-full h-80 bg-gradient-to-b from-indigo-600 to-indigo-800 rounded-b-[3rem] shadow-xl z-0"></div>

      <div className="relative z-10 w-full max-w-lg mx-auto px-4 pt-12">
        
        {/* HEADER */}
        <header className="mb-10 text-center text-white">
          <div className="inline-block p-3 rounded-full bg-white/10 backdrop-blur-md mb-4 border border-white/20">
            <span className="text-3xl">🎁</span>
          </div>
          <h1 className="text-4xl font-extrabold mb-2 tracking-tight drop-shadow-md">Dream List</h1>
          <p className="text-indigo-100 font-medium text-lg opacity-90">
            Kelola impianmu, wujudkan satu per satu.
          </p>
        </header>

        {/* PROGRESS CARD */}
        <div className="bg-white p-6 rounded-2xl shadow-xl mb-8 border border-slate-100">
          <div className="flex justify-between items-end mb-2">
            <span className="text-sm font-bold text-slate-500 uppercase tracking-wide">Pencapaianmu</span>
            <span className="text-2xl font-bold text-indigo-600">{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-4 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-indigo-500 to-purple-500 h-4 rounded-full transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(99,102,241,0.5)]" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="text-center text-slate-400 text-xs mt-3">
            {completedCount} dari {wishes.length} keinginan terpenuhi
          </p>
        </div>

        {/* FORM INPUT */}
        <WishForm onAdd={addWish} />

        {/* LIST ITEM */}
        <div className="space-y-4">
          {wishes.length === 0 ? (
            <EmptyState />
          ) : (
            wishes.map(wish => (
              <WishItem 
                key={wish.id} 
                wish={wish} 
                onRequestToggle={requestToggle} 
                onRequestDelete={requestDelete} 
                onRequestEdit={requestEdit} 
              />
            ))
          )}
        </div>
      </div>

      {/* MODAL COMPONENT */}
      <Modal 
        isOpen={modal.isOpen}
        type={modal.type}
        title={modal.title}
        message={modal.message}
        onConfirm={modal.type === 'delete' ? executeDelete : modal.type === 'toggle' ? executeToggle : executeEdit}
        onCancel={closeModal}
      />
    </div>
  );
}

export default App;