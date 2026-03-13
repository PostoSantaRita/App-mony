import { motion } from "framer-motion";
import { Brain, TrendingDown, PiggyBank, AlertTriangle } from "lucide-react";
import { useFinance } from "@/hooks/useFinanceData";

const typeStyles = {
  warning: 'border-warning/20 bg-warning/5',
  success: 'border-primary/20 bg-primary/5',
  destructive: 'border-destructive/20 bg-destructive/5',
};

const iconStyles = {
  warning: 'text-warning',
  success: 'text-primary',
  destructive: 'text-destructive',
};

const AIInsights = () => {
  const { salary, transactions, boxes } = useFinance();

  const totalExpenses = transactions.filter(t => t.type === 'expense').reduce((a, b) => a + b.amount, 0);
  const totalAllocated = boxes.reduce((a, b) => a + b.allocated, 0);
  const totalBoxSpent = boxes.reduce((a, b) => a + b.spent, 0);

  const insights: { icon: typeof TrendingDown; text: string; type: 'warning' | 'success' | 'destructive' }[] = [];

  if (salary === 0) {
    insights.push({ icon: PiggyBank, text: 'Cadastre seu salário nas Configurações para receber insights personalizados.', type: 'success' });
  } else {
    const pctGasto = Math.round((totalExpenses / salary) * 100);
    if (pctGasto > 80) {
      insights.push({ icon: AlertTriangle, text: `Atenção! Você já gastou ${pctGasto}% do seu salário este mês.`, type: 'destructive' });
    } else if (pctGasto > 50) {
      insights.push({ icon: TrendingDown, text: `Você gastou ${pctGasto}% do salário. Considere reduzir gastos.`, type: 'warning' });
    } else {
      insights.push({ icon: PiggyBank, text: `Ótimo! Só ${pctGasto}% do salário foi gasto. Continue assim!`, type: 'success' });
    }

    const sobra = salary - totalExpenses;
    if (sobra > 0) {
      insights.push({ icon: PiggyBank, text: `Sugestão: guarde R$ ${Math.round(sobra * 0.2).toLocaleString('pt-BR')} (20% da sobra) nesta quinzena.`, type: 'success' });
    }
  }

  if (transactions.length === 0) {
    insights.push({ icon: TrendingDown, text: 'Adicione transações para a IA analisar seus gastos.', type: 'warning' });
  }

  const overBudget = boxes.filter(b => b.allocated > 0 && b.spent > b.allocated * 0.8);
  overBudget.forEach(b => {
    insights.push({ icon: AlertTriangle, text: `${b.name} está em ${Math.round((b.spent / b.allocated) * 100)}% do limite.`, type: 'destructive' });
  });

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="space-y-3">
      <div className="flex items-center gap-2">
        <Brain className="w-4 h-4 text-accent" />
        <h3 className="text-sm font-semibold font-display">Insights da IA</h3>
      </div>
      {insights.map((insight, i) => (
        <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.1 }}
          className={`rounded-lg border p-3 flex items-start gap-3 ${typeStyles[insight.type]}`}>
          <insight.icon className={`w-4 h-4 mt-0.5 shrink-0 ${iconStyles[insight.type]}`} />
          <p className="text-xs leading-relaxed">{insight.text}</p>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default AIInsights;
