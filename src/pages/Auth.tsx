import React from 'react';
import { supabase } from '../lib/supabase';
import { Button, Input, Card } from '../components/UI';
import { LogIn, UserPlus, Mail, Lock, Loader2 } from 'lucide-react';

export const Auth = ({ onAuthSuccess }: { onAuthSuccess: () => void }) => {
  const [isLogin, setIsLogin] = React.useState(true);
  const [loading, setLoading] = React.useState(false);
  const [email, setEmail] = React.useState('');
  const [username, setUsername] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [error, setError] = React.useState<string | null>(null);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      } else {
        const { error } = await supabase.auth.signUp({ 
          email, 
          password,
          options: {
            data: {
              full_name: username
            }
          }
        });
        if (error) throw error;
        alert('Vérifiez votre email pour confirmer votre inscription !');
      }
      onAuthSuccess();
    } catch (err: any) {
      setError(err.message || 'Une erreur est survenue');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-zinc-950 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4 shadow-lg shadow-emerald-500/20">
            A
          </div>
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">AgriSmart</h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-2">
            {isLogin ? 'Connectez-vous à votre ferme' : 'Créez votre compte agricole'}
          </p>
        </div>

        <Card className="p-8">
          <form onSubmit={handleAuth} className="space-y-4">
            {!isLogin && (
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 flex items-center gap-2">
                  <UserPlus size={16} /> Nom d'utilisateur
                </label>
                <Input
                  type="text"
                  placeholder="Votre nom complet"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required={!isLogin}
                />
              </div>
            )}
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 flex items-center gap-2">
                <Mail size={16} /> Email
              </label>
              <Input
                type="email"
                placeholder="agriculteur@exemple.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 flex items-center gap-2">
                <Lock size={16} /> Mot de passe
              </label>
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {error && (
              <div className="p-3 bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400 text-sm rounded-xl border border-rose-100 dark:border-rose-800">
                {error}
              </div>
            )}

            <Button type="submit" className="w-full h-11 gap-2" disabled={loading}>
              {loading ? (
                <Loader2 className="animate-spin" size={20} />
              ) : isLogin ? (
                <>
                  <LogIn size={20} /> Se connecter
                </>
              ) : (
                <>
                  <UserPlus size={20} /> S'inscrire
                </>
              )}
            </Button>
          </form>

          <div className="mt-6 space-y-4 text-center">
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-sm text-emerald-600 hover:text-emerald-700 font-medium transition-colors block w-full"
            >
              {isLogin ? "Pas encore de compte ? S'inscrire" : "Déjà un compte ? Se connecter"}
            </button>
            <div className="relative">
              <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-zinc-200 dark:border-zinc-800"></span></div>
              <div className="relative flex justify-center text-xs uppercase"><span className="bg-white dark:bg-zinc-900 px-2 text-zinc-500">Ou</span></div>
            </div>
            <button
              onClick={() => onAuthSuccess()}
              className="text-sm text-zinc-500 hover:text-zinc-700 font-medium transition-colors block w-full"
            >
              Accéder en mode démo (sans compte)
            </button>
          </div>
        </Card>

        <p className="text-center text-xs text-zinc-400 mt-8">
          En continuant, vous acceptez nos conditions d'utilisation et notre politique de confidentialité.
        </p>
      </div>
    </div>
  );
};
