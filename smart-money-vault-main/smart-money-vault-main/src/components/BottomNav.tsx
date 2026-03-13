import { LayoutDashboard, Wallet, MessageCircle, Calendar, Settings } from "lucide-react";
import { motion } from "framer-motion";

interface BottomNavProps {
  active: string;
  onNavigate: (page: string) => void;
}

const items = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Início' },
  { id: 'boxes', icon: Wallet, label: 'Caixas' },
  { id: 'chat', icon: MessageCircle, label: 'IA' },
  { id: 'calendar', icon: Calendar, label: 'Agenda' },
  { id: 'settings', icon: Settings, label: 'Ajustes' },
];

const BottomNav = ({ active, onNavigate }: BottomNavProps) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 glass border-t border-border/30">
      <div className="flex items-center justify-around py-2 pb-[env(safe-area-inset-bottom,8px)] max-w-lg mx-auto">
        {items.map((item) => {
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className="relative flex flex-col items-center gap-0.5 px-3 py-1.5 transition-colors"
            >
              {isActive && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute -top-0.5 w-8 h-0.5 rounded-full gradient-primary"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <item.icon
                className={`w-5 h-5 transition-colors ${isActive ? 'text-primary' : 'text-muted-foreground'}`}
              />
              <span className={`text-[10px] font-medium transition-colors ${isActive ? 'text-primary' : 'text-muted-foreground'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
