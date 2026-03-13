import { useState, useEffect, createContext, useContext, ReactNode } from "react";

export interface FinancialBox {
  id: string;
  name: string;
  icon: string;
  allocated: number;
  spent: number;
  color: string;
}

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  date: string;
}

export interface CalendarEvent {
  id: string;
  day: number;
  month: string;
  label: string;
  amount: string;
  icon: string;
  color: string;
}

export interface UserProfile {
  name: string;
  email: string;
  initials: string;
}

interface FinanceData {
  salary: number;
  boxes: FinancialBox[];
  transactions: Transaction[];
  events: CalendarEvent[];
  profile: UserProfile;
  notifications: boolean;
  darkMode: boolean;
  setSalary: (v: number) => void;
  addBox: (box: Omit<FinancialBox, 'id'>) => void;
  updateBox: (id: string, data: Partial<FinancialBox>) => void;
  deleteBox: (id: string) => void;
  addTransaction: (t: Omit<Transaction, 'id'>) => void;
  deleteTransaction: (id: string) => void;
  addEvent: (e: Omit<CalendarEvent, 'id'>) => void;
  deleteEvent: (id: string) => void;
  updateProfile: (p: Partial<UserProfile>) => void;
  setNotifications: (v: boolean) => void;
  setDarkMode: (v: boolean) => void;
}

const DEFAULT_BOXES: FinancialBox[] = [
  { id: '1', name: 'Salário', icon: 'Wallet', allocated: 0, spent: 0, color: 'primary' },
  { id: '2', name: 'Cartão de Crédito', icon: 'CreditCard', allocated: 0, spent: 0, color: 'destructive' },
  { id: '3', name: 'Contas Fixas', icon: 'Receipt', allocated: 0, spent: 0, color: 'warning' },
  { id: '4', name: 'Gastos Pessoais', icon: 'ShoppingBag', allocated: 0, spent: 0, color: 'accent' },
  { id: '5', name: 'Investimentos', icon: 'TrendingUp', allocated: 0, spent: 0, color: 'primary' },
  { id: '6', name: 'Dinheiro Guardado', icon: 'PiggyBank', allocated: 0, spent: 0, color: 'success' },
];

const DEFAULT_PROFILE: UserProfile = { name: 'Seu Nome', email: 'seu@email.com', initials: '--' };

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value));
}

const FinanceContext = createContext<FinanceData | null>(null);

export const FinanceProvider = ({ children }: { children: ReactNode }) => {
  const [salary, setSalaryState] = useState(() => loadFromStorage('finance_salary', 0));
  const [boxes, setBoxes] = useState(() => loadFromStorage('finance_boxes', DEFAULT_BOXES));
  const [transactions, setTransactions] = useState(() => loadFromStorage<Transaction[]>('finance_transactions', []));
  const [events, setEvents] = useState(() => loadFromStorage<CalendarEvent[]>('finance_events', []));
  const [profile, setProfile] = useState(() => loadFromStorage('finance_profile', DEFAULT_PROFILE));
  const [notifications, setNotificationsState] = useState(() => loadFromStorage('finance_notifications', true));
  const [darkMode, setDarkModeState] = useState(() => loadFromStorage('finance_darkmode', true));

  // Persist all state changes
  useEffect(() => { saveToStorage('finance_salary', salary); }, [salary]);
  useEffect(() => { saveToStorage('finance_boxes', boxes); }, [boxes]);
  useEffect(() => { saveToStorage('finance_transactions', transactions); }, [transactions]);
  useEffect(() => { saveToStorage('finance_events', events); }, [events]);
  useEffect(() => { saveToStorage('finance_profile', profile); }, [profile]);
  useEffect(() => { saveToStorage('finance_notifications', notifications); }, [notifications]);
  useEffect(() => { saveToStorage('finance_darkmode', darkMode); }, [darkMode]);

  const setSalary = (v: number) => setSalaryState(v);

  const addBox = (box: Omit<FinancialBox, 'id'>) => {
    setBoxes(prev => [...prev, { ...box, id: crypto.randomUUID() }]);
  };

  const updateBox = (id: string, data: Partial<FinancialBox>) => {
    setBoxes(prev => prev.map(b => b.id === id ? { ...b, ...data } : b));
  };

  const deleteBox = (id: string) => {
    setBoxes(prev => prev.filter(b => b.id !== id));
  };

  const addTransaction = (t: Omit<Transaction, 'id'>) => {
    setTransactions(prev => [{ ...t, id: crypto.randomUUID() }, ...prev]);
  };

  const deleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const addEvent = (e: Omit<CalendarEvent, 'id'>) => {
    setEvents(prev => [...prev, { ...e, id: crypto.randomUUID() }]);
  };

  const deleteEvent = (id: string) => {
    setEvents(prev => prev.filter(e => e.id !== id));
  };

  const updateProfile = (p: Partial<UserProfile>) => {
    setProfile(prev => {
      const updated = { ...prev, ...p };
      if (p.name) {
        const parts = p.name.trim().split(' ');
        updated.initials = parts.length >= 2
          ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
          : p.name.slice(0, 2).toUpperCase();
      }
      return updated;
    });
  };

  const setNotifications = (v: boolean) => setNotificationsState(v);
  const setDarkMode = (v: boolean) => setDarkModeState(v);

  return (
    <FinanceContext.Provider value={{
      salary, boxes, transactions, events, profile, notifications, darkMode,
      setSalary, addBox, updateBox, deleteBox, addTransaction, deleteTransaction,
      addEvent, deleteEvent, updateProfile, setNotifications, setDarkMode,
    }}>
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => {
  const ctx = useContext(FinanceContext);
  if (!ctx) throw new Error('useFinance must be used within FinanceProvider');
  return ctx;
};
