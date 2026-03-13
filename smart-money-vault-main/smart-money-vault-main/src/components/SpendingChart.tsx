import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";
import { useFinance } from "@/hooks/useFinanceData";
import { motion } from "framer-motion";

const SpendingChart = () => {
  const { transactions } = useFinance();

  // Group expenses by week of month
  const now = new Date();
  const weeks = [
    { name: 'Sem 1', gastos: 0 },
    { name: 'Sem 2', gastos: 0 },
    { name: 'Sem 3', gastos: 0 },
    { name: 'Sem 4', gastos: 0 },
  ];

  transactions
    .filter(t => t.type === 'expense')
    .forEach(t => {
      const d = new Date(t.date);
      if (d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()) {
        const week = Math.min(Math.floor((d.getDate() - 1) / 7), 3);
        weeks[week].gastos += t.amount;
      }
    });

  const totalGastos = weeks.reduce((a, b) => a + b.gastos, 0);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass rounded-xl p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold font-display">Gastos por Semana</h3>
        <span className="text-xs text-muted-foreground">
          {totalGastos > 0 ? `Total: R$ ${totalGastos.toLocaleString('pt-BR')}` : 'Sem dados'}
        </span>
      </div>
      <div className="h-40">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={weeks}>
            <defs>
              <linearGradient id="colorGastos" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(160, 84%, 44%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(160, 84%, 44%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="name" tick={{ fontSize: 11, fill: 'hsl(220, 10%, 50%)' }} axisLine={false} tickLine={false} />
            <YAxis hide />
            <Tooltip contentStyle={{ background: 'hsl(220, 18%, 10%)', border: '1px solid hsl(220, 14%, 18%)', borderRadius: '8px', fontSize: '12px', color: 'hsl(180, 10%, 92%)' }}
              formatter={(value: number) => [`R$ ${value.toLocaleString('pt-BR')}`, 'Gastos']} />
            <Area type="monotone" dataKey="gastos" stroke="hsl(160, 84%, 44%)" strokeWidth={2} fill="url(#colorGastos)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default SpendingChart;
