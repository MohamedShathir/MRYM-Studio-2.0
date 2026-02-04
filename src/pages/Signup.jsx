import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserPlus, Loader2 } from 'lucide-react';

export default function Signup() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    address: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      return setError('Passwords do not match');
    }

    try {
      setError('');
      setLoading(true);
      // Pass the extra details as a third argument
      await signup(formData.email, formData.password, {
        firstName: formData.firstName,
        lastName: formData.lastName,
        phone: formData.phone,
        address: formData.address
      });
      navigate('/'); 
    } catch (err) {
      setError('Failed to create an account: ' + err.message);
    }
    setLoading(false);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-bg px-4 py-12">
      <div className="w-full max-w-2xl bg-white border-4 border-brand-black shadow-funky p-8">
        
        <div className="text-center mb-8">
          <div className="inline-block p-3 bg-brand-yellow border-2 border-brand-black rounded-full mb-4 shadow-funky">
            <UserPlus size={32} />
          </div>
          <h2 className="text-4xl font-black uppercase">Join the Club</h2>
          <p className="text-gray-600 font-bold mt-2">Create your maker profile.</p>
        </div>

        {error && <div className="bg-red-100 border-2 border-red-500 text-red-700 p-3 mb-4 font-bold">{error}</div>}

        <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">
          {/* First Name */}
          <div>
            <label className="block font-black mb-2 uppercase">First Name</label>
            <input name="firstName" required onChange={handleChange} className="w-full p-3 border-2 border-brand-black bg-brand-bg focus:shadow-funky transition-all outline-none" placeholder="Jane" />
          </div>

          {/* Last Name */}
          <div>
            <label className="block font-black mb-2 uppercase">Last Name</label>
            <input name="lastName" required onChange={handleChange} className="w-full p-3 border-2 border-brand-black bg-brand-bg focus:shadow-funky transition-all outline-none" placeholder="Doe" />
          </div>

          {/* Email */}
          <div className="md:col-span-2">
            <label className="block font-black mb-2 uppercase">Email</label>
            <input name="email" type="email" required onChange={handleChange} className="w-full p-3 border-2 border-brand-black bg-brand-bg focus:shadow-funky transition-all outline-none" placeholder="maker@example.com" />
          </div>

          {/* Phone */}
          <div className="md:col-span-2">
            <label className="block font-black mb-2 uppercase">Phone Number</label>
            <input name="phone" type="tel" required onChange={handleChange} className="w-full p-3 border-2 border-brand-black bg-brand-bg focus:shadow-funky transition-all outline-none" placeholder="+1 234 567 890" />
          </div>

          {/* Address */}
          <div className="md:col-span-2">
            <label className="block font-black mb-2 uppercase">Shipping Address</label>
            <textarea name="address" rows="2" required onChange={handleChange} className="w-full p-3 border-2 border-brand-black bg-brand-bg focus:shadow-funky transition-all outline-none" placeholder="123 Maker Street, Tech City..." />
          </div>

          {/* Passwords */}
          <div>
            <label className="block font-black mb-2 uppercase">Password</label>
            <input name="password" type="password" required onChange={handleChange} className="w-full p-3 border-2 border-brand-black bg-brand-bg focus:shadow-funky transition-all outline-none" placeholder="••••••" />
          </div>
          <div>
            <label className="block font-black mb-2 uppercase">Confirm</label>
            <input name="confirmPassword" type="password" required onChange={handleChange} className="w-full p-3 border-2 border-brand-black bg-brand-bg focus:shadow-funky transition-all outline-none" placeholder="••••••" />
          </div>

          <div className="md:col-span-2 mt-4">
            <button disabled={loading} className="w-full bg-brand-pink text-white border-2 border-brand-black p-4 font-black text-xl uppercase shadow-funky hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all flex justify-center items-center gap-2">
              {loading ? <Loader2 className="animate-spin" /> : "Create Account"}
            </button>
          </div>
        </form>

        <div className="mt-6 text-center font-bold">
          Already have an account? <Link to="/login" className="text-brand-cyan underline decoration-2">Log In</Link>
        </div>
      </div>
    </div>
  );
}