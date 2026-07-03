import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import Button from '../components/ui/Button';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await login({ email, password });
    if (res.success) {
      showToast('Login successful');
      navigate('/');
    } else {
      showToast(res.message || 'Login failed', 'error');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-paper px-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-sm ring-1 ring-ink/5 p-8">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="h-3 w-3 rounded-full bg-pine" />
            <h1 className="font-display text-3xl italic text-ink">Task Tracker</h1>
          </div>
          <p className="text-ink/60">Welcome back! Please enter your details.</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium text-ink mb-1.5" htmlFor="email">
              Email
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-ink/15 bg-white px-3 py-2 text-ink transition-colors focus:border-pine focus:outline-none focus:ring-1 focus:ring-pine"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink mb-1.5" htmlFor="password">
              Password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-ink/15 bg-white px-3 py-2 text-ink transition-colors focus:border-pine focus:outline-none focus:ring-1 focus:ring-pine"
              required
            />
          </div>
          <Button type="submit" className="w-full mt-2 py-2.5">
            Sign In
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-ink/60">
          Don't have an account?{' '}
          <Link to="/register" className="text-pine hover:underline font-medium">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
