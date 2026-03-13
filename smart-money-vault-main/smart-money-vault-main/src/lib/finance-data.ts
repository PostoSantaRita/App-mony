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

export const MOCK_SALARY = 0;

export const MOCK_BOXES: FinancialBox[] = [
  { id: '1', name: 'Salário', icon: 'Wallet', allocated: 0, spent: 0, color: 'primary' },
  { id: '2', name: 'Cartão de Crédito', icon: 'CreditCard', allocated: 0, spent: 0, color: 'destructive' },
  { id: '3', name: 'Contas Fixas', icon: 'Receipt', allocated: 0, spent: 0, color: 'warning' },
  { id: '4', name: 'Gastos Pessoais', icon: 'ShoppingBag', allocated: 0, spent: 0, color: 'accent' },
  { id: '5', name: 'Investimentos', icon: 'TrendingUp', allocated: 0, spent: 0, color: 'primary' },
  { id: '6', name: 'Dinheiro Guardado', icon: 'PiggyBank', allocated: 0, spent: 0, color: 'success' },
];

export const MOCK_TRANSACTIONS: Transaction[] = [];

export const SPENDING_DATA = [
  { name: 'Sem 1', gastos: 0, receita: 0 },
  { name: 'Sem 2', gastos: 0, receita: 0 },
  { name: 'Sem 3', gastos: 0, receita: 0 },
  { name: 'Sem 4', gastos: 0, receita: 0 },
];

export const NEXT_PAYMENTS = [
  { date: '--/--', label: 'Próximo pagamento', amount: 0 },
  { date: '--/--', label: 'Pagamento seguinte', amount: 0 },
];

export function getPaymentDates(): { date: Date; label: string }[] {
  return [];
}
