import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { User, Phone, MapPin, Save, Trash2, Skull, AlertTriangle } from 'lucide-react';

export default function Account() {
  const { currentUser, updateUserProfile, deleteAccount } = useAuth();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    firstName: currentUser?.firstName || '',
    lastName: currentUser?.lastName || '',
    phone: currentUser?.phone || '',
    address: currentUser?.address || ''
  });
  
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleUpdate(e) {
    e.preventDefault();
    setLoading(true);
    try {
      await updateUserProfile(currentUser.uid, formData);
      setMessage("Profile Updated Successfully!");
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      console.error(err);
      setMessage("Failed to update profile.");
    }
    setLoading(false);
  }

  async function handleDelete() {
    try {
      await deleteAccount();
      navigate('/');
    } catch (err) {
      alert("Failed to delete account. You might need to re-login first for security.");
    }
  }

  return (
    <div className="min-h-screen bg-brand-bg p-6 pb-20 flex justify-center items-start pt-12">
      <div className="w-full max-w-2xl">
        
        {/* Header */}
        <div className="mb-8 flex items-center gap-4">
          <div className="bg-brand-black text-white p-3 transform -rotate-2">
            <User size={32} strokeWidth={2.5} />
          </div>
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">
            Account <span className="text-brand-pink">Settings</span>
          </h1>
        </div>

        {/* Success Message */}
        {message && (
          <div className="mb-6 bg-brand-cyan text-brand-black border-2 border-brand-black p-4 font-black uppercase shadow-funky">
            {message}
          </div>
        )}

        {/* --- SETTINGS FORM --- */}
        <div className="bg-white border-4 border-brand-black shadow-funky p-8 mb-12">
          <form onSubmit={handleUpdate} className="space-y-6">
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block font-black mb-2 uppercase text-sm">First Name</label>
                <input name="firstName" value={formData.firstName} onChange={handleChange} className="w-full p-3 border-2 border-brand-black focus:shadow-funky transition-all outline-none font-bold" />
              </div>
              <div>
                <label className="block font-black mb-2 uppercase text-sm">Last Name</label>
                <input name="lastName" value={formData.lastName} onChange={handleChange} className="w-full p-3 border-2 border-brand-black focus:shadow-funky transition-all outline-none font-bold" />
              </div>
            </div>

            <div>
              <label className="block font-black mb-2 uppercase text-sm flex items-center gap-2"><Phone size={16}/> Phone</label>
              <input name="phone" value={formData.phone} onChange={handleChange} className="w-full p-3 border-2 border-brand-black focus:shadow-funky transition-all outline-none font-bold" />
            </div>

            <div>
              <label className="block font-black mb-2 uppercase text-sm flex items-center gap-2"><MapPin size={16}/> Shipping Address</label>
              <textarea name="address" rows="3" value={formData.address} onChange={handleChange} className="w-full p-3 border-2 border-brand-black focus:shadow-funky transition-all outline-none font-bold" />
            </div>

            <button disabled={loading} className="bg-brand-yellow text-brand-black border-2 border-brand-black px-6 py-3 font-black uppercase shadow-funky hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all flex items-center gap-2 w-full justify-center">
              <Save size={20} />
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </form>
        </div>

        {/* --- DANGER ZONE --- */}
        <div className="border-4 border-red-600 bg-red-50 p-8 relative overflow-hidden">
            {/* Caution Strip */}
            <div className="absolute top-0 left-0 w-full h-2 bg-red-600 flex gap-2"></div>
            
            <h2 className="text-2xl font-black uppercase text-red-600 mb-4 flex items-center gap-2">
                <AlertTriangle strokeWidth={3} /> Danger Zone
            </h2>

            {!showDeleteConfirm ? (
                <button 
                    type="button"
                    onClick={() => setShowDeleteConfirm(true)}
                    className="w-full bg-red-600 text-white border-2 border-brand-black px-6 py-4 font-black uppercase shadow-funky hover:bg-red-700 hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all flex items-center justify-center gap-3"
                >
                    <Trash2 size={24} /> Delete Account
                </button>
            ) : (
                <div className="text-center animate-pulse">
                    <p className="font-bold text-red-600 mb-4 text-lg">ARE YOU ABSOLUTELY SURE? THIS CANNOT BE UNDONE.</p>
                    <div className="flex gap-4 justify-center">
                        <button 
                            onClick={() => setShowDeleteConfirm(false)}
                            className="bg-gray-200 border-2 border-brand-black px-6 py-2 font-black uppercase hover:bg-gray-300"
                        >
                            Cancel
                        </button>
                        <button 
                            onClick={handleDelete}
                            className="bg-black text-red-500 border-2 border-red-600 px-6 py-2 font-black uppercase hover:bg-red-600 hover:text-white flex items-center gap-2"
                        >
                            <Skull size={20} /> SELF DESTRUCT
                        </button>
                    </div>
                </div>
            )}
        </div>

      </div>
    </div>
  );
}