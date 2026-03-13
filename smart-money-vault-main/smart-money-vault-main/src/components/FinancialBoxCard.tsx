import { motion } from "framer-motion";
import { Wallet, CreditCard, Receipt, ShoppingBag, TrendingUp, PiggyBank } from "lucide-react";
import type { FinancialBox } from "@/lib/finance-data";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Wallet, CreditCard, Receipt, ShoppingBag, TrendingUp, PiggyBank,
};

const colorMap: Record<string, string> = {
  primary: 'text-primary',
  destructive: 'text-destructive',
  warning: 'text-warning',
  accent: 'text-accent',
  success: 'text-success',
};

const bgColorMap: Record<string, string> = {
  primary: 'bg-primary/10',
  destructive: 'bg-destructive/10',
  warning: 'bg-warning/10',
  accent: 'bg-accent/10',
  success: 'bg-success/10',
};

const barColorMap: Record<string, string> = {
  primary: 'bg-primary',
  destructive: 'bg-destructive',
  warning: 'bg-warning',
  accent: 'bg-accent',
  success: 'bg-success',
};

interface Props {
  box: FinancialBox;
  index: number;
}

const FinancialBoxCard = ({ box, index }: Props) => {
  const Icon = iconMap[box.icon] || Wallet;
  const available = box.allocated - box.spent;
  const percentage = box.allocated > 0 ? Math.round((box.spent / box.allocated) * 100) : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      className="glass rounded-xl p-4 space-y-3"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 rounded-lg ${bgColorMap[box.color]} flex items-center justify-center`}>
            <Icon className={`w-4 h-4 ${colorMap[box.color]}`} />
          </div>
          <span className="text-sm font-medium">{box.name}</span>
        </div>
        <span className="text-xs text-muted-foreground">{percentage}%</span>
      </div>

      <div className="w-full h-1.5 rounded-full bg-secondary overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(percentage, 100)}%` }}
          transition={{ duration: 0.8, delay: index * 0.1 }}
          className={`h-full rounded-full ${barColorMap[box.color]}`}
        />
      </div>

      <div className="flex justify-between text-xs">
        <span className="text-muted-foreground">
          Gasto: <span className="text-foreground">R$ {box.spent.toLocaleString('pt-BR')}</span>
        </span>
        <span className="text-muted-foreground">
          Disponível: <span className={colorMap[box.color]}>R$ {available.toLocaleString('pt-BR')}</span>
        </span>
      </div>
    </motion.div>
  );
};

export default FinancialBoxCard;
