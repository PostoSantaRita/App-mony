import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Bot, User, Sparkles } from "lucide-react";
import { useFinance } from "@/hooks/useFinanceData";

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

const quickQuestions = [
  "Posso gastar hoje?",
  "Quanto posso guardar esse mês?",
  "Resumo financeiro",
];

const ChatAssistant = () => {
  const { salary, transactions, boxes } = useFinance();
  const [messages, setMessages] = useState<Message[]>([
    { id: '0', role: 'assistant', content: 'Olá! 👋 Sou sua **assistente financeira com IA**. Pergunte qualquer coisa sobre suas finanças!' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  const getResponse = (text: string): string => {
    const lower = text.toLowerCase();
    const totalExpenses = transactions.filter(t => t.type === 'expense').reduce((a, b) => a + b.amount, 0);
    const remaining = salary - totalExpenses;

    if (salary === 0) return 'Cadastre seu salário nas **Configurações** para que eu possa te ajudar melhor! 💡';

    if (lower.includes('gastar hoje') || lower.includes('posso gastar')) {
      const daily = Math.max(0, Math.round(remaining / 15));
      return `Com base no seu saldo, você pode gastar até **R$ ${daily.toLocaleString('pt-BR')}** por dia até o próximo pagamento. ${remaining > salary * 0.3 ? '✅ Margem confortável!' : '⚠️ Cuidado com os gastos!'}`;
    }

    if (lower.includes('guardar') || lower.includes('economizar')) {
      const save = Math.max(0, Math.round(remaining * 0.3));
      return `Analisando suas finanças: sobram **R$ ${remaining.toLocaleString('pt-BR')}**. Sugiro guardar **R$ ${save.toLocaleString('pt-BR')}** (30% do restante). 🐷`;
    }

    if (lower.includes('resumo') || lower.includes('financeiro')) {
      const totalIncome = transactions.filter(t => t.type === 'income').reduce((a, b) => a + b.amount, 0);
      return `📊 **Resumo Financeiro:**\n\n💰 Salário: **R$ ${salary.toLocaleString('pt-BR')}**\n📥 Receitas: **R$ ${totalIncome.toLocaleString('pt-BR')}**\n📤 Despesas: **R$ ${totalExpenses.toLocaleString('pt-BR')}**\n💵 Saldo: **R$ ${remaining.toLocaleString('pt-BR')}**\n📦 Caixas: **${boxes.length}** ativas`;
    }

    if (lower.includes('próximo pagamento') || lower.includes('falta')) {
      return `Seu saldo disponível é **R$ ${remaining.toLocaleString('pt-BR')}**. ${remaining > 0 ? `Isso dá cerca de **R$ ${Math.round(remaining / 15).toLocaleString('pt-BR')}/dia**. ⏰` : 'Atenção: saldo negativo! ⚠️'}`;
    }

    return `Com seu salário de **R$ ${salary.toLocaleString('pt-BR')}** e gastos de **R$ ${totalExpenses.toLocaleString('pt-BR')}**, você tem **R$ ${remaining.toLocaleString('pt-BR')}** disponíveis. Posso ajudar com algo específico? 💡`;
  };

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    setMessages(prev => [...prev, { id: Date.now().toString(), role: 'user', content: text }]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), role: 'assistant', content: getResponse(text) }]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)]">
      <div className="px-5 pt-12 pb-4 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
          <Bot className="w-5 h-5 text-primary-foreground" />
        </div>
        <div>
          <h2 className="font-display font-semibold text-lg">Assistente IA</h2>
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-primary" /> Inteligência financeira
          </p>
        </div>
      </div>

      <div className="px-5 pb-3 flex gap-2 overflow-x-auto scrollbar-hide">
        {quickQuestions.map((q) => (
          <button key={q} onClick={() => sendMessage(q)}
            className="shrink-0 text-xs px-3 py-1.5 rounded-full border border-primary/30 text-primary hover:bg-primary/10 transition-colors">
            {q}
          </button>
        ))}
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 space-y-3 scrollbar-hide">
        <AnimatePresence>
          {messages.map((msg) => (
            <motion.div key={msg.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className={`flex gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.role === 'assistant' && (
                <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-1">
                  <Bot className="w-3.5 h-3.5 text-primary" />
                </div>
              )}
              <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                msg.role === 'user' ? 'gradient-primary text-primary-foreground rounded-br-md' : 'glass rounded-bl-md'
              }`}>
                {msg.content.split('**').map((part, i) =>
                  i % 2 === 1 ? <strong key={i}>{part}</strong> : <span key={i}>{part}</span>
                )}
              </div>
              {msg.role === 'user' && (
                <div className="w-7 h-7 rounded-lg bg-secondary flex items-center justify-center shrink-0 mt-1">
                  <User className="w-3.5 h-3.5 text-muted-foreground" />
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
        {isTyping && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-2 items-center">
            <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
              <Bot className="w-3.5 h-3.5 text-primary" />
            </div>
            <div className="glass rounded-2xl rounded-bl-md px-4 py-3 flex gap-1">
              <span className="w-2 h-2 bg-primary/60 rounded-full animate-pulse" />
              <span className="w-2 h-2 bg-primary/60 rounded-full animate-pulse [animation-delay:0.2s]" />
              <span className="w-2 h-2 bg-primary/60 rounded-full animate-pulse [animation-delay:0.4s]" />
            </div>
          </motion.div>
        )}
      </div>

      <div className="px-5 py-4">
        <div className="glass rounded-2xl flex items-center gap-2 px-4 py-2">
          <input value={input} onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage(input)}
            placeholder="Pergunte sobre suas finanças..."
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
          <button onClick={() => sendMessage(input)} disabled={!input.trim()}
            className="w-8 h-8 rounded-xl gradient-primary flex items-center justify-center disabled:opacity-30 transition-opacity">
            <Send className="w-4 h-4 text-primary-foreground" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatAssistant;
