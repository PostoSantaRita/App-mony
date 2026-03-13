import { useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, DollarSign, CreditCard, Zap, ListX, Plus, Trash2 } from "lucide-react";
import { useFinance } from "@/hooks/useFinanceData";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const ICON_MAP: Record<string, typeof DollarSign> = { DollarSign, CreditCard, Zap };
const COLOR_MAP: Record<string, string> = {
  primary: 'bg-primary/10 text-primary',
  destructive: 'bg-destructive/10 text-destructive',
  warning: 'bg-warning/10 text-warning',
};

const MONTHS = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

const FinancialCalendar = () => {
  const { events, addEvent, deleteEvent } = useFinance();
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ day: '', month: 'Mar', label: '', amount: '', icon: 'DollarSign', color: 'primary' });

  const resetForm = () => setForm({ day: '', month: 'Mar', label: '', amount: '', icon: 'DollarSign', color: 'primary' });

  const handleAdd = () => {
    addEvent({
      day: Number(form.day) || 1,
      month: form.month,
      label: form.label,
      amount: form.amount ? `R$ ${Number(form.amount).toLocaleString('pt-BR')}` : 'R$ 0',
      icon: form.icon,
      color: form.color,
    });
    setShowAdd(false);
    resetForm();
  };

  const sorted = [...events].sort((a, b) => {
    const mA = MONTHS.indexOf(a.month);
    const mB = MONTHS.indexOf(b.month);
    return mA !== mB ? mA - mB : a.day - b.day;
  });

  return (
    <div className="px-5 pt-12 pb-24">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <CalendarDays className="w-5 h-5 text-accent" />
          <h2 className="font-display font-semibold text-lg">Calendário Financeiro</h2>
        </div>
        <button onClick={() => setShowAdd(true)} className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center">
          <Plus className="w-4 h-4 text-primary-foreground" />
        </button>
      </div>

      {sorted.length === 0 ? (
        <div className="glass rounded-xl p-6 text-center">
          <ListX className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">Nenhum evento financeiro cadastrado</p>
          <p className="text-xs text-muted-foreground mt-1">Toque no + para adicionar</p>
        </div>
      ) : (
        <div className="space-y-3">
          {sorted.map((event, i) => {
            const Icon = ICON_MAP[event.icon] || DollarSign;
            return (
              <motion.div key={event.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}
                className="glass rounded-xl p-4 flex items-center gap-4">
                <div className="text-center min-w-[40px]">
                  <p className="text-lg font-bold font-display">{event.day}</p>
                  <p className="text-[10px] text-muted-foreground uppercase">{event.month}</p>
                </div>
                <div className="w-px h-10 bg-border" />
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${COLOR_MAP[event.color] || COLOR_MAP.primary}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{event.label}</p>
                  <p className="text-xs text-muted-foreground">{event.amount}</p>
                </div>
                <button onClick={() => deleteEvent(event.id)} className="w-8 h-8 rounded-lg bg-destructive/10 flex items-center justify-center hover:bg-destructive/20 transition-colors">
                  <Trash2 className="w-3.5 h-3.5 text-destructive" />
                </button>
              </motion.div>
            );
          })}
        </div>
      )}

      <Dialog open={showAdd} onOpenChange={setShowAdd}>
        <DialogContent className="bg-card border-border max-w-sm">
          <DialogHeader>
            <DialogTitle className="font-display">Novo Evento</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <Input placeholder="Nome do evento" value={form.label} onChange={e => setForm(f => ({ ...f, label: e.target.value }))} className="bg-secondary border-border" />
            <div className="grid grid-cols-2 gap-3">
              <Input type="number" placeholder="Dia" min="1" max="31" value={form.day} onChange={e => setForm(f => ({ ...f, day: e.target.value }))} className="bg-secondary border-border" />
              <Select value={form.month} onValueChange={v => setForm(f => ({ ...f, month: v }))}>
                <SelectTrigger className="bg-secondary border-border"><SelectValue /></SelectTrigger>
                <SelectContent>{MONTHS.map(m => <SelectItem key={m} value={m}>{m}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <Input type="number" placeholder="Valor (R$)" value={form.amount} onChange={e => setForm(f => ({ ...f, amount: e.target.value }))} className="bg-secondary border-border" />
            <div className="grid grid-cols-2 gap-3">
              <Select value={form.icon} onValueChange={v => setForm(f => ({ ...f, icon: v }))}>
                <SelectTrigger className="bg-secondary border-border"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="DollarSign">💰 Pagamento</SelectItem>
                  <SelectItem value="CreditCard">💳 Cartão</SelectItem>
                  <SelectItem value="Zap">⚡ Conta</SelectItem>
                </SelectContent>
              </Select>
              <Select value={form.color} onValueChange={v => setForm(f => ({ ...f, color: v }))}>
                <SelectTrigger className="bg-secondary border-border"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="primary">Verde</SelectItem>
                  <SelectItem value="destructive">Vermelho</SelectItem>
                  <SelectItem value="warning">Amarelo</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button onClick={handleAdd} disabled={!form.label.trim()} className="w-full gradient-primary text-primary-foreground">Adicionar Evento</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default FinancialCalendar;
