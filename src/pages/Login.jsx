import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogIn, Loader2 } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      setError('');
      setLoading(true);
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError('Failed to sign in: ' + err.message);
    }
    setLoading(false);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-bg px-4">
      <div className="w-full max-w-md bg-white border-4 border-brand-black shadow-funky p-8">
        
        <div className="text-center mb-8">
          <div className="inline-block p-3 bg-brand-cyan border-2 border-brand-black rounded-full mb-4 shadow-funky">
            <LogIn size={32} />
          </div>
          <h2 className="text-4xl font-black uppercase">Welcome Back</h2>
          <p className="text-gray-600 font-bold mt-2">Ready to print something new?</p>
        </div>

        {error && <div className="bg-red-100 border-2 border-red-500 text-red-700 p-3 mb-4 font-bold">{error}</div>}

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

          <div>
            <div className="flex justify-between mb-2">
                <label className="block font-black uppercase">Password</label>
                <Link to="/forgot-password" class="text-sm font-bold text-gray-500 hover:text-brand-pink transition-colors">Forgot Password?</Link>
            </div>
            <input 
              type="password" 
              className="w-full p-4 border-2 border-brand-black bg-brand-bg focus:outline-none focus:shadow-funky transition-all"
              placeholder="••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button 
            disabled={loading}
            className="w-full bg-brand-yellow text-black border-2 border-brand-black p-4 font-black text-xl uppercase shadow-funky hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all flex justify-center items-center gap-2"
          >
            {loading ? <Loader2 className="animate-spin" /> : "Log In"}
          </button>
        </form>

        <div className="mt-6 text-center font-bold">
          Need an account? <Link to="/signup" className="text-brand-pink underline decoration-2">Sign Up</Link>
        </div>
      </div>
    </div>
  );
}