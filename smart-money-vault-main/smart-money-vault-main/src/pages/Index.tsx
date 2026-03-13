import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FinanceProvider } from "@/hooks/useFinanceData";
import BottomNav from "@/components/BottomNav";
import SalaryHeader from "@/components/SalaryHeader";
import SpendingChart from "@/components/SpendingChart";
import AIInsights from "@/components/AIInsights";
import TransactionList from "@/components/TransactionList";
import ChatAssistant from "@/components/ChatAssistant";
import FinancialCalendar from "@/components/FinancialCalendar";
import SettingsPage from "@/components/SettingsPage";
import BoxesPage from "@/components/BoxesPage";

const Dashboard = () => (
  <div className="px-5 pb-24 space-y-5">
    <SalaryHeader />
    <SpendingChart />
    <AIInsights />
    <TransactionList />
  </div>
);

const pageVariants = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.25 } },
  exit: { opacity: 0, x: -20, transition: { duration: 0.15 } },
};

const Index = () => {
  const [activePage, setActivePage] = useState("dashboard");

  return (
    <FinanceProvider>
      <div className="min-h-screen bg-background max-w-lg mx-auto relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div key={activePage} variants={pageVariants} initial="initial" animate="animate" exit="exit" className="min-h-screen overflow-y-auto scrollbar-hide">
            {activePage === 'dashboard' && <Dashboard />}
            {activePage === 'boxes' && <BoxesPage />}
            {activePage === 'chat' && <ChatAssistant />}
            {activePage === 'calendar' && <FinancialCalendar />}
            {activePage === 'settings' && <SettingsPage />}
          </motion.div>
        </AnimatePresence>
        <BottomNav active={activePage} onNavigate={setActivePage} />
      </div>
    </FinanceProvider>
  );
};

export default Index;
