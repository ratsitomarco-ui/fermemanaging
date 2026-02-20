import React from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './pages/Dashboard';
import { Animals } from './pages/Animals';
import { Finances } from './pages/Finances';
import { Stock } from './pages/Stock';
import { Auth } from './pages/Auth';
import { Bell, Search, User } from 'lucide-react';
import { supabase } from './lib/supabase';

export default function App() {
  const [activeTab, setActiveTab] = React.useState('dashboard');
  const [session, setSession] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    let mounted = true;

    const initSession = async () => {
      try {
        const timeout = setTimeout(() => {
          if (mounted && loading) {
            setLoading(false);
            setError("Le chargement prend plus de temps que prévu. Vérifiez votre connexion.");
          }
        }, 8000);

        const { data: { session }, error: sessionError } = await supabase.auth.getSession();
        
        if (mounted) {
          clearTimeout(timeout);
          if (sessionError) throw sessionError;
          setSession(session);
        }
      } catch (err: any) {
        console.error('Failed to get session:', err);
        if (mounted) {
          setError(err.message || "Erreur lors de l'initialisation de la session");
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    initSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (mounted) {
        setSession(session);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'animals':
        return <Animals />;
      case 'finances':
        return <Finances />;
      case 'stock':
        return <Stock />;
      default:
        return <Dashboard />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-zinc-50 dark:bg-zinc-950 gap-4">
        <div className="w-12 h-12 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-zinc-500 animate-pulse">Chargement d'AgriSmart...</p>
      </div>
    );
  }

  if (error && !session) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-zinc-50 dark:bg-zinc-950 p-6 text-center">
        <div className="w-16 h-16 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mb-4">
          <Bell size={32} />
        </div>
        <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">Oups ! Quelque chose s'est mal passé</h1>
        <p className="text-zinc-500 max-w-md mb-6">{error}</p>
        <button 
          onClick={() => window.location.reload()}
          className="px-6 py-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors"
        >
          Réessayer
        </button>
      </div>
    );
  }

  if (!session) {
    return <Auth onAuthSuccess={() => setSession({ user: { email: 'demo@agrismart.io' } })} />;
  }

  return (
    <div className="flex min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-sans">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onSignOut={() => supabase.auth.signOut()} 
      />
      
      <main className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-16 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 sticky top-0 z-40 px-4 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-4 flex-1 max-w-md">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
              <input 
                type="text" 
                placeholder="Recherche globale..." 
                className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <button className="p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-xl relative transition-colors">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white dark:border-zinc-950"></span>
            </button>
            <div className="h-8 w-[1px] bg-zinc-200 dark:bg-zinc-800 mx-1 sm:mx-2"></div>
            <div className="flex items-center gap-3 pl-2 cursor-pointer group" onClick={() => supabase.auth.signOut()}>
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-zinc-900 dark:text-zinc-100 truncate max-w-[120px]">{session.user.email?.split('@')[0]}</p>
                <p className="text-xs text-zinc-500">Administrateur</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 group-hover:bg-emerald-200 transition-colors">
                <User size={20} />
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-4 lg:p-8 flex-1 overflow-y-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}
