import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';

interface Expense {
  id: string;
  title: string;
  amount: number;
}

interface ExpenseStore {
  expenses: Expense[];
  loadExpenses: () => Promise<void>;
  addExpense: (title: string, amount: string) => Promise<void>;
  deleteExpense: (id: string) => Promise<void>;
  getTotal: () => number;
}

const STORAGE_KEY = 'expenses';

const useExpenseStore = create<ExpenseStore>((set, get) => ({
  expenses: [],

  loadExpenses: async () => {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    if (data) set({ expenses: JSON.parse(data) });
  },

  addExpense: async (title, amount) => {
    const newExpense: Expense = { id: Date.now().toString(), title, amount: parseFloat(amount) };
    const updated = [...get().expenses, newExpense];
    set({ expenses: updated });
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  },

  deleteExpense: async (id) => {
    const updated = get().expenses.filter(e => e.id !== id);
    set({ expenses: updated });
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  },

  getTotal: () => get().expenses.reduce((sum, e) => sum + e.amount, 0),
}));

export default useExpenseStore;