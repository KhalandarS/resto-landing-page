import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MenuItem } from '../types';
import { ADMIN_CREDENTIALS } from '../constants';
import { Trash2, Plus, LogOut, LayoutDashboard, UtensilsCrossed, DollarSign, Image as ImageIcon, ArrowRight, ChefHat, Edit3, X, Save, Upload, Link as LinkIcon } from 'lucide-react';

interface AdminProps {
  menuItems: MenuItem[];
  setMenuItems: React.Dispatch<React.SetStateAction<MenuItem[]>>;
}

const Admin: React.FC<AdminProps> = ({ menuItems, setMenuItems }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // --- EDIT STATE ---
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);

  // --- DRAG & DROP STATE ---
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form State
  const [newItem, setNewItem] = useState<Partial<MenuItem>>({
    category: 'Starter',
    name: '',
    description: '',
    price: 0,
    imageUrl: ''
  });

  // Derived Stats
  const totalItems = menuItems.length;
  const avgPrice = totalItems > 0 ? Math.round(menuItems.reduce((acc, item) => acc + item.price, 0) / totalItems) : 0;
  const categoriesCount = new Set(menuItems.map(i => i.category)).size;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      setIsLoggedIn(true);
      setError('');
    } else {
      setError('Invalid Access Credentials');
    }
  };

  // --- DRAG & DROP HANDLERS ---
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
        alert("Please upload an image file");
        return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
        const base64String = reader.result as string;
        setNewItem(prev => ({ ...prev, imageUrl: base64String }));
    };
    reader.readAsDataURL(file);
  };

  // --- CRUD HANDLERS ---
  const handleEditClick = (item: MenuItem) => {
    setIsEditing(true);
    setEditId(item.id);
    setNewItem({
        name: item.name,
        description: item.description,
        price: item.price,
        imageUrl: item.imageUrl,
        category: item.category
    });
    // Scroll to top of the scroll container
    const scrollContainer = document.getElementById('admin-scroll-container');
    if (scrollContainer) {
        scrollContainer.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditId(null);
    setNewItem({ category: 'Starter', name: '', description: '', price: 0, imageUrl: '' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.name || !newItem.price || !newItem.description || !newItem.imageUrl) {
        alert("Please fill in all fields (Image is required)");
        return;
    }

    if (isEditing && editId) {
        setMenuItems(prev => prev.map(item => 
            item.id === editId 
            ? { ...item, ...newItem } as MenuItem
            : item
        ));
        handleCancelEdit();
    } else {
        const item: MenuItem = {
            id: Date.now().toString(),
            name: newItem.name!,
            description: newItem.description!,
            price: Number(newItem.price),
            imageUrl: newItem.imageUrl!,
            category: newItem.category as any || 'Starter',
        };
        setMenuItems([...menuItems, item]);
        setNewItem({ category: 'Starter', name: '', description: '', price: 0, imageUrl: '' });
    }
  };

  const handleDelete = (id: string) => {
    if(window.confirm("Delete this item permanently?")) {
        setMenuItems(menuItems.filter(item => item.id !== id));
        if (editId === id) handleCancelEdit();
    }
  };

  // --- 1. LOGIN SCREEN (UNCHANGED) ---
  if (!isLoggedIn) {
    return (
      <div className="h-screen w-full flex bg-[#050505] overflow-hidden">
        {/* LEFT: Visual Side */}
        <div className="hidden lg:block w-[55%] relative h-full">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/20 to-[#050505] z-10 pointer-events-none"></div>
            <div className="absolute inset-0 bg-black/30 z-0"></div>
            <img 
                src="https://images.unsplash.com/photo-1688228364972-c8dd37924945?q=80&w=687&auto=format&fit=crop" 
                alt="Admin Background" 
                className="w-full h-full object-cover object-center"
            />
            <div className="absolute bottom-16 left-16 z-20">
                <div className="w-16 h-1 bg-[#F4C430] mb-6"></div>
                <h1 className="text-6xl font-royal font-black text-white mb-4 drop-shadow-lg leading-tight">
                  Culinary <br/> <span className="text-[#F4C430]">Mastery</span>
                </h1>
                <p className="text-gray-200 text-lg tracking-wide font-serif italic max-w-md border-l-4 border-[#F4C430]/50 pl-6 py-2 bg-black/20 backdrop-blur-sm rounded-r-lg">
                    "You’re not just managing dishes—you’re shaping experiences."
                </p>
            </div>
        </div>

        {/* RIGHT: Form Side */}
        <div className="w-full lg:w-[45%] flex items-center justify-center p-12 bg-[#050505] relative h-full">
            <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#333 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
            <div className="max-w-md w-full space-y-12 relative z-10">
                <div className="space-y-3">
                    <div className="flex items-center gap-3 mb-2">
                         <ChefHat className="text-[#F4C430]" size={32} />
                         <span className="font-royal font-bold text-xl text-white tracking-widest">KABAB ADDA</span>
                    </div>
                    <h2 className="text-4xl font-bold text-white font-sans tracking-tight">Welcome Back</h2>
                    <p className="text-gray-500 text-sm">Enter your credentials to access the admin portal.</p>
                </div>
                <form onSubmit={handleLogin} className="space-y-8">
                    <div className="space-y-5">
                        <div className="group">
                            <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 group-focus-within:text-[#F4C430] transition-colors">Username</label>
                            <input 
                                type="text" 
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full bg-[#111] border border-[#222] rounded-xl px-5 py-4 text-white focus:outline-none focus:border-[#F4C430] focus:ring-1 focus:ring-[#F4C430] transition-all placeholder:text-gray-700 text-sm"
                                placeholder="Enter Admin ID"
                            />
                        </div>
                        <div className="group">
                            <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 group-focus-within:text-[#F4C430] transition-colors">Password</label>
                            <input 
                                type="password" 
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-[#111] border border-[#222] rounded-xl px-5 py-4 text-white focus:outline-none focus:border-[#F4C430] focus:ring-1 focus:ring-[#F4C430] transition-all placeholder:text-gray-700 text-sm"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>
                    {error && <div className="text-red-400 text-xs bg-red-900/10 p-4 rounded-lg border border-red-900/20 text-center font-medium">{error}</div>}
                    <button type="submit" className="w-full bg-[#F4C430] hover:bg-[#ffcf40] text-black font-black py-4 rounded-xl transition-all flex items-center justify-center gap-3 group uppercase tracking-widest text-xs hover:shadow-[0_0_20px_rgba(244,196,48,0.3)] hover:scale-[1.02]">
                        Access Dashboard <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform"/>
                    </button>
                </form>
            </div>
        </div>
      </div>
    );
  }

  // --- 2. DASHBOARD LAYOUT (FIXED SCROLLING) ---
  return (
    // FIX 1: Use h-full and overflow-y-auto to allow scrolling inside the fixed App container
    <div id="admin-scroll-container" className="h-full overflow-y-auto bg-[#050505] text-white font-sans pb-24">
      <style>
        {`
          .custom-scrollbar::-webkit-scrollbar { width: 6px; }
          .custom-scrollbar::-webkit-scrollbar-track { background: #1a1a1a; border-radius: 4px; }
          .custom-scrollbar::-webkit-scrollbar-thumb { background: #F4C430; border-radius: 4px; }
          .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #d4a010; }
        `}
      </style>

      {/* Top Nav */}
      <nav className="border-b border-white/5 bg-[#0a0a0a]/90 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
            <div className="flex items-center gap-3">
                <div className="bg-[#F4C430] p-2 rounded-lg text-black">
                    <ChefHat size={20} />
                </div>
                <div>
                    <h1 className="font-royal font-bold text-lg tracking-wide">KABAB ADDA</h1>
                    <p className="text-[10px] text-gray-500 uppercase tracking-wider">Admin Dashboard</p>
                </div>
            </div>
            <button onClick={() => setIsLoggedIn(false)} className="text-xs font-bold text-gray-400 hover:text-white transition-colors flex items-center gap-2">
                <LogOut size={16} /> SIGN OUT
            </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-12">
        
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <StatCard icon={<UtensilsCrossed size={20}/>} label="Total Items" value={totalItems} />
            <StatCard icon={<DollarSign size={20}/>} label="Average Price" value={`₹${avgPrice}`} />
            <StatCard icon={<LayoutDashboard size={20}/>} label="Categories" value={categoriesCount} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* LEFT: Creator Panel */}
          <div className="lg:col-span-4">
            {/* FIX 2: Removed sticky on mobile, added sticky on lg screens only */}
            <div className={`border rounded-xl p-6 transition-colors duration-300 lg:sticky lg:top-28 ${isEditing ? 'bg-[#1a1a1a] border-[#F4C430]' : 'bg-[#111] border-[#222]'}`}>
              
              <div className="flex items-center justify-between mb-6 border-b border-white/10 pb-4">
                <h3 className={`text-lg font-bold ${isEditing ? 'text-[#F4C430]' : 'text-white'}`}>
                    {isEditing ? 'Edit Dish' : 'Create Dish'}
                </h3>
                {isEditing ? (
                    <button onClick={handleCancelEdit} className="text-red-400 hover:text-white transition-colors">
                        <X size={20} />
                    </button>
                ) : (
                    <Plus size={18} className="text-[#F4C430]" />
                )}
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-4">
                    <input required type="text" placeholder="Dish Name" value={newItem.name || ''} onChange={e => setNewItem({...newItem, name: e.target.value})} className="w-full bg-[#080808] border border-[#333] rounded p-3 text-sm focus:border-[#F4C430] focus:outline-none transition-colors text-white" />
                    
                    <div className="grid grid-cols-2 gap-4">
                        <input required type="number" placeholder="Price (₹)" value={newItem.price || ''} onChange={e => setNewItem({...newItem, price: Number(e.target.value)})} className="w-full bg-[#080808] border border-[#333] rounded p-3 text-sm focus:border-[#F4C430] focus:outline-none transition-colors text-white" />
                         <select value={newItem.category} onChange={e => setNewItem({...newItem, category: e.target.value as any})} className="w-full bg-[#080808] border border-[#333] rounded p-3 text-sm focus:border-[#F4C430] focus:outline-none transition-colors text-gray-400">
                            <option value="Starter">Starter</option>
                            <option value="Main Course">Main</option>
                            <option value="Biryani">Biryani</option>
                            <option value="Soup">Soup</option>
                            <option value="Snack">Snack</option>
                            <option value="Beverage">Drink</option>
                        </select>
                    </div>
                    
                    <textarea required placeholder="Description" value={newItem.description || ''} onChange={e => setNewItem({...newItem, description: e.target.value})} className="w-full bg-[#080808] border border-[#333] rounded p-3 text-sm h-24 resize-none focus:border-[#F4C430] focus:outline-none transition-colors text-white" />
                    
                    {/* IMAGE SECTION */}
                    <div className="space-y-3">
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Dish Image</label>
                        
                        <div 
                            className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-all relative overflow-hidden group ${
                                dragActive ? 'border-[#F4C430] bg-[#F4C430]/10' : 'border-[#333] bg-[#080808] hover:border-[#F4C430]/50'
                            }`}
                            onDragEnter={handleDrag}
                            onDragLeave={handleDrag}
                            onDragOver={handleDrag}
                            onDrop={handleDrop}
                            onClick={() => fileInputRef.current?.click()}
                        >
                            <input 
                                ref={fileInputRef}
                                type="file" 
                                className="hidden" 
                                accept="image/*"
                                onChange={handleChange} 
                            />

                            {newItem.imageUrl ? (
                                <div className="relative z-10">
                                    <img src={newItem.imageUrl} alt="Preview" className="w-full h-32 object-contain rounded-md mb-2 shadow-lg" />
                                    <p className="text-xs text-[#F4C430] font-bold">Click or Drop to Change</p>
                                </div>
                            ) : (
                                <div className="flex flex-col items-center gap-2 py-4">
                                    <Upload size={24} className="text-gray-400 group-hover:text-[#F4C430] transition-colors" />
                                    <p className="text-xs text-gray-400 font-medium">
                                        Drag & Drop Image or <span className="text-[#F4C430] underline">Browse</span>
                                    </p>
                                </div>
                            )}
                        </div>

                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                                <LinkIcon size={14} className="text-gray-500 group-focus-within:text-[#F4C430]" />
                            </div>
                            <input
                                type="url"
                                placeholder="Or paste image link here..."
                                value={newItem.imageUrl?.startsWith('data:') ? '' : newItem.imageUrl || ''}
                                onChange={e => setNewItem({...newItem, imageUrl: e.target.value})}
                                className="w-full bg-[#080808] border border-[#333] rounded p-2 pl-9 text-xs focus:border-[#F4C430] focus:outline-none transition-colors text-white placeholder:text-gray-600"
                            />
                        </div>
                    </div>
                </div>

                <button 
                    type="submit" 
                    className={`w-full py-3 rounded font-bold transition-all mt-2 text-sm uppercase tracking-wide flex items-center justify-center gap-2 ${
                        isEditing 
                        ? 'bg-[#F4C430] text-black hover:bg-white hover:scale-[1.02]' 
                        : 'bg-white text-black hover:bg-[#F4C430]'
                    }`}
                >
                  {isEditing ? <><Save size={16}/> Update Dish</> : "Add to Menu"}
                </button>
              </form>
            </div>
          </div>

          {/* RIGHT: Inventory List */}
          <div className="lg:col-span-8 space-y-4">
            <h3 className="text-lg font-bold text-gray-400 mb-4 uppercase tracking-widest text-xs">Inventory List</h3>
            
            {/* FIX 3: Removed scroll restriction on mobile (max-h-none). Added it back only for large screens (lg:max-h-[600px]) */}
            <div className="space-y-3 max-h-none lg:max-h-[600px] overflow-visible lg:overflow-y-auto pr-0 lg:pr-2 custom-scrollbar">
              <AnimatePresence>
                {menuItems.map(item => (
                    <motion.div 
                        key={item.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, height: 0 }}
                        className={`bg-[#111] border rounded-lg p-3 flex items-center gap-4 transition-all group ${
                            editId === item.id ? 'border-[#F4C430] bg-[#1a1a1a]' : 'border-[#222] hover:border-[#F4C430]/30'
                        }`}
                    >
                        <img 
                            src={item.imageUrl} 
                            alt={item.name} 
                            className="w-12 h-12 rounded bg-gray-800 object-cover flex-shrink-0" 
                        />
                        
                        <div className="flex-grow min-w-0">
                            <div className="flex items-center gap-3">
                                <h4 className={`font-bold truncate ${editId === item.id ? 'text-[#F4C430]' : 'text-white'}`}>
                                    {item.name}
                                </h4>
                                <span className="text-xs bg-[#222] px-2 py-0.5 rounded text-gray-400 border border-[#333] hidden sm:inline-block">{item.category}</span>
                            </div>
                            <p className="text-sm text-[#F4C430] font-mono mt-0.5">₹{item.price}</p>
                        </div>

                        {/* Always visible on mobile, no hover needed */}
                        <div className="flex items-center gap-2">
                            <button 
                                onClick={() => handleEditClick(item)}
                                className="p-2 text-blue-400 hover:bg-blue-500/10 rounded transition-all"
                            >
                                <Edit3 size={18} />
                            </button>
                            <button 
                                onClick={() => handleDelete(item.id)}
                                className="p-2 text-red-500 hover:bg-red-500/10 rounded transition-all"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                    </motion.div>
                ))}
              </AnimatePresence>
              {menuItems.length === 0 && (
                <div className="text-center py-20 border border-dashed border-[#222] rounded-xl bg-[#0a0a0a]">
                    <p className="text-gray-500 text-sm">No items found in inventory.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Stat Card ---
const StatCard = ({ icon, label, value }: { icon: any, label: string, value: string | number }) => (
    <div className="bg-[#111] border border-[#222] p-5 rounded-xl flex items-center justify-between group hover:border-[#F4C430]/20 transition-colors">
        <div>
            <p className="text-gray-500 text-[10px] uppercase tracking-widest font-bold mb-1">{label}</p>
            <p className="text-2xl font-bold text-white">{value}</p>
        </div>
        <div className="text-[#F4C430] opacity-50 group-hover:opacity-100 transition-opacity">
            {icon}
        </div>
    </div>
);

export default Admin;