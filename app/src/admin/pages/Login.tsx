import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { LogIn } from 'lucide-react';
import Button from '@/components/ui/Button';
import FormField from '@/components/ui/FormField';
import Input from '@/components/ui/Input';
import { useAuth } from '@/admin/AuthContext';

export default function Login() {
  const { session, signIn, configured } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (session) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    const { error: signInError } = await signIn(email, password);
    setSubmitting(false);
    if (signInError) {
      setError(signInError);
      return;
    }
    navigate('/admin', { replace: true });
  };

  return (
    <div className="grid min-h-dvh place-items-center bg-forest-900 px-4">
      <Helmet>
        <title>Connexion — Admin Mada Jack's Safari</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="w-full max-w-sm rounded-xl bg-cream-50 p-8 shadow-lg">
        <div className="mb-6 flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-forest-900 font-serif text-lg font-semibold text-paper">
            M
          </span>
          <div className="leading-tight">
            <p className="font-serif text-lg text-ink-900">Mada Jack's Safari</p>
            <p className="text-overline uppercase text-ink-400">Espace administrateur</p>
          </div>
        </div>

        {!configured && (
          <p className="mb-4 rounded-md bg-warning/10 px-3 py-2 text-body-sm text-warning">
            Backend non configuré — renseignez les variables Supabase dans <code>.env</code>.
          </p>
        )}

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <FormField label="Email" htmlFor="login-email">
            <Input
              id="login-email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="jack@madajacks-safari.mg"
            />
          </FormField>
          <FormField label="Mot de passe" htmlFor="login-password">
            <Input
              id="login-password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </FormField>

          {error && <p className="text-body-sm text-error">{error}</p>}

          <Button
            type="submit"
            variant="primary"
            fullWidth
            loading={submitting}
            disabled={!configured}
            iconLeft={<LogIn size={16} aria-hidden="true" />}
          >
            Se connecter
          </Button>
        </form>
      </div>
    </div>
  );
}
