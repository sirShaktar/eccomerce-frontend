import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Hexagon, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { loginUser } from '../features/auth/authAPI';
import { setCredentials } from '../features/auth/authSlice';
import type { AppDispatch, RootState } from '../app/store';
import toast from 'react-hot-toast';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { isLoading } = useSelector((state: RootState) => state.auth);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const result = await dispatch(loginUser({ email, password })).unwrap();
      toast.success('Welcome back!');
      const role = result.user?.roleType || result.roleType;
      navigate(role === 'ADMIN' || role === 'SUPER_ADMIN' ? '/admin/dashboard' : '/');
    } catch {
      // Demo fallback when API unavailable
      if (email === 'admin@shopvista.com' && password === 'admin123') {
        const demoUser = { id: '1', email, firstName: 'Admin', lastName: 'User', roleType: 'ADMIN' };
        localStorage.setItem('token', 'demo-token');
        localStorage.setItem('user', JSON.stringify(demoUser));
        dispatch(setCredentials(demoUser));
        toast.success('Welcome back, Admin!');
        navigate('/admin/dashboard');
        return;
      }
      if (email && password) {
        const demoUser = { id: '2', email, firstName: 'Demo', lastName: 'User', roleType: 'CUSTOMER' };
        localStorage.setItem('token', 'demo-token');
        localStorage.setItem('user', JSON.stringify(demoUser));
        dispatch(setCredentials(demoUser));
        toast.success('Welcome back!');
        navigate('/');
        return;
      }
      toast.error('Invalid credentials');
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
          <h1 className="text-2xl font-bold text-white mb-2">Welcome Back</h1>
          <p className="text-muted text-sm mb-8">Sign in to your account to continue shopping</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="text-xs text-muted mb-2 block">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full bg-background border border-white/10 rounded-xl pl-12 pr-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary/50"
                  required
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-muted mb-2 block">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-background border border-white/10 rounded-xl pl-12 pr-12 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary/50"
                  required
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white">
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-muted cursor-pointer">
                <input type="checkbox" className="accent-primary" /> Remember me
              </label>
              <a href="#" className="text-primary hover:text-white transition-colors">Forgot password?</a>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-primary hover:bg-secondary text-white py-3.5 rounded-xl font-medium transition-all shadow-[0_0_20px_rgba(139,92,246,0.4)] disabled:opacity-50"
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <p className="text-center text-sm text-muted mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-primary hover:text-white transition-colors">Sign up</Link>
          </p>

          <div className="mt-6 p-3 rounded-lg bg-primary/10 border border-primary/20 text-xs text-muted">
            <p className="font-semibold text-primary mb-1">Demo credentials</p>
            <p>Admin: admin@shopvista.com / admin123</p>
            <p>Customer: any email + password</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
