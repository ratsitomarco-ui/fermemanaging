export type Role = 'admin' | 'manager' | 'employee';

export interface Profile {
  id: string;
  full_name: string;
  role: Role;
  avatar_url?: string;
}

export interface Species {
  id: string;
  name: string;
}

export interface Animal {
  id: string;
  name: string;
  species_id: string;
  breed: string;
  gender: 'M' | 'F';
  birth_date: string;
  weight: number;
  health_status: 'healthy' | 'sick' | 'treatment' | 'quarantine';
  status: 'active' | 'sold' | 'deceased';
  photo_url?: string;
  location: string;
  created_at: string;
  species?: Species;
}

export interface HealthRecord {
  id: string;
  animal_id: string;
  date: string;
  description: string;
  treatment: string;
}

export interface Vaccination {
  id: string;
  animal_id: string;
  date: string;
  vaccine_name: string;
  next_due_date: string;
}

export interface Expense {
  id: string;
  animal_id?: string;
  category: string;
  amount: number;
  date: string;
  description: string;
}

export interface Revenue {
  id: string;
  animal_id?: string;
  category: string;
  amount: number;
  date: string;
  description: string;
}

export interface StockItem {
  id: string;
  name: string;
  category: 'feed' | 'medicine' | 'equipment';
  quantity: number;
  unit: string;
  min_stock_level: number;
}

export interface Production {
  id: string;
  animal_id: string;
  type: 'milk' | 'eggs' | 'meat' | 'wool';
  quantity: number;
  unit: string;
  date: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'error' | 'success';
  read: boolean;
  created_at: string;
}
