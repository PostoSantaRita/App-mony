import { useState } from "react";
import { motion } from "framer-motion";
import { useFinance } from "@/hooks/useFinanceData";
import { CalendarClock, TrendingUp, Edit2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/hooks/use-toast";

const SalaryHeader = () => {
  const { salary, setSalary, transactions } = useFinance();
  const [showEdit, setShowEdit] = useState(false);
  const [salaryInput, setSalaryInput] = useState('');

  const totalSpent = transactions.filter(t => t.type === 'expense').reduce((a, b) => a + b.amount, 0);
  const remaining = salary - totalSpent;
  const percentage = salary > 0 ? Math.round((remaining / salary) * 100) : 0;

  const openEdit = () => {
    setSalaryInput(String(salary || ''));
    setShowEdit(true);
  };

  const saveSalary = () => {
    setSalary(Number(salaryInput) || 0);
    setShowEdit(false);
    toast({ title: "Salário atualizado!", description: `Novo salário: R$ ${(Number(salaryInput) || 0).toLocaleString('pt-BR')}` });
  };

  return (
    <>
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="px-5 pt-12 pb-6">
        <div className="flex items-center justify-between mb-1">
          <p className="text-muted-foreground text-sm">Saldo disponível</p>
          <button onClick={openEdit} className="w-7 h-7 rounded-lg bg-secondary flex items-center justify-center hover:bg-secondary/80 transition-colors">
            <Edit2 className="w-3.5 h-3.5 text-muted-foreground" />
          </button>
        </div>
        <h1 className="text-4xl font-bold font-display gradient-text">
          R$ {remaining.toLocaleString('pt-BR')}
        </h1>
        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center gap-1 text-xs text-primary">
            <TrendingUp className="w-3 h-3" />
            <span>{percentage}% restante</span>
          </div>
          <span className="text-muted-foreground text-xs">de R$ {salary.toLocaleString('pt-BR')}</span>
        </div>

        <div className="w-full h-2 rounded-full bg-secondary overflow-hidden mb-4">
          <motion.div initial={{ width: 0 }} animate={{ width: `${Math.max(0, Math.min(percentage, 100))}%` }}
            transition={{ duration: 1, ease: "easeOut" }} className="h-full rounded-full gradient-primary" />
        </div>

        <div className="flex gap-3">
          <div className="flex-1 glass rounded-lg p-3 flex items-center gap-2">
            <CalendarClock className="w-4 h-4 text-accent" />
            <div>
              <p className="text-xs text-muted-foreground">Gasto total</p>
              <p className="text-sm font-semibold font-display">R$ {totalSpent.toLocaleString('pt-BR')}</p>
            </div>
          </div>
          <div className="flex-1 glass rounded-lg p-3 flex items-center gap-2">
            <CalendarClock className="w-4 h-4 text-accent" />
            <div>
              <p className="text-xs text-muted-foreground">Salário</p>
              <p className="text-sm font-semibold font-display">R$ {salary.toLocaleString('pt-BR')}</p>
            </div>
          </div>
        </div>
      </motion.div>

      <Dialog open={showEdit} onOpenChange={setShowEdit}>
        <DialogContent className="bg-card border-border max-w-sm">
          <DialogHeader><DialogTitle className="font-display">Editar Salário</DialogTitle></DialogHeader>
          <Input type="number" placeholder="Seu salário (R$)" value={salaryInput} onChange={e => setSalaryInput(e.target.value)} className="bg-secondary border-border" />
          <DialogFooter>
            <Button onClick={saveSalary} className="w-full gradient-primary text-primary-foreground">Salvar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default SalaryHeader;
