import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { apiErrorMessage } from '@/lib/api';
import { AuthShell } from '@/components/AuthShell';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function update(key: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [key]: e.target.value });
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register({
        name: form.name,
        email: form.email,
        password: form.password,
        phone: form.phone || undefined,
      });
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(apiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell title="Start exploring" subtitle="Create your free YaatraExpress account.">
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="label">Full name</label>
          <input required value={form.name} onChange={update('name')} className="input" placeholder="Your name" />
        </div>
        <div>
          <label className="label">Email</label>
          <input type="email" required value={form.email} onChange={update('email')} className="input" placeholder="you@example.com" />
        </div>
        <div>
          <label className="label">Phone (optional)</label>
          <input type="tel" value={form.phone} onChange={update('phone')} className="input" placeholder="+91 …" />
        </div>
        <div>
          <label className="label">Password</label>
          <input type="password" required minLength={6} value={form.password} onChange={update('password')} className="input" placeholder="At least 6 characters" />
        </div>
        {error && <p className="text-sm text-ember-300">{error}</p>}
        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Create account'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-ink-400">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-ember-300 hover:text-ember-200">
          Sign in
        </Link>
      </p>
    </AuthShell>
  );
}
