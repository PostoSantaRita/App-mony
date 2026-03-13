import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Sparkles, Trash2, Edit2 } from "lucide-react";
import { useFinance } from "@/hooks/useFinanceData";
import FinancialBoxCard from "./FinancialBoxCard";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const ICON_OPTIONS = [
  { value: 'Wallet', label: '💰 Carteira' },
  { value: 'CreditCard', label: '💳 Cartão' },
  { value: 'Receipt', label: '🧾 Conta' },
  { value: 'ShoppingBag', label: '🛍️ Compras' },
  { value: 'TrendingUp', label: '📈 Investimento' },
  { value: 'PiggyBank', label: '🐷 Cofrinho' },
];

const COLOR_OPTIONS = [
  { value: 'primary', label: 'Verde' },
  { value: 'destructive', label: 'Vermelho' },
  { value: 'warning', label: 'Amarelo' },
  { value: 'accent', label: 'Azul' },
  { value: 'success', label: 'Verde Claro' },
];

const BoxesPage = () => {
  const { boxes, addBox, updateBox, deleteBox } = useFinance();
  const [showAdd, setShowAdd] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: '', icon: 'Wallet', allocated: '', spent: '', color: 'primary' });

  const totalAllocated = boxes.reduce((a, b) => a + b.allocated, 0);
  const totalSpent = boxes.reduce((a, b) => a + b.spent, 0);

  const resetForm = () => setForm({ name: '', icon: 'Wallet', allocated: '', spent: '', color: 'primary' });

  const openAdd = () => { resetForm(); setShowAdd(true); };

  const openEdit = (id: string) => {
    const box = boxes.find(b => b.id === id);
    if (box) {
      setForm({ name: box.name, icon: box.icon, allocated: String(box.allocated), spent: String(box.spent), color: box.color });
      setEditId(id);
    }
  };

  const handleSave = () => {
    const data = { name: form.name, icon: form.icon, allocated: Number(form.allocated) || 0, spent: Number(form.spent) || 0, color: form.color };
    if (editId) {
      updateBox(editId, data);
      setEditId(null);
    } else {
      addBox(data);
      setShowAdd(false);
    }
    resetForm();
  };

  const handleDelete = (id: string) => {
    deleteBox(id);
    setEditId(null);
  };

  return (
    <div className="px-5 pt-12 pb-24">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-display font-semibold text-lg">Caixas Financeiras</h2>
          <p className="text-xs text-muted-foreground">Organize seu dinheiro em cofrinhos</p>
        </div>
        <button onClick={openAdd} className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center">
          <Plus className="w-4 h-4 text-primary-foreground" />
        </button>
      </div>

      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        className="rounded-xl border border-primary/20 bg-primary/5 p-4 mb-5 flex items-start gap-3">
        <Sparkles className="w-4 h-4 text-primary mt-0.5 shrink-0" />
        <div>
          <p className="text-xs font-medium text-primary mb-1">Sugestão da IA</p>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {totalAllocated > 0
              ? `Distribuição atual: ${boxes.filter(b => b.allocated > 0).map(b => `${b.name} ${Math.round((b.allocated / totalAllocated) * 100)}%`).join(' · ')}`
              : 'Cadastre seu salário e distribua entre as caixas para receber sugestões.'}
          </p>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 gap-3 mb-5">
        <div className="glass rounded-xl p-3 text-center">
          <p className="text-xs text-muted-foreground">Alocado</p>
          <p className="text-lg font-bold font-display gradient-text">R$ {totalAllocated.toLocaleString('pt-BR')}</p>
        </div>
        <div className="glass rounded-xl p-3 text-center">
          <p className="text-xs text-muted-foreground">Gasto</p>
          <p className="text-lg font-bold font-display text-destructive">R$ {totalSpent.toLocaleString('pt-BR')}</p>
        </div>
      </div>

      <div className="space-y-3">
        {boxes.map((box, i) => (
          <div key={box.id} onClick={() => openEdit(box.id)} className="cursor-pointer">
            <FinancialBoxCard box={box} index={i} />
          </div>
        ))}
      </div>

      {/* Add Dialog */}
      <Dialog open={showAdd} onOpenChange={setShowAdd}>
        <DialogContent className="bg-card border-border max-w-sm">
          <DialogHeader>
            <DialogTitle className="font-display">Nova Caixa</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <Input placeholder="Nome da caixa" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="bg-secondary border-border" />
            <Select value={form.icon} onValueChange={v => setForm(f => ({ ...f, icon: v }))}>
              <SelectTrigger className="bg-secondary border-border"><SelectValue /></SelectTrigger>
              <SelectContent>{ICON_OPTIONS.map(o => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}</SelectContent>
            </Select>
            <Input type="number" placeholder="Valor alocado (R$)" value={form.allocated} onChange={e => setForm(f => ({ ...f, allocated: e.target.value }))} className="bg-secondary border-border" />
            <Select value={form.color} onValueChange={v => setForm(f => ({ ...f, color: v }))}>
              <SelectTrigger className="bg-secondary border-border"><SelectValue /></SelectTrigger>
              <SelectContent>{COLOR_OPTIONS.map(o => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <DialogFooter>
            <Button onClick={handleSave} disabled={!form.name.trim()} className="w-full gradient-primary text-primary-foreground">Criar Caixa</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={!!editId} onOpenChange={() => { setEditId(null); resetForm(); }}>
        <DialogContent className="bg-card border-border max-w-sm">
          <DialogHeader>
            <DialogTitle className="font-display">Editar Caixa</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <Input placeholder="Nome da caixa" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="bg-secondary border-border" />
            <Select value={form.icon} onValueChange={v => setForm(f => ({ ...f, icon: v }))}>
              <SelectTrigger className="bg-secondary border-border"><SelectValue /></SelectTrigger>
              <SelectContent>{ICON_OPTIONS.map(o => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}</SelectContent>
            </Select>
            <Input type="number" placeholder="Valor alocado (R$)" value={form.allocated} onChange={e => setForm(f => ({ ...f, allocated: e.target.value }))} className="bg-secondary border-border" />
            <Input type="number" placeholder="Valor gasto (R$)" value={form.spent} onChange={e => setForm(f => ({ ...f, spent: e.target.value }))} className="bg-secondary border-border" />
            <Select value={form.color} onValueChange={v => setForm(f => ({ ...f, color: v }))}>
              <SelectTrigger className="bg-secondary border-border"><SelectValue /></SelectTrigger>
              <SelectContent>{COLOR_OPTIONS.map(o => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <DialogFooter className="flex gap-2">
            <Button variant="destructive" onClick={() => editId && handleDelete(editId)} className="flex-1"><Trash2 className="w-4 h-4 mr-1" /> Excluir</Button>
            <Button onClick={handleSave} disabled={!form.name.trim()} className="flex-1 gradient-primary text-primary-foreground"><Edit2 className="w-4 h-4 mr-1" /> Salvar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default BoxesPage;
