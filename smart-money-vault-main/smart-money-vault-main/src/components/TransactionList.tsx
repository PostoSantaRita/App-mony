import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownLeft, ArrowUpRight, ListX, Plus, Trash2 } from "lucide-react";
import { useFinance } from "@/hooks/useFinanceData";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const TransactionList = () => {
  const { transactions, addTransaction, deleteTransaction, boxes } = useFinance();
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ description: '', amount: '', type: 'expense' as 'income' | 'expense', category: '' });

  const sorted = [...transactions].sort((a, b) => b.date.localeCompare(a.date));

  const handleAdd = () => {
    addTransaction({
      description: form.description,
      amount: Number(form.amount) || 0,
      type: form.type,
      category: form.category || 'Geral',
      date: new Date().toISOString().split('T')[0],
    });
    setShowAdd(false);
    setForm({ description: '', amount: '', type: 'expense', category: '' });
  };

  const categories = [...new Set(boxes.map(b => b.name)), 'Geral'];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold font-display">Últimas Transações</h3>
        <button onClick={() => setShowAdd(true)} className="w-7 h-7 rounded-lg gradient-primary flex items-center justify-center">
          <Plus className="w-3.5 h-3.5 text-primary-foreground" />
        </button>
      </div>

      {sorted.length === 0 ? (
        <div className="glass rounded-lg p-6 text-center">
          <ListX className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">Nenhuma transação registrada</p>
          <p className="text-xs text-muted-foreground mt-1">Toque no + para adicionar</p>
        </div>
      ) : (
        <div className="space-y-2">
          {sorted.slice(0, 10).map((t, i) => (
            <motion.div key={t.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.03 }}
              className="glass rounded-lg p-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${t.type === 'income' ? 'bg-primary/10' : 'bg-destructive/10'}`}>
                  {t.type === 'income' ? <ArrowDownLeft className="w-4 h-4 text-primary" /> : <ArrowUpRight className="w-4 h-4 text-destructive" />}
                </div>
                <div>
                  <p className="text-sm font-medium">{t.description}</p>
                  <p className="text-xs text-muted-foreground">{t.category}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-sm font-semibold font-display ${t.type === 'income' ? 'text-primary' : 'text-foreground'}`}>
                  {t.type === 'income' ? '+' : '-'}R$ {t.amount.toLocaleString('pt-BR')}
                </span>
                <button onClick={() => deleteTransaction(t.id)} className="w-6 h-6 rounded flex items-center justify-center hover:bg-destructive/10 transition-colors">
                  <Trash2 className="w-3 h-3 text-muted-foreground hover:text-destructive" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <Dialog open={showAdd} onOpenChange={setShowAdd}>
        <DialogContent className="bg-card border-border max-w-sm">
          <DialogHeader><DialogTitle className="font-display">Nova Transação</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <Input placeholder="Descrição" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} className="bg-secondary border-border" />
            <Input type="number" placeholder="Valor (R$)" value={form.amount} onChange={e => setForm(f => ({ ...f, amount: e.target.value }))} className="bg-secondary border-border" />
            <Select value={form.type} onValueChange={(v: 'income' | 'expense') => setForm(f => ({ ...f, type: v }))}>
              <SelectTrigger className="bg-secondary border-border"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="expense">💸 Despesa</SelectItem>
                <SelectItem value="income">💰 Receita</SelectItem>
              </SelectContent>
            </Select>
            <Select value={form.category} onValueChange={v => setForm(f => ({ ...f, category: v }))}>
              <SelectTrigger className="bg-secondary border-border"><SelectValue placeholder="Categoria" /></SelectTrigger>
              <SelectContent>{categories.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <DialogFooter>
            <Button onClick={handleAdd} disabled={!form.description.trim()} className="w-full gradient-primary text-primary-foreground">Adicionar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
};

export default TransactionList;
