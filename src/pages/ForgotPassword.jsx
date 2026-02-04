import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Loader2, CheckCircle } from 'lucide-react';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { resetPassword } = useAuth();

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      setMessage('');
      setError('');
      setLoading(true);
      await resetPassword(email);
      setMessage('Check your inbox for password reset instructions.');
    } catch (err) {
      setError('Failed to reset password: ' + err.message);
    }
    setLoading(false);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-bg px-4">
      <div className="w-full max-w-md bg-white border-4 border-brand-black shadow-funky p-8">
        
        <div className="text-center mb-8">
          <div className="inline-block p-3 bg-brand-cyan border-2 border-brand-black rounded-full mb-4 shadow-funky">
            <Mail size={32} />
          </div>
          <h2 className="text-3xl font-black uppercase">Password Reset</h2>
          <p className="text-gray-600 font-bold mt-2">We'll email you instructions.</p>
        </div>

        {error && <div className="bg-red-100 border-2 border-red-500 text-red-700 p-3 mb-4 font-bold">{error}</div>}
        {message && (
            <div className="bg-green-100 border-2 border-green-500 text-green-700 p-3 mb-4 font-bold flex items-center gap-2">
                <CheckCircle size={20} /> {message}
            </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block font-black mb-2 uppercase">Email</label>
            <input 
              type="email" 
              className="w-full p-4 border-2 border-brand-black bg-brand-bg focus:outline-none focus:shadow-funky transition-all"
              placeholder="maker@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button 
            disabled={loading}
            className="w-full bg-brand-yellow text-black border-2 border-brand-black p-4 font-black text-xl uppercase shadow-funky hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all flex justify-center items-center gap-2"
          >
            {loading ? <Loader2 className="animate-spin" /> : "Reset Password"}
          </button>
        </form>

        <div className="mt-6 text-center font-bold">
          <Link to="/login" className="text-brand-pink underline decoration-2">Back to Login</Link>
        </div>
      </div>
    </div>
  );
}