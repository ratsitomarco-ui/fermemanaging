import React from 'react';
import { 
  Package, 
  AlertTriangle, 
  Plus, 
  History,
  ArrowRight,
  ChevronDown,
  X
} from 'lucide-react';
import { Card, Button, Input } from '../components/UI';
import { cn } from '../lib/utils';
import { StockItem } from '../types';

const mockStock: StockItem[] = [
  { id: '1', name: 'Granulés Bovins', category: 'feed', quantity: 850, unit: 'kg', min_stock_level: 200 },
  { id: '2', name: 'Foin Premium', category: 'feed', quantity: 15, unit: 'balles', min_stock_level: 5 },
  { id: '3', name: 'Vaccin Grippe', category: 'medicine', quantity: 12, unit: 'doses', min_stock_level: 20 },
  { id: '4', name: 'Désinfectant', category: 'equipment', quantity: 5, unit: 'L', min_stock_level: 2 },
];

export const Stock = () => {
  const [stockItems, setStockItems] = React.useState<StockItem[]>(mockStock);
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [editingItem, setEditingItem] = React.useState<StockItem | null>(null);
  const [search, setSearch] = React.useState('');
  const [formData, setFormData] = React.useState({
    name: '',
    category: 'feed' as 'feed' | 'medicine' | 'equipment',
    quantity: 0,
    unit: '',
    min_stock_level: 0
  });

  const filteredStock = stockItems.filter(item => 
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleOpenModal = (item?: StockItem) => {
    if (item) {
      setEditingItem(item);
      setFormData({
        name: item.name,
        category: item.category,
        quantity: item.quantity,
        unit: item.unit,
        min_stock_level: item.min_stock_level
      });
    } else {
      setEditingItem(null);
      setFormData({ name: '', category: 'feed', quantity: 0, unit: '', min_stock_level: 0 });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingItem) {
      setStockItems(stockItems.map(i => i.id === editingItem.id ? {
        ...i,
        name: formData.name,
        category: formData.category,
        quantity: Number(formData.quantity),
        unit: formData.unit,
        min_stock_level: Number(formData.min_stock_level)
      } : i));
    } else {
      const item: StockItem = {
        id: (stockItems.length + 1).toString(),
        name: formData.name,
        category: formData.category,
        quantity: Number(formData.quantity),
        unit: formData.unit,
        min_stock_level: Number(formData.min_stock_level)
      };
      setStockItems([item, ...stockItems]);
    }
    setIsModalOpen(false);
  };

  const exportToCSV = () => {
    const headers = ['ID', 'Nom', 'Catégorie', 'Quantité', 'Unité', 'Niveau Min'];
    const rows = stockItems.map(i => [i.id, i.name, i.category, i.quantity, i.unit, i.min_stock_level]);
    const csvContent = "data:text/csv;charset=utf-8," + [headers, ...rows].map(e => e.join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "stock_agrismart.csv");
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
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">Gestion des Stocks</h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-1">Suivez vos inventaires d'aliments, médicaments et matériel.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={exportToPDF} className="gap-2">
            PDF
          </Button>
          <Button variant="outline" onClick={exportToCSV} className="gap-2">
            CSV
          </Button>
          <Button className="gap-2" onClick={() => handleOpenModal()}>
            <Plus size={18} />
            Nouvel article
          </Button>
        </div>
      </div>

      {/* Stock Item Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <Card className="w-full max-w-lg animate-in zoom-in duration-200">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">{editingItem ? 'Modifier l\'article' : 'Nouvel Article'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg">
                <X size={20} />
              </button>
            </div>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <label className="text-sm font-medium">Nom de l'article</label>
                <Input 
                  placeholder="Ex: Aliment granulé" 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  required 
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Quantité</label>
                  <Input 
                    type="number" 
                    placeholder="0" 
                    value={formData.quantity}
                    onChange={e => setFormData({...formData, quantity: Number(e.target.value)})}
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Unité</label>
                  <Input 
                    placeholder="Ex: kg, balles, L" 
                    value={formData.unit}
                    onChange={e => setFormData({...formData, unit: e.target.value})}
                    required 
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Niveau de stock min</label>
                  <Input 
                    type="number" 
                    placeholder="0" 
                    value={formData.min_stock_level}
                    onChange={e => setFormData({...formData, min_stock_level: Number(e.target.value)})}
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Catégorie</label>
                  <select 
                    value={formData.category}
                    onChange={e => setFormData({...formData, category: e.target.value as any})}
                    className="flex h-10 w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                  >
                    <option value="feed">Alimentation</option>
                    <option value="medicine">Médicament</option>
                    <option value="equipment">Matériel</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <Button variant="outline" type="button" onClick={() => setIsModalOpen(false)}>Annuler</Button>
                <Button type="submit">{editingItem ? 'Mettre à jour' : 'Enregistrer'}</Button>
              </div>
            </form>
          </Card>
        </div>
      )}

      {/* Stock Alerts */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-rose-200 dark:border-rose-900/50 bg-rose-50/50 dark:bg-rose-900/10">
          <div className="flex items-center gap-3 text-rose-600 mb-2">
            <AlertTriangle size={20} />
            <span className="text-sm font-bold uppercase tracking-wider">Alerte Critique</span>
          </div>
          <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
            {stockItems.filter(i => i.quantity <= i.min_stock_level).length} Articles
          </p>
          <p className="text-sm text-zinc-500 mt-1">Articles en rupture ou stock bas</p>
        </Card>
        
        <Card>
          <p className="text-sm font-medium text-zinc-500 uppercase tracking-wider">Valeur Totale Stock</p>
          <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mt-1">4 250,00 €</p>
          <p className="text-xs text-emerald-600 mt-2 font-medium">+5% ce mois</p>
        </Card>

        <Card>
          <p className="text-sm font-medium text-zinc-500 uppercase tracking-wider">Mouvements (7j)</p>
          <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mt-1">24</p>
          <p className="text-xs text-zinc-400 mt-2">Entrées et sorties</p>
        </Card>

        <Card>
          <p className="text-sm font-medium text-zinc-500 uppercase tracking-wider">Articles Actifs</p>
          <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mt-1">{stockItems.length}</p>
          <p className="text-xs text-zinc-400 mt-2">Toutes catégories confondues</p>
        </Card>
      </div>

      {/* Stock Table */}
      <Card className="p-0 overflow-hidden">
        <div className="p-6 border-b border-zinc-200 dark:border-zinc-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h3 className="font-bold text-zinc-900 dark:text-zinc-100">Inventaire Actuel</h3>
          <div className="flex items-center gap-2">
            <Input 
              placeholder="Filtrer..." 
              className="w-full md:w-64" 
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <Button variant="outline" className="px-3">
              <ChevronDown size={18} />
            </Button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-zinc-50 dark:bg-zinc-800/50 text-zinc-500 text-xs uppercase tracking-wider">
                <th className="px-6 py-4 font-semibold">Article</th>
                <th className="px-6 py-4 font-semibold">Catégorie</th>
                <th className="px-6 py-4 font-semibold">Quantité</th>
                <th className="px-6 py-4 font-semibold">Statut</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {filteredStock.map((item) => (
                <tr key={item.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg text-zinc-500">
                        <Package size={18} />
                      </div>
                      <span className="font-medium text-zinc-900 dark:text-zinc-100">{item.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-zinc-500 capitalize">
                      {item.category === 'feed' ? 'Alimentation' : 
                       item.category === 'medicine' ? 'Médicament' : 'Matériel'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100">{item.quantity} {item.unit}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2 py-1 rounded-full text-[10px] font-bold uppercase",
                      item.quantity <= item.min_stock_level 
                        ? "bg-rose-100 text-rose-600" 
                        : "bg-emerald-100 text-emerald-600"
                    )}>
                      {item.quantity <= item.min_stock_level ? 'Stock Bas' : 'Optimal'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Button 
                      variant="ghost" 
                      className="h-8 px-2 text-emerald-600"
                      onClick={() => handleOpenModal(item)}
                    >
                      Modifier
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
