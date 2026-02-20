import React from 'react';
import { 
  Wallet, 
  ArrowUpCircle, 
  ArrowDownCircle, 
  Download,
  Filter,
  PieChart as PieChartIcon,
  TrendingUp,
  X
} from 'lucide-react';
import { Card, Button, Input } from '../components/UI';
import { formatCurrency, cn } from '../lib/utils';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';

const financeData = [
  { category: 'Alimentation', amount: 2400, color: '#10b981' },
  { category: 'Santé', amount: 1200, color: '#f59e0b' },
  { category: 'Main d\'œuvre', amount: 3500, color: '#6366f1' },
  { category: 'Matériel', amount: 800, color: '#ec4899' },
  { category: 'Transport', amount: 450, color: '#06b6d4' },
];

const transactions = [
  { id: 1, type: 'expense', category: 'Alimentation', amount: 450.00, date: '2024-03-18', description: 'Achat granulés bovins' },
  { id: 2, type: 'revenue', category: 'Vente Lait', amount: 1250.00, date: '2024-03-17', description: 'Collecte hebdomadaire' },
  { id: 3, type: 'expense', category: 'Santé', amount: 85.00, date: '2024-03-16', description: 'Vaccins chèvres' },
  { id: 4, type: 'revenue', category: 'Vente Animaux', amount: 3200.00, date: '2024-03-15', description: 'Vente de 2 taurillons' },
];

export const Finances = () => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [currency, setCurrency] = React.useState('EUR');
  const [transactionsList, setTransactionsList] = React.useState(transactions);
  const [newTransaction, setNewTransaction] = React.useState({
    description: '',
    amount: 0,
    type: 'revenue' as 'revenue' | 'expense',
    category: 'Vente Lait'
  });

  const totalRevenue = transactionsList
    .filter(t => t.type === 'revenue')
    .reduce((acc, t) => acc + t.amount, 0);
  
  const totalExpense = transactionsList
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);

  const profit = totalRevenue - totalExpense;

  const handleAddTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    const transaction = {
      id: transactionsList.length + 1,
      type: newTransaction.type,
      category: newTransaction.category,
      amount: Number(newTransaction.amount),
      date: new Date().toISOString().split('T')[0],
      description: newTransaction.description
    };
    setTransactionsList([transaction, ...transactionsList]);
    setIsModalOpen(false);
    setNewTransaction({ description: '', amount: 0, type: 'revenue', category: 'Vente Lait' });
  };

  const exportToCSV = () => {
    const headers = ['ID', 'Type', 'Catégorie', 'Montant', 'Date', 'Description'];
    const rows = transactionsList.map(t => [t.id, t.type, t.category, t.amount, t.date, t.description]);
    const csvContent = "data:text/csv;charset=utf-8," + [headers, ...rows].map(e => e.join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "finances_agrismart.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportToPDF = () => {
    window.print();
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">Gestion Financière</h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-1">Suivez vos revenus, dépenses et rentabilité globale.</p>
        </div>
        <div className="flex items-center gap-3">
          <select 
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="flex h-10 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            <option value="EUR">Euro (€)</option>
            <option value="USD">Dollar ($)</option>
            <option value="MGA">Ariary (Ar)</option>
            <option value="JPY">Yen (¥)</option>
            <option value="INR">Roupie (₹)</option>
          </select>
          <Button variant="outline" onClick={exportToPDF} className="gap-2">
            PDF
          </Button>
          <Button variant="outline" onClick={exportToCSV} className="gap-2">
            CSV
          </Button>
          <Button className="gap-2" onClick={() => setIsModalOpen(true)}>
            <Wallet size={18} />
            Nouvelle transaction
          </Button>
        </div>
      </div>

      {/* New Transaction Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <Card className="w-full max-w-lg animate-in zoom-in duration-200">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">Nouvelle Transaction</h2>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg">
                <X size={20} />
              </button>
            </div>
            <form className="space-y-4" onSubmit={handleAddTransaction}>
              <div className="space-y-2">
                <label className="text-sm font-medium">Description</label>
                <Input 
                  placeholder="Ex: Vente de lait" 
                  value={newTransaction.description}
                  onChange={e => setNewTransaction({...newTransaction, description: e.target.value})}
                  required 
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Montant ({currency})</label>
                  <Input 
                    type="number" 
                    step="0.01" 
                    placeholder="0.00" 
                    value={newTransaction.amount}
                    onChange={e => setNewTransaction({...newTransaction, amount: Number(e.target.value)})}
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Type</label>
                  <select 
                    value={newTransaction.type}
                    onChange={e => setNewTransaction({...newTransaction, type: e.target.value as 'revenue' | 'expense'})}
                    className="flex h-10 w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                  >
                    <option value="revenue">Revenu</option>
                    <option value="expense">Dépense</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <Button variant="outline" type="button" onClick={() => setIsModalOpen(false)}>Annuler</Button>
                <Button type="submit">Enregistrer</Button>
              </div>
            </form>
          </Card>
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-emerald-500 text-white border-none">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-emerald-100 text-sm font-medium">Revenus Totaux (Mois)</p>
              <h3 className="text-3xl font-bold mt-1">{formatCurrency(totalRevenue, currency)}</h3>
            </div>
            <div className="p-3 bg-white/20 rounded-xl">
              <ArrowUpCircle size={24} />
            </div>
          </div>
        </Card>

        <Card className="bg-rose-500 text-white border-none">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-rose-100 text-sm font-medium">Dépenses Totales (Mois)</p>
              <h3 className="text-3xl font-bold mt-1">{formatCurrency(totalExpense, currency)}</h3>
            </div>
            <div className="p-3 bg-white/20 rounded-xl">
              <ArrowDownCircle size={24} />
            </div>
          </div>
        </Card>

        <Card className="bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 border-none">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-zinc-400 dark:text-zinc-500 text-sm font-medium">Profit Net (Mois)</p>
              <h3 className="text-3xl font-bold mt-1">{formatCurrency(profit, currency)}</h3>
            </div>
            <div className="p-3 bg-white/10 dark:bg-zinc-900/10 rounded-xl">
              <TrendingUp size={24} />
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Expenses Breakdown */}
        <Card className="lg:col-span-2" title="Répartition des Dépenses">
          <div className="h-[350px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={financeData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#e5e5e5" />
                <XAxis type="number" hide />
                <YAxis 
                  dataKey="category" 
                  type="category" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fontSize: 12, fill: '#71717a'}} 
                  width={100}
                />
                <Tooltip 
                  cursor={{fill: 'transparent'}}
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #e5e5e5' }}
                  formatter={(value: number) => formatCurrency(value, currency)}
                />
                <Bar dataKey="amount" radius={[0, 4, 4, 0]} barSize={20}>
                  {financeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Recent Transactions */}
        <Card title="Transactions Récentes">
          <div className="space-y-4 mt-4">
            {transactionsList.map((t) => (
              <div key={t.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "p-2 rounded-lg",
                    t.type === 'revenue' ? "bg-emerald-100 text-emerald-600" : "bg-rose-100 text-rose-600"
                  )}>
                    {t.type === 'revenue' ? <ArrowUpCircle size={18} /> : <ArrowDownCircle size={18} />}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{t.category}</p>
                    <p className="text-xs text-zinc-500">{t.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={cn(
                    "text-sm font-bold",
                    t.type === 'revenue' ? "text-emerald-600" : "text-rose-600"
                  )}>
                    {t.type === 'revenue' ? '+' : '-'}{formatCurrency(t.amount, currency)}
                  </p>
                  <p className="text-[10px] text-zinc-400">{t.description}</p>
                </div>
              </div>
            ))}
            <Button variant="ghost" className="w-full text-xs">Voir tout l'historique</Button>
          </div>
        </Card>
      </div>
    </div>
  );
};
