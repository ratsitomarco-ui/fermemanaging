import React from 'react';
import { 
  Users, 
  TrendingUp, 
  TrendingDown, 
  Activity, 
  AlertTriangle,
  Calendar,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { Card } from '../components/UI';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { formatCurrency, cn } from '../lib/utils';

const data = [
  { name: 'Jan', revenus: 4000, depenses: 2400 },
  { name: 'Fév', revenus: 3000, depenses: 1398 },
  { name: 'Mar', revenus: 2000, depenses: 9800 },
  { name: 'Avr', revenus: 2780, depenses: 3908 },
  { name: 'Mai', revenus: 1890, depenses: 4800 },
  { name: 'Juin', revenus: 2390, depenses: 3800 },
  { name: 'Juil', revenus: 3490, depenses: 4300 },
];

const animalStats = [
  { name: 'Vaches', value: 45, color: '#10b981' },
  { name: 'Poulets', value: 120, color: '#f59e0b' },
  { name: 'Chèvres', value: 30, color: '#6366f1' },
  { name: 'Moutons', value: 15, color: '#ec4899' },
];

const notifications = [
  { id: 1, title: 'Vaccination à venir', message: 'Vache #102 - Grippe bovine', type: 'warning', time: 'Il y a 2h' },
  { id: 2, title: 'Stock faible', message: 'Aliment granulé - 15kg restants', type: 'error', time: 'Il y a 5h' },
  { id: 3, title: 'Nouvelle naissance', message: 'Chèvre #45 a mis bas', type: 'success', time: 'Hier' },
];

export const Dashboard = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">Bonjour, Jean 👋</h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-1">Voici ce qui se passe dans votre ferme aujourd'hui.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl text-sm font-medium text-zinc-600 dark:text-zinc-400">
            <Calendar size={16} />
            {new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card 
          title="Total Animaux" 
          subtitle="210" 
          icon={<Users size={20} />} 
          trend={{ value: 12, isPositive: true }} 
        />
        <Card 
          title="Revenus Mensuels" 
          subtitle={formatCurrency(12450.00)} 
          icon={<TrendingUp size={20} />} 
          trend={{ value: 8, isPositive: true }} 
        />
        <Card 
          title="Dépenses Mensuelles" 
          subtitle={formatCurrency(4820.50)} 
          icon={<TrendingDown size={20} />} 
          trend={{ value: 2, isPositive: false }} 
        />
        <Card 
          title="Profit Net" 
          subtitle={formatCurrency(7629.50)} 
          icon={<Activity size={20} />} 
          trend={{ value: 15, isPositive: true }} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <Card className="lg:col-span-2" title="Évolution Financière">
          <div className="h-[300px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e5e5" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#71717a'}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#71717a'}} tickFormatter={(value) => `${value}€`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #e5e5e5', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="revenus" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorRev)" />
                <Area type="monotone" dataKey="depenses" stroke="#f43f5e" strokeWidth={2} fill="transparent" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Distribution Chart */}
        <Card title="Répartition des Animaux">
          <div className="h-[250px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={animalStats}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {animalStats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 mt-4">
            {animalStats.map((stat) => (
              <div key={stat.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: stat.color }} />
                  <span className="text-zinc-600 dark:text-zinc-400">{stat.name}</span>
                </div>
                <span className="font-semibold text-zinc-900 dark:text-zinc-100">{stat.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Notifications */}
        <Card title="Alertes & Notifications">
          <div className="space-y-4 mt-4">
            {notifications.map((notif) => (
              <div key={notif.id} className="flex items-start gap-4 p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-100 dark:border-zinc-800">
                <div className={cn(
                  "p-2 rounded-lg shrink-0",
                  notif.type === 'warning' ? "bg-amber-100 text-amber-600" :
                  notif.type === 'error' ? "bg-rose-100 text-rose-600" :
                  "bg-emerald-100 text-emerald-600"
                )}>
                  {notif.type === 'warning' ? <AlertTriangle size={18} /> : 
                   notif.type === 'error' ? <AlertTriangle size={18} /> : 
                   <Activity size={18} />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{notif.title}</h4>
                    <span className="text-xs text-zinc-400">{notif.time}</span>
                  </div>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">{notif.message}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Card className="flex flex-col justify-between">
            <div>
              <p className="text-sm font-medium text-zinc-500">Taux de Mortalité</p>
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mt-1">1.2%</h3>
            </div>
            <div className="mt-4 flex items-center gap-1 text-emerald-600 text-xs font-medium">
              <ArrowDownRight size={14} />
              <span>-0.4% ce mois</span>
            </div>
          </Card>
          <Card className="flex flex-col justify-between">
            <div>
              <p className="text-sm font-medium text-zinc-500">Stock Aliments</p>
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mt-1">850 kg</h3>
            </div>
            <div className="mt-4 flex items-center gap-1 text-rose-600 text-xs font-medium">
              <AlertTriangle size={14} />
              <span>Commander bientôt</span>
            </div>
          </Card>
          <Card className="flex flex-col justify-between">
            <div>
              <p className="text-sm font-medium text-zinc-500">Production Lait</p>
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mt-1">450 L/j</h3>
            </div>
            <div className="mt-4 flex items-center gap-1 text-emerald-600 text-xs font-medium">
              <ArrowUpRight size={14} />
              <span>+12% vs hier</span>
            </div>
          </Card>
          <Card className="flex flex-col justify-between">
            <div>
              <p className="text-sm font-medium text-zinc-500">Santé Globale</p>
              <h3 className="text-2xl font-bold text-emerald-600 mt-1">98%</h3>
            </div>
            <div className="mt-4 text-zinc-400 text-xs">
              Excellent état général
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
