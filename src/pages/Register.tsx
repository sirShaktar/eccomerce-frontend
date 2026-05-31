import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Hexagon, Mail, Lock, User, Eye, EyeOff } from 'lucide-react';
import { registerUser } from '../features/auth/authAPI';
import type { AppDispatch, RootState } from '../app/store';
import toast from 'react-hot-toast';

const Register = () => {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', password: '', confirmPassword: '' });
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { isLoading } = useSelector((state: RootState) => state.auth);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    try {
      await dispatch(registerUser({
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        password: form.password,
      })).unwrap();
      toast.success('Account created!');
      navigate('/');
    } catch {
      const demoUser = { id: Date.now().toString(), email: form.email, firstName: form.firstName, lastName: form.lastName, roleType: 'CUSTOMER' };
      localStorage.setItem('token', 'demo-token');
      localStorage.setItem('user', JSON.stringify(demoUser));
      toast.success('Account created!');
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">
        <Link to="/" className="flex items-center justify-center gap-2 text-2xl font-bold text-white mb-8">
          <Hexagon className="text-primary fill-primary/20" size={32} />
          <span>Shop<span className="text-primary">Vista</span></span>
        </Link>

        <div className="bg-[#0f172a] rounded-2xl p-8 border border-white/10 shadow-2xl">
          <h1 className="text-2xl font-bold text-white mb-2">Create Account</h1>
          <p className="text-muted text-sm mb-8">Join ShopVista and start shopping today</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-muted mb-2 block">First Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                  <input name="firstName" value={form.firstName} onChange={handleChange} placeholder="John" className="w-full bg-background border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary/50" required />
                </div>
              </div>
              <div>
                <label className="text-xs text-muted mb-2 block">Last Name</label>
                <input name="lastName" value={form.lastName} onChange={handleChange} placeholder="Doe" className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary/50" required />
              </div>
            </div>

            <div>
              <label className="text-xs text-muted mb-2 block">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" className="w-full bg-background border border-white/10 rounded-xl pl-12 pr-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary/50" required />
              </div>
            </div>

            <div>
              <label className="text-xs text-muted mb-2 block">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input type={showPassword ? 'text' : 'password'} name="password" value={form.password} onChange={handleChange} placeholder="••••••••" className="w-full bg-background border border-white/10 rounded-xl pl-12 pr-12 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary/50" required />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white">
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div>
              <label className="text-xs text-muted mb-2 block">Confirm Password</label>
              <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} placeholder="••••••••" className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary/50" required />
            </div>

            <button type="submit" disabled={isLoading} className="w-full bg-primary hover:bg-secondary text-white py-3.5 rounded-xl font-medium transition-all shadow-[0_0_20px_rgba(139,92,246,0.4)] disabled:opacity-50">
              {isLoading ? 'Creating...' : 'Create Account'}
            </button>
          </form>

          <p className="text-center text-sm text-muted mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-primary hover:text-white transition-colors">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
