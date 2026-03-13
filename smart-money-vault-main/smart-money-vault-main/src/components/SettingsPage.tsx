import { useState } from "react";
import { motion } from "framer-motion";
import { User, Bell, Shield, Palette, HelpCircle, LogOut, ChevronRight } from "lucide-react";
import { useFinance } from "@/hooks/useFinanceData";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { toast } from "@/hooks/use-toast";

const SettingsPage = () => {
  const { profile, updateProfile, notifications, setNotifications, salary, setSalary } = useFinance();
  const [showProfile, setShowProfile] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const [showSecurity, setShowSecurity] = useState(false);
  const [showAppearance, setShowAppearance] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [profileForm, setProfileForm] = useState({ name: '', email: '' });
  const [salaryForm, setSalaryForm] = useState('');

  const openProfile = () => {
    setProfileForm({ name: profile.name, email: profile.email });
    setSalaryForm(String(salary || ''));
    setShowProfile(true);
  };

  const saveProfile = () => {
    updateProfile({ name: profileForm.name, email: profileForm.email });
    setSalary(Number(salaryForm) || 0);
    setShowProfile(false);
    toast({ title: "Perfil atualizado!", description: "Suas informações foram salvas." });
  };

  const menuItems = [
    { icon: User, label: 'Perfil', desc: 'Editar informações pessoais', action: openProfile },
    { icon: Bell, label: 'Notificações', desc: 'Alertas e lembretes', action: () => setShowNotif(true) },
    { icon: Shield, label: 'Segurança', desc: 'Senha e autenticação', action: () => setShowSecurity(true) },
    { icon: Palette, label: 'Aparência', desc: 'Tema e personalização', action: () => setShowAppearance(true) },
    { icon: HelpCircle, label: 'Ajuda', desc: 'Suporte e FAQ', action: () => setShowHelp(true) },
  ];

  return (
    <div className="px-5 pt-12 pb-24">
      <h2 className="font-display font-semibold text-lg mb-6">Configurações</h2>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="glass rounded-xl p-4 flex items-center gap-4 mb-6 cursor-pointer hover:bg-secondary/20 transition-colors"
        onClick={openProfile}>
        <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center">
          <span className="text-xl font-bold text-primary-foreground font-display">{profile.initials}</span>
        </div>
        <div className="flex-1">
          <p className="font-semibold font-display">{profile.name}</p>
          <p className="text-xs text-muted-foreground">{profile.email}</p>
          {salary > 0 && <p className="text-xs text-primary mt-0.5">Salário: R$ {salary.toLocaleString('pt-BR')}</p>}
        </div>
        <ChevronRight className="w-4 h-4 text-muted-foreground" />
      </motion.div>

      <div className="space-y-2">
        {menuItems.map((item, i) => (
          <motion.button key={item.label} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.06 }} onClick={item.action}
            className="w-full glass rounded-xl p-4 flex items-center gap-4 text-left hover:bg-secondary/30 transition-colors">
            <div className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center">
              <item.icon className="w-4 h-4 text-muted-foreground" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">{item.label}</p>
              <p className="text-xs text-muted-foreground">{item.desc}</p>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </motion.button>
        ))}

        <motion.button initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}
          onClick={() => toast({ title: "Até logo! 👋", description: "Você saiu da conta." })}
          className="w-full glass rounded-xl p-4 flex items-center gap-4 text-left hover:bg-destructive/10 transition-colors mt-4">
          <div className="w-9 h-9 rounded-lg bg-destructive/10 flex items-center justify-center">
            <LogOut className="w-4 h-4 text-destructive" />
          </div>
          <p className="text-sm font-medium text-destructive">Sair da conta</p>
        </motion.button>
      </div>

      {/* Profile Dialog */}
      <Dialog open={showProfile} onOpenChange={setShowProfile}>
        <DialogContent className="bg-card border-border max-w-sm">
          <DialogHeader><DialogTitle className="font-display">Editar Perfil</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <Input placeholder="Seu nome" value={profileForm.name} onChange={e => setProfileForm(f => ({ ...f, name: e.target.value }))} className="bg-secondary border-border" />
            <Input placeholder="Seu email" type="email" value={profileForm.email} onChange={e => setProfileForm(f => ({ ...f, email: e.target.value }))} className="bg-secondary border-border" />
            <Input placeholder="Salário mensal (R$)" type="number" value={salaryForm} onChange={e => setSalaryForm(e.target.value)} className="bg-secondary border-border" />
          </div>
          <DialogFooter>
            <Button onClick={saveProfile} className="w-full gradient-primary text-primary-foreground">Salvar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Notifications Dialog */}
      <Dialog open={showNotif} onOpenChange={setShowNotif}>
        <DialogContent className="bg-card border-border max-w-sm">
          <DialogHeader><DialogTitle className="font-display">Notificações</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div><p className="text-sm font-medium">Ativar notificações</p><p className="text-xs text-muted-foreground">Receba alertas financeiros</p></div>
              <Switch checked={notifications} onCheckedChange={setNotifications} />
            </div>
            <div className="flex items-center justify-between">
              <div><p className="text-sm font-medium">Lembrete de contas</p><p className="text-xs text-muted-foreground">Aviso antes do vencimento</p></div>
              <Switch checked={notifications} onCheckedChange={setNotifications} />
            </div>
            <div className="flex items-center justify-between">
              <div><p className="text-sm font-medium">Alerta de gastos altos</p><p className="text-xs text-muted-foreground">Quando passar do limite</p></div>
              <Switch checked={notifications} onCheckedChange={setNotifications} />
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Security Dialog */}
      <Dialog open={showSecurity} onOpenChange={setShowSecurity}>
        <DialogContent className="bg-card border-border max-w-sm">
          <DialogHeader><DialogTitle className="font-display">Segurança</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <Button variant="outline" className="w-full justify-start" onClick={() => { setShowSecurity(false); toast({ title: "Link enviado!", description: "Verifique seu email para redefinir a senha." }); }}>
              🔒 Alterar senha
            </Button>
            <Button variant="outline" className="w-full justify-start" onClick={() => toast({ title: "Em breve!", description: "Autenticação em dois fatores será implementada." })}>
              🛡️ Autenticação 2 fatores
            </Button>
            <Button variant="outline" className="w-full justify-start" onClick={() => toast({ title: "Em breve!", description: "Biometria será implementada." })}>
              👆 Biometria / Face ID
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Appearance Dialog */}
      <Dialog open={showAppearance} onOpenChange={setShowAppearance}>
        <DialogContent className="bg-card border-border max-w-sm">
          <DialogHeader><DialogTitle className="font-display">Aparência</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div><p className="text-sm font-medium">Tema escuro</p><p className="text-xs text-muted-foreground">Aparência dark mode</p></div>
              <Switch checked={true} onCheckedChange={() => toast({ title: "Tema escuro ativo", description: "O tema claro estará disponível em breve." })} />
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Help Dialog */}
      <Dialog open={showHelp} onOpenChange={setShowHelp}>
        <DialogContent className="bg-card border-border max-w-sm">
          <DialogHeader><DialogTitle className="font-display">Ajuda & FAQ</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div className="glass rounded-lg p-3">
              <p className="text-sm font-medium mb-1">Como criar caixas?</p>
              <p className="text-xs text-muted-foreground">Vá até a aba Caixas e toque no botão + para criar uma nova caixa financeira.</p>
            </div>
            <div className="glass rounded-lg p-3">
              <p className="text-sm font-medium mb-1">Como cadastrar salário?</p>
              <p className="text-xs text-muted-foreground">Toque no seu perfil em Configurações e preencha o campo de salário.</p>
            </div>
            <div className="glass rounded-lg p-3">
              <p className="text-sm font-medium mb-1">Como usar a IA?</p>
              <p className="text-xs text-muted-foreground">Vá até a aba IA e faça perguntas sobre suas finanças no chat.</p>
            </div>
            <div className="glass rounded-lg p-3">
              <p className="text-sm font-medium mb-1">Como adicionar transações?</p>
              <p className="text-xs text-muted-foreground">No Dashboard, toque no botão + na seção de transações.</p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default SettingsPage;
