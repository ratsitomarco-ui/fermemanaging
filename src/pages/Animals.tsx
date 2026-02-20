import React from 'react';
import { 
  Search, 
  Plus, 
  Filter, 
  MoreVertical, 
  ChevronRight,
  Heart,
  Scale,
  MapPin,
  Calendar,
  X,
  Trash2
} from 'lucide-react';
import { Card, Button, Input } from '../components/UI';
import { cn, formatDate } from '../lib/utils';
import { Animal } from '../types';

const mockAnimals: Animal[] = [
  {
    id: 'V-102',
    name: 'Marguerite',
    species_id: '1',
    breed: 'Holstein',
    gender: 'F',
    birth_date: '2022-03-15',
    weight: 650,
    health_status: 'healthy',
    status: 'active',
    location: 'Hangar A',
    created_at: '2022-03-15',
    species: { id: '1', name: 'Vache' }
  },
  {
    id: 'C-045',
    name: 'Blanchette',
    species_id: '2',
    breed: 'Saanen',
    gender: 'F',
    birth_date: '2023-01-10',
    weight: 45,
    health_status: 'treatment',
    status: 'active',
    location: 'Enclos B',
    created_at: '2023-01-10',
    species: { id: '2', name: 'Chèvre' }
  },
  {
    id: 'V-105',
    name: 'Noiraude',
    species_id: '1',
    breed: 'Normande',
    gender: 'F',
    birth_date: '2021-11-20',
    weight: 720,
    health_status: 'healthy',
    status: 'active',
    location: 'Hangar A',
    created_at: '2021-11-20',
    species: { id: '1', name: 'Vache' }
  },
];

export const Animals = () => {
  const [animals, setAnimals] = React.useState<Animal[]>(mockAnimals);
  const [search, setSearch] = React.useState('');
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [editingAnimal, setEditingAnimal] = React.useState<Animal | null>(null);
  const [formData, setFormData] = React.useState({
    name: '',
    species: 'Vache',
    breed: '',
    gender: 'F' as 'F' | 'M',
    weight: 0,
    location: ''
  });

  const filteredAnimals = animals.filter(a => 
    a.name.toLowerCase().includes(search.toLowerCase()) || 
    a.id.toLowerCase().includes(search.toLowerCase()) ||
    a.breed.toLowerCase().includes(search.toLowerCase())
  );

  const handleOpenModal = (animal?: Animal) => {
    if (animal) {
      setEditingAnimal(animal);
      setFormData({
        name: animal.name,
        species: animal.species?.name || 'Vache',
        breed: animal.breed,
        gender: animal.gender,
        weight: animal.weight,
        location: animal.location
      });
    } else {
      setEditingAnimal(null);
      setFormData({ name: '', species: 'Vache', breed: '', gender: 'F', weight: 0, location: '' });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingAnimal) {
      setAnimals(animals.map(a => a.id === editingAnimal.id ? {
        ...a,
        name: formData.name,
        species: { ...a.species!, name: formData.species },
        breed: formData.breed,
        gender: formData.gender,
        weight: Number(formData.weight),
        location: formData.location
      } : a));
    } else {
      const animal: Animal = {
        id: `${formData.species[0]}-${Math.floor(Math.random() * 1000)}`,
        name: formData.name,
        species_id: formData.species === 'Vache' ? '1' : '2',
        breed: formData.breed,
        gender: formData.gender,
        birth_date: new Date().toISOString().split('T')[0],
        weight: Number(formData.weight),
        health_status: 'healthy',
        status: 'active',
        location: formData.location,
        created_at: new Date().toISOString(),
        species: { id: '1', name: formData.species }
      };
      setAnimals([animal, ...animals]);
    }
    setIsModalOpen(false);
  };

  const handleDeleteAnimal = (id: string) => {
    const isConfirmed = window.confirm('Êtes-vous sûr de vouloir supprimer cet animal ?');
    if (!isConfirmed) return;
    
    setAnimals(prev => prev.filter(a => a.id !== id));
    setIsModalOpen(false);
    setEditingAnimal(null);
  };

  const exportToCSV = () => {
    const headers = ['ID', 'Nom', 'Espèce', 'Race', 'Genre', 'Poids', 'Statut Santé', 'Localisation'];
    const rows = animals.map(a => [a.id, a.name, a.species?.name, a.breed, a.gender, a.weight, a.health_status, a.location]);
    const csvContent = "data:text/csv;charset=utf-8," + [headers, ...rows].map(e => e.join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "animaux_agrismart.csv");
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
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">Gestion des Animaux</h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-1">Gérez votre cheptel, suivez leur santé et leur production.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={exportToPDF} className="gap-2">
            PDF
          </Button>
          <Button variant="outline" onClick={exportToCSV} className="gap-2">
            Excel (CSV)
          </Button>
          <Button className="gap-2" onClick={() => handleOpenModal()}>
            <Plus size={18} />
            Ajouter un animal
          </Button>
        </div>
      </div>

      {/* Animal Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <Card className="w-full max-w-lg animate-in zoom-in duration-200">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">{editingAnimal ? 'Modifier l\'animal' : 'Ajouter un animal'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg">
                <X size={20} />
              </button>
            </div>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Nom</label>
                  <Input 
                    placeholder="Ex: Marguerite" 
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Espèce</label>
                  <select 
                    value={formData.species}
                    onChange={e => setFormData({...formData, species: e.target.value})}
                    className="flex h-10 w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                  >
                    <option>Vache</option>
                    <option>Chèvre</option>
                    <option>Mouton</option>
                    <option>Poulet</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Race</label>
                  <Input 
                    placeholder="Ex: Holstein" 
                    value={formData.breed}
                    onChange={e => setFormData({...formData, breed: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Poids (kg)</label>
                  <Input 
                    type="number" 
                    value={formData.weight}
                    onChange={e => setFormData({...formData, weight: Number(e.target.value)})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Localisation</label>
                <Input 
                  placeholder="Ex: Hangar A" 
                  value={formData.location}
                  onChange={e => setFormData({...formData, location: e.target.value})}
                />
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <Button variant="outline" type="button" onClick={() => setIsModalOpen(false)}>Annuler</Button>
                <Button type="submit">{editingAnimal ? 'Mettre à jour' : 'Enregistrer'}</Button>
              </div>
            </form>
          </Card>
        </div>
      )}

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
          <Input 
            placeholder="Rechercher par nom, ID ou race..." 
            className="pl-10"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Button variant="outline" className="gap-2">
          <Filter size={18} />
          Filtres
        </Button>
      </div>

      {/* Animal Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAnimals.map((animal) => (
          <Card key={animal.id} className="group hover:border-emerald-500/50 transition-colors cursor-pointer p-0 overflow-hidden">
            <div className="h-48 bg-zinc-100 dark:bg-zinc-800 relative">
              <img 
                src={`https://picsum.photos/seed/${animal.id}/800/600`} 
                alt={animal.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 flex gap-2">
                <span className={cn(
                  "px-3 py-1 rounded-full text-xs font-semibold shadow-sm",
                  animal.health_status === 'healthy' ? "bg-emerald-500 text-white" :
                  animal.health_status === 'treatment' ? "bg-amber-500 text-white" :
                  "bg-rose-500 text-white"
                )}>
                  {animal.health_status === 'healthy' ? 'En bonne santé' : 
                   animal.health_status === 'treatment' ? 'En traitement' : 'Malade'}
                </span>
                <span className="px-3 py-1 bg-white/90 dark:bg-zinc-900/90 rounded-full text-xs font-semibold text-zinc-900 dark:text-zinc-100 shadow-sm">
                  {animal.species?.name}
                </span>
              </div>
              <div className="absolute top-4 right-4">
                <button className="p-2 bg-white/90 dark:bg-zinc-900/90 rounded-full text-zinc-500 hover:text-rose-500 transition-colors shadow-sm">
                  <Heart size={16} />
                </button>
              </div>
            </div>
            
            <div className="p-6">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">{animal.name}</h3>
                  <p className="text-sm text-zinc-500">ID: {animal.id} • {animal.breed}</p>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleOpenModal(animal); }}
                    className="p-2 text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                    title="Modifier"
                  >
                    <MoreVertical size={20} />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleDeleteAnimal(animal.id); }}
                    className="p-2 text-zinc-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors"
                    title="Supprimer"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                  <Scale size={16} className="text-zinc-400" />
                  <span>{animal.weight} kg</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                  <MapPin size={16} className="text-zinc-400" />
                  <span>{animal.location}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                  <Calendar size={16} className="text-zinc-400" />
                  <span>{formatDate(animal.birth_date)}</span>
                </div>
                <div 
                  onClick={(e) => { e.stopPropagation(); handleOpenModal(animal); }}
                  className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400 cursor-pointer hover:text-emerald-600"
                >
                  <ChevronRight size={16} className="text-zinc-400" />
                  <span className="text-emerald-600 font-medium">Modifier</span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
