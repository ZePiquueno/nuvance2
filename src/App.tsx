import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, ChevronRight, Maximize, ArrowRight, 
  Target, Users, TrendingUp, Calendar, CheckCircle, AlertCircle, 
  DollarSign, BarChart, Zap, Clock, Shield, Award, Check, X,
  MousePointerClick, Search, MessageCircle, Printer
} from 'lucide-react';

// --- ASTRUS LOGO COMPONENT ---
const AstrusLogo = ({ className = "", size = "h-24 md:h-32" }) => (
  <div className={`flex items-center justify-center select-none ${className}`}>
    <img 
      src="https://i.ibb.co/3bVZfNc/Untitled-design.png" 
      alt="Agência Astrus Logo" 
      className={`object-contain ${size}`}
      referrerPolicy="no-referrer"
    />
  </div>
);

// Icon component for DoorOpen since it's not in lucide-react default export sometimes or named differently
const DoorOpenIcon = ({ className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M13 4h3a2 2 0 0 1 2 2v14" />
    <path d="M2 20h3" />
    <path d="M13 20h9" />
    <path d="M10 12v.01" />
    <path d="M13 4.562v16.157a1 1 0 0 1-1.242.97L5 20V5.562a2 2 0 0 1 1.515-1.94l4-1A2 2 0 0 1 13 4.561Z" />
  </svg>
);

// --- SLIDE DATA ---
const slides = [
  {
    id: 'intro',
    content: (
      <div className="flex flex-col items-center justify-center h-full text-center px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-12"
        >
          <AstrusLogo size="h-32 md:h-48" />
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-2xl md:text-4xl font-light tracking-wide text-zinc-300 max-w-3xl"
        >
          Elevando sua marca ao <span className="font-semibold text-white">espaço digital</span>.
        </motion.h1>
      </div>
    ),
  },
  {
    id: 'proposal-cover',
    content: (
      <div className="flex flex-col items-center justify-center h-full text-center px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-orange-500 font-semibold tracking-widest uppercase text-sm md:text-base mb-6">Proposta Comercial</h2>
          <h1 className="text-4xl md:text-7xl font-display font-bold leading-tight mb-8">
            Estratégia de <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">Tráfego Pago</span>
          </h1>
          <div className="w-24 h-1 bg-white/10 mx-auto mb-8 rounded-full" />
          <h3 className="text-2xl md:text-3xl font-light text-white mb-2">Clínica Nuvance</h3>
          <p className="text-zinc-400 text-lg mb-8">Dr. Kevin e Dra. Jaline | Erechim/RS</p>
          <img 
            src="https://i.ibb.co/SXQPgx4m/Untitled-design-1.png" 
            alt="Clínica Nuvance Logo" 
            className="h-24 md:h-32 object-contain mx-auto opacity-90"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </div>
    ),
  },
  {
    id: 'challenge',
    content: (
      <div className="flex flex-col justify-center h-full px-12 md:px-24 max-w-7xl mx-auto w-full relative z-10">
        <motion.h2 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-4xl md:text-5xl font-display font-bold mb-12"
        >
          O Desafio de Uma <span className="text-orange-500">Clínica Nova</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-zinc-900/50 p-8 rounded-3xl border border-green-500/20"
          >
            <h3 className="text-2xl font-semibold mb-6 flex items-center gap-3 text-green-400">
              <CheckCircle className="w-6 h-6" /> Vocês têm:
            </h3>
            <ul className="space-y-4 text-lg text-zinc-300">
              <li className="flex items-start gap-3"><div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2.5"/> 11 anos de experiência</li>
              <li className="flex items-start gap-3"><div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2.5"/> Clínica de alto padrão pronta</li>
              <li className="flex items-start gap-3"><div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2.5"/> Expertise em procedimentos complexos</li>
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-zinc-900/50 p-8 rounded-3xl border border-red-500/20"
          >
            <h3 className="text-2xl font-semibold mb-6 flex items-center gap-3 text-red-400">
              <AlertCircle className="w-6 h-6" /> Mas...
            </h3>
            <ul className="space-y-4 text-lg text-zinc-300">
              <li className="flex items-start gap-3"><div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2.5"/> Presença digital inicial (3k seguidores)</li>
              <li className="flex items-start gap-3"><div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2.5"/> Dependência de indicações (lentas)</li>
              <li className="flex items-start gap-3"><div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2.5"/> Concorrência moderada/alta em Erechim</li>
              <li className="flex items-start gap-3"><div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2.5"/> Agenda com muito espaço disponível</li>
            </ul>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-12 text-center"
        >
          <p className="text-2xl md:text-3xl font-light text-white">
            A pergunta: <span className="font-semibold text-orange-500">Como preencher a agenda de forma previsível?</span>
          </p>
        </motion.div>
      </div>
    ),
  },
  {
    id: 'system',
    content: (
      <div className="flex flex-col justify-center h-full px-12 md:px-24 max-w-7xl mx-auto w-full relative z-10">
        <motion.div className="mb-12 text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Sistema Previsível de Atração</h2>
          <p className="text-xl text-zinc-400">Vamos criar um fluxo constante de leads qualificados através de tráfego pago</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-orange-500/0 via-orange-500/30 to-orange-500/0 -translate-y-1/2 z-0" />

          {[
            { 
              icon: Target, 
              title: "Atração Diária", 
              desc: "Campanhas estratégicas atraindo pacientes classe A interessados nos seus procedimentos" 
            },
            { 
              icon: MousePointerClick, 
              title: "Conversão Estruturada", 
              desc: "Leads qualificados → Consultas agendadas → Cirurgias fechadas" 
            },
            { 
              icon: TrendingUp, 
              title: "Resultado", 
              desc: "Agenda previsível, faturamento consistente, clínica posicionada como referência" 
            }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + idx * 0.2 }}
              className="relative z-10 bg-zinc-900 p-8 rounded-3xl border border-white/10 text-center hover:border-orange-500/50 transition-colors"
            >
              <div className="w-16 h-16 mx-auto bg-orange-500/10 rounded-2xl flex items-center justify-center mb-6 text-orange-500">
                <item.icon className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
              <p className="text-zinc-400 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'mix',
    content: (
      <div className="flex flex-col justify-center h-full px-12 md:px-24 max-w-7xl mx-auto w-full relative z-10">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-12 text-center">Mix Estratégico de Procedimentos</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* High Ticket */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-gradient-to-br from-orange-900/20 to-zinc-900 p-8 rounded-3xl border border-orange-500/30"
          >
            <div className="flex items-center gap-3 mb-6">
              <Award className="w-8 h-8 text-orange-500" />
              <h3 className="text-2xl font-bold text-orange-500">FOCO PRINCIPAL (Alto Ticket)</h3>
            </div>
            
            <div className="space-y-6">
              <div className="bg-black/20 p-6 rounded-2xl">
                <h4 className="text-xl font-semibold mb-2 text-white">Contorno Corporal</h4>
                <p className="text-zinc-400 mb-1"><span className="text-zinc-200">Ticket:</span> R$ 25k - 40k+</p>
                <p className="text-zinc-400"><span className="text-zinc-200">Público:</span> Pós-emagrecimento, pós-parto</p>
              </div>
              
              <div className="bg-black/20 p-6 rounded-2xl">
                <h4 className="text-xl font-semibold mb-2 text-white">Cirurgia Mamária</h4>
                <p className="text-zinc-400 mb-1"><span className="text-zinc-200">Ticket:</span> R$ 18k - 30k+</p>
                <p className="text-zinc-400"><span className="text-zinc-200">Público:</span> Mulheres 25-50 anos, classe A</p>
              </div>
            </div>
          </motion.div>

          {/* Entry Ticket */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-zinc-900/50 p-8 rounded-3xl border border-white/10 flex flex-col justify-center"
          >
            <div className="flex items-center gap-3 mb-6">
              <DoorOpenIcon className="w-8 h-8 text-zinc-400" />
              <h3 className="text-2xl font-bold text-zinc-200">PORTA DE ENTRADA (Ticket Médio)</h3>
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-white/5 pb-3">
                <span className="text-lg">Blefaroplastia</span>
                <span className="font-mono text-orange-400">R$ 8.000</span>
              </div>
              <div className="flex justify-between items-center border-b border-white/5 pb-3">
                <span className="text-lg">Ninfoplastia</span>
                <span className="font-mono text-orange-400">R$ 6.000</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    ),
  },
  {
    id: 'target',
    content: (
      <div className="flex flex-col justify-center h-full px-12 md:px-24 max-w-7xl mx-auto w-full relative z-10">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">Quem Vamos Atrair</h2>
        <p className="text-xl text-orange-400 mb-12">Perfil: Mulheres Classe A - Erechim e Região</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-zinc-900 p-8 rounded-3xl border border-white/10"
          >
            <Users className="w-10 h-10 text-zinc-500 mb-6" />
            <h3 className="text-xl font-bold mb-4">Demográfico</h3>
            <ul className="space-y-3 text-zinc-400">
              <li>30-55 anos</li>
              <li>Renda familiar: R$ 15k+/mês</li>
              <li>Profissionais liberais, empresárias</li>
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-zinc-900 p-8 rounded-3xl border border-white/10"
          >
            <Target className="w-10 h-10 text-orange-500 mb-6" />
            <h3 className="text-xl font-bold mb-4">Motivações</h3>
            <ul className="space-y-3 text-zinc-400">
              <li>Insatisfação pós-gravidez/emagrecimento</li>
              <li>Rejuvenescimento facial</li>
              <li>Correção íntima (autoestima)</li>
              <li>Valorizam resultados naturais</li>
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-zinc-900 p-8 rounded-3xl border border-white/10"
          >
            <AlertCircle className="w-10 h-10 text-red-400 mb-6" />
            <h3 className="text-xl font-bold mb-4">Dores</h3>
            <ul className="space-y-3 text-zinc-400">
              <li>Medo de resultados artificiais</li>
              <li>Insegurança com procedimentos</li>
              <li>Falta de referências confiáveis na região</li>
            </ul>
            <div className="mt-6 pt-4 border-t border-white/10 text-green-400 font-semibold">
              Vocês resolvem todas essas dores.
            </div>
          </motion.div>
        </div>
      </div>
    ),
  },
  {
    id: 'why-now',
    content: (
      <div className="flex flex-col justify-center h-full px-12 md:px-24 max-w-7xl mx-auto w-full relative z-10">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-12">Por Que Começar o Quanto Antes?</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
          {[
            { title: "Agenda preenchida rapidamente", desc: "Quanto antes começarmos, antes vocês terão fluxo constante de consultas" },
            { title: "Base de leads construída", desc: "Pacientes conhecendo a Nuvance, gerando interesse e desejo" },
            { title: "Otimização contínua", desc: "Tempo para testar campanhas, validar públicos, ajustar mensagens" },
            { title: "Vantagem competitiva", desc: "Ocupar espaço digital antes da concorrência reagir" },
            { title: "Previsibilidade", desc: "Construir agenda sustentável desde o início" }
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="flex gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-orange-500/20 flex-shrink-0 flex items-center justify-center text-orange-500 font-bold">
                {idx + 1}
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-zinc-400">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-12 p-6 bg-orange-500/10 rounded-2xl border border-orange-500/20 text-center text-xl text-orange-200"
        >
          Quanto antes começarmos, mais rápido os resultados aparecem.
        </motion.div>
      </div>
    ),
  },
  {
    id: 'scenarios',
    content: (
      <div className="flex flex-col justify-center h-full px-12 md:px-24 max-w-7xl mx-auto w-full relative z-10">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">3 Cenários Realistas</h2>
        <div className="flex gap-6 text-sm text-zinc-400 mb-8">
          <span>• CPL R$ 100-150</span>
          <span>• 40% agendam</span>
          <span>• 30% fecham</span>
          <span>• Ticket médio: R$ 18k</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-zinc-400">
                <th className="p-4 font-medium">Cenário</th>
                <th className="p-4 font-medium">Investimento</th>
                <th className="p-4 font-medium">Leads/mês</th>
                <th className="p-4 font-medium">Cirurgias</th>
                <th className="p-4 font-medium">Faturamento</th>
                <th className="p-4 font-medium">ROI</th>
              </tr>
            </thead>
            <tbody className="text-lg">
              <tr className="border-b border-white/5">
                <td className="p-4 text-zinc-300">Conservador</td>
                <td className="p-4 text-zinc-300">R$ 2.000</td>
                <td className="p-4 text-zinc-300">16-20</td>
                <td className="p-4 text-zinc-300">2-3</td>
                <td className="p-4 text-zinc-300">R$ 36k - 54k</td>
                <td className="p-4 text-zinc-300">18x - 27x</td>
              </tr>
              <tr className="bg-orange-500/10 border-b border-orange-500/20">
                <td className="p-4 font-bold text-orange-400">Moderado (Rec.)</td>
                <td className="p-4 font-bold text-orange-400">R$ 3.000</td>
                <td className="p-4 font-bold text-orange-400">25-30</td>
                <td className="p-4 font-bold text-orange-400">3-4</td>
                <td className="p-4 font-bold text-orange-400">R$ 54k - 72k</td>
                <td className="p-4 font-bold text-orange-400">18x - 24x</td>
              </tr>
              <tr className="border-b border-white/5">
                <td className="p-4 text-zinc-300">Agressivo</td>
                <td className="p-4 text-zinc-300">R$ 5.000</td>
                <td className="p-4 text-zinc-300">40-50</td>
                <td className="p-4 text-zinc-300">5-6</td>
                <td className="p-4 text-zinc-300">R$ 90k - 108k</td>
                <td className="p-4 text-zinc-300">18x - 22x</td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <p className="mt-8 text-center text-zinc-400">
          Recomendação: <span className="text-orange-400 font-semibold">Cenário Moderado (R$ 3k)</span> para construção consistente.
        </p>
      </div>
    ),
  },
  {
    id: 'how',
    content: (
      <div className="flex flex-col justify-center h-full px-12 md:px-24 max-w-7xl mx-auto w-full relative z-10">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-12">Como Fazemos Acontecer</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { title: "ESTRATÉGIA", desc: "Análise de público classe A, personas, jornada do paciente, planejamento por procedimento" },
            { title: "ATRAÇÃO", desc: "Criativos de alto padrão, copy sofisticada, segmentações precisas, testes A/B constantes" },
            { title: "CONVERSÃO", desc: "Formulários qualificadores, WhatsApp estruturado, nutrição de leads, remarketing" },
            { title: "OTIMIZAÇÃO", desc: "Análise semanal, ajustes em tempo real, reports transparentes, reuniões mensais" }
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-zinc-900/50 p-8 rounded-2xl border-l-4 border-orange-500"
            >
              <h3 className="text-xl font-bold mb-3 tracking-wide">{item.title}</h3>
              <p className="text-zinc-400">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'why-us',
    content: (
      <div className="flex flex-col justify-center h-full px-12 md:px-24 max-w-7xl mx-auto w-full relative z-10">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-12">Por Que Trabalhar Conosco?</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-zinc-900 p-6 rounded-2xl border border-white/5">
            <h3 className="text-lg font-bold text-orange-400 mb-2">Experiência em Tráfego B2C Premium</h3>
            <p className="text-zinc-400 text-sm">Mais de 5 anos atuando com tráfego pago, +100 clientes atendidos e mais de R$ 1 milhão operado em campanhas. Sabemos o que funciona.</p>
          </div>
          <div className="bg-zinc-900 p-6 rounded-2xl border border-white/5">
            <h3 className="text-lg font-bold text-orange-400 mb-2">Transparência Total</h3>
            <p className="text-zinc-400 text-sm">Acesso a todos os dados, métricas reais, login compartilhado. Sem caixa preta.</p>
          </div>
          <div className="bg-zinc-900 p-6 rounded-2xl border border-white/5">
            <h3 className="text-lg font-bold text-orange-400 mb-2">Primeiro Tráfego de Vocês?</h3>
            <p className="text-zinc-400 text-sm">Por isso vamos com projeções conservadoras, muita comunicação e paciência para construir resultados sólidos.</p>
          </div>
          <div className="bg-zinc-900 p-6 rounded-2xl border border-white/5">
            <h3 className="text-lg font-bold text-orange-400 mb-2">Suporte Próximo</h3>
            <p className="text-zinc-400 text-sm">Reports semanais + reunião mensal + WhatsApp direto com o gestor.</p>
          </div>
          <div className="bg-zinc-900 p-6 rounded-2xl border border-white/5 md:col-span-2">
            <h3 className="text-lg font-bold text-orange-400 mb-2">Foco em ROI</h3>
            <p className="text-zinc-400 text-sm">Não vendemos métricas de vaidade. Vendemos cirurgias fechadas e agenda preenchida.</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'comparison',
    content: (
      <div className="flex flex-col justify-center h-full px-12 md:px-24 max-w-7xl mx-auto w-full relative z-10">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-12 text-center">Com ou Sem Estratégia Digital?</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-zinc-900/30 p-8 rounded-3xl border border-zinc-800"
          >
            <h3 className="text-2xl font-bold mb-6 text-zinc-500">Sem Tráfego Pago</h3>
            <ul className="space-y-4 text-zinc-400">
              <li className="flex gap-3"><X className="w-5 h-5 text-zinc-600"/> Dependência total de indicações</li>
              <li className="flex gap-3"><X className="w-5 h-5 text-zinc-600"/> 1-2 cirurgias/mês (imprevisível)</li>
              <li className="flex gap-3"><X className="w-5 h-5 text-zinc-600"/> Faturamento: R$ 18k - 36k/mês</li>
              <li className="flex gap-3"><X className="w-5 h-5 text-zinc-600"/> Agenda com buracos</li>
              <li className="flex gap-3"><X className="w-5 h-5 text-zinc-600"/> Concorrência captura seu público</li>
            </ul>
            <div className="mt-8 pt-6 border-t border-zinc-800 text-zinc-500 font-semibold">
              Resultado: Clínica subutilizada, potencial desperdiçado
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-b from-orange-900/20 to-zinc-900 p-8 rounded-3xl border border-orange-500/30"
          >
            <h3 className="text-2xl font-bold mb-6 text-orange-500">Com Tráfego Pago</h3>
            <ul className="space-y-4 text-white">
              <li className="flex gap-3"><Check className="w-5 h-5 text-orange-500"/> Fluxo previsível de pacientes</li>
              <li className="flex gap-3"><Check className="w-5 h-5 text-orange-500"/> 3-4 cirurgias/mês (consistente)</li>
              <li className="flex gap-3"><Check className="w-5 h-5 text-orange-500"/> Faturamento: R$ 54k - 72k/mês</li>
              <li className="flex gap-3"><Check className="w-5 h-5 text-orange-500"/> Agenda otimizada</li>
              <li className="flex gap-3"><Check className="w-5 h-5 text-orange-500"/> Vocês liderando o mercado local</li>
            </ul>
            <div className="mt-8 pt-6 border-t border-orange-500/20 text-orange-400 font-semibold">
              Resultado: Clínica operando no potencial máximo
            </div>
          </motion.div>
        </div>
        <p className="text-center mt-8 text-zinc-400 italic">Tráfego pago não é custo. É alavanca de crescimento.</p>
      </div>
    ),
  },
  {
    id: 'need-to-know',
    content: (
      <div className="flex flex-col justify-center h-full px-12 md:px-24 max-w-7xl mx-auto w-full relative z-10">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-12">O Que Vocês Precisam Saber</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { title: "Período de Maturação", desc: "Primeiros 30-60 dias = estruturação e otimização. É o tempo necessário para validar públicos, criativos e mensagens. Resultados se consolidam do 2º mês em diante." },
            { title: "Ciclo de Decisão", desc: "Cirurgia plástica tem ciclo de decisão mais longo (30-90 dias). Nem todo lead converte imediatamente, por isso nutrição e follow-up são fundamentais." },
            { title: "Velocidade de Resposta Importa", desc: "Leads precisam ser respondidos em até 5 minutos. Esse é um dos fatores mais críticos para conversão." },
            { title: "Conteúdo é Combustível", desc: "Quanto mais depoimentos, antes/depois e conteúdo de autoridade vocês tiverem, melhor será a performance das campanhas." }
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="flex gap-4"
            >
              <div className="w-1.5 h-full bg-orange-500 rounded-full flex-shrink-0" />
              <div>
                <h3 className="text-xl font-bold mb-2 text-white">{item.title}</h3>
                <p className="text-zinc-400 leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'promise',
    content: (
      <div className="flex flex-col justify-center h-full px-12 md:px-24 max-w-7xl mx-auto w-full relative z-10">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-12">Nossa Promessa</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { icon: Search, title: "Transparência Absoluta", desc: "Login compartilhado do Gerenciador de Anúncios. Vocês veem tudo em tempo real." },
            { icon: MessageCircle, title: "Comunicação Constante", desc: "Reports semanais detalhados + reunião mensal estratégica + WhatsApp direto." },
            { icon: Shield, title: "Contrato Justo", desc: "6 meses para construir resultados sólidos. Primeira vez em tráfego precisa de tempo para testar, otimizar e escalar." },
            { icon: Target, title: "Foco em Resultado Real", desc: "Medimos consultas agendadas e cirurgias fechadas, não curtidas ou impressões." }
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-zinc-900 p-8 rounded-3xl border border-white/10 hover:bg-zinc-800 transition-colors"
            >
              <item.icon className="w-10 h-10 text-orange-500 mb-6" />
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-zinc-400">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'timeline',
    content: (
      <div className="flex flex-col justify-center h-full px-12 md:px-24 max-w-7xl mx-auto w-full relative z-10">
        <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Como Começamos?</h2>
        
        <div className="space-y-3 relative">
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-white/10" />
          
          {[
            { time: "HOJE", title: "Decisão", desc: "Escolher cenário + plano de trabalho" },
            { time: "3 DIAS", title: "Onboarding", desc: "Assinatura de contrato + briefing completo + acesso às contas" },
            { time: "7 DIAS", title: "Estruturação", desc: "Criação de criativos profissionais + configuração de campanhas + otimizações iniciais" },
            { time: "9 DIAS", title: "Lançamento", desc: "Campanhas no ar + primeiros leads chegando + ajustes baseados em dados" },
            { time: "A PARTIR DE 15 DIAS", title: "Otimização e Escala", desc: "Análise de performance + escala do que funciona + crescimento consistente" }
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="flex gap-4 items-start relative"
            >
              <div className="w-9 h-9 rounded-full bg-zinc-900 border border-orange-500 flex items-center justify-center z-10 flex-shrink-0 mt-1">
                <div className="w-3 h-3 bg-orange-500 rounded-full" />
              </div>
              <div className="bg-zinc-900/50 p-3 rounded-xl border border-white/5 flex-1">
                <span className="text-orange-500 text-xs font-bold tracking-wider">{item.time}</span>
                <h3 className="text-lg font-bold mt-0.5 mb-1">{item.title}</h3>
                <p className="text-zinc-400 text-sm">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'pricing',
    content: (
      <div className="flex flex-col justify-center h-full px-12 md:px-24 max-w-7xl mx-auto w-full relative z-10 py-4">
        <h2 className="text-3xl md:text-4xl font-display font-bold mb-6 text-center">Valores e Retorno</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="bg-gradient-to-b from-orange-900/20 to-zinc-900 p-5 rounded-2xl border border-orange-500/40 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-orange-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-bl-lg">RECOMENDADO</div>
            <h3 className="text-lg font-bold mb-1">PLANO 1 - COMPLETO</h3>
            <div className="text-2xl font-bold text-orange-500 mb-3">R$ 2.000<span className="text-sm text-zinc-400 font-normal">/mês</span></div>
            <ul className="space-y-1.5 text-zinc-300 text-xs">
              <li className="flex gap-2"><Check className="w-3 h-3 text-orange-500 flex-shrink-0"/> Gestão Meta Ads</li>
              <li className="flex gap-2"><Check className="w-3 h-3 text-orange-500 flex-shrink-0"/> Criação de Copy para anúncios</li>
              <li className="flex gap-2"><Check className="w-3 h-3 text-orange-500 flex-shrink-0"/> Edição de Criativos</li>
              <li className="flex gap-2"><Check className="w-3 h-3 text-orange-500 flex-shrink-0"/> Relatórios personalizados</li>
              <li className="flex gap-2"><Check className="w-3 h-3 text-orange-500 flex-shrink-0"/> Reports semanais no WhatsApp</li>
              <li className="flex gap-2"><Check className="w-3 h-3 text-orange-500 flex-shrink-0"/> 1 Reunião estratégica mensal</li>
              <li className="flex gap-2"><Check className="w-3 h-3 text-orange-500 flex-shrink-0"/> Google Meu Negócio (criação/otimização)</li>
            </ul>
          </div>
          
          <div className="bg-zinc-900/50 p-5 rounded-2xl border border-white/10">
            <h3 className="text-lg font-bold mb-1">PLANO 2 - ESSENCIAL</h3>
            <div className="text-2xl font-bold text-white mb-3">R$ 1.500<span className="text-sm text-zinc-400 font-normal">/mês</span></div>
            <ul className="space-y-1.5 text-zinc-400 text-xs">
              <li className="flex gap-2"><Check className="w-3 h-3 flex-shrink-0"/> Gestão Meta Ads</li>
              <li className="flex gap-2"><Check className="w-3 h-3 flex-shrink-0"/> Criação de Copy para anúncios</li>
              <li className="flex gap-2"><Check className="w-3 h-3 flex-shrink-0"/> Edição de Criativos</li>
              <li className="flex gap-2"><Check className="w-3 h-3 flex-shrink-0"/> Relatórios personalizados</li>
              <li className="flex gap-2"><Check className="w-3 h-3 flex-shrink-0"/> Reports semanais no WhatsApp</li>
              <li className="flex gap-2"><Check className="w-3 h-3 flex-shrink-0"/> 1 Reunião estratégica mensal</li>
            </ul>
          </div>
        </div>

        <div className="bg-zinc-900 p-4 rounded-xl border border-white/10 mb-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="text-zinc-400 border-b border-white/10">
                <th className="pb-2">Cenário</th>
                <th className="pb-2">Tráfego</th>
                <th className="pb-2">Plano 1</th>
                <th className="pb-2">Total/mês</th>
                <th className="pb-2">Faturamento</th>
                <th className="pb-2">ROI</th>
                <th className="pb-2">Lucro</th>
              </tr>
            </thead>
            <tbody className="text-zinc-300">
              <tr className="border-b border-white/5">
                <td className="py-2">Conservador</td>
                <td className="py-2">R$ 2k</td>
                <td className="py-2">R$ 2k</td>
                <td className="py-2">R$ 4k</td>
                <td className="py-2">R$ 36k-54k</td>
                <td className="py-2">9x-13.5x</td>
                <td className="py-2">R$ 32k-50k</td>
              </tr>
              <tr className="text-orange-400 font-bold bg-orange-500/10">
                <td className="py-2">Moderado</td>
                <td className="py-2">R$ 3k</td>
                <td className="py-2">R$ 2k</td>
                <td className="py-2">R$ 5k</td>
                <td className="py-2">R$ 54k-72k</td>
                <td className="py-2">11x-14x</td>
                <td className="py-2">R$ 49k-67k</td>
              </tr>
              <tr>
                <td className="py-2">Agressivo</td>
                <td className="py-2">R$ 5k</td>
                <td className="py-2">R$ 2k</td>
                <td className="py-2">R$ 7k</td>
                <td className="py-2">R$ 90k-108k</td>
                <td className="py-2">13x-15x</td>
                <td className="py-2">R$ 83k-101k</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="text-center bg-gradient-to-r from-orange-600 to-amber-500 p-4 rounded-xl text-white shadow-lg shadow-orange-500/20">
          <p className="text-base font-bold mb-0.5">Investindo R$ 5.000, vocês faturam R$ 54k - 72k</p>
          <p className="text-xs opacity-90">Lucro líquido projetado: R$ 49k - 67k/mês</p>
        </div>
      </div>
    ),
  }
];

// --- ANIMATION VARIANTS ---
const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 1000 : -1000,
    opacity: 0,
    scale: 0.95,
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? 1000 : -1000,
    opacity: 0,
    scale: 0.95,
  }),
};

export default function App() {
  const [[page, direction], setPage] = useState([0, 0]);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isPrintMode, setIsPrintMode] = useState(false);

  const slideIndex = Math.abs(page % slides.length);

  const paginate = useCallback((newDirection: number) => {
    setPage([page + newDirection, newDirection]);
  }, [page]);

  useEffect(() => {
    if (isPrintMode) {
      // Wait for animations to settle then print
      const timer = setTimeout(() => {
        window.print();
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [isPrintMode]);

  useEffect(() => {
    const handleAfterPrint = () => {
      setIsPrintMode(false);
    };
    window.addEventListener("afterprint", handleAfterPrint);
    return () => window.removeEventListener("afterprint", handleAfterPrint);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        if (slideIndex < slides.length - 1) paginate(1);
      } else if (e.key === 'ArrowLeft') {
        if (slideIndex > 0) paginate(-1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [paginate, slideIndex]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  if (isPrintMode) {
    return (
      <div className="bg-[#0a0a0a] min-h-screen w-full text-zinc-50">
        <style>{`
          @media print {
            @page { size: landscape; margin: 0; }
            body { -webkit-print-color-adjust: exact; print-color-adjust: exact; background-color: #0a0a0a !important; }
            .no-print { display: none !important; }
          }
        `}</style>
        
        <div className="fixed top-6 right-6 z-50 flex items-center gap-4 no-print">
          <div className="bg-zinc-800/90 backdrop-blur px-4 py-2 rounded-full text-sm font-medium text-zinc-300 border border-white/10">
            🖨️ Gerando PDF...
          </div>
          <button 
            onClick={() => setIsPrintMode(false)}
            className="bg-zinc-100 text-zinc-900 px-6 py-2 rounded-full font-bold hover:bg-white transition-colors"
          >
            Voltar
          </button>
        </div>

        <div className="flex flex-col">
          {slides.map((slide, idx) => (
            <div key={idx} className="w-[100vw] h-[100vh] overflow-hidden relative flex items-center justify-center bg-[#0a0a0a] border-b border-white/5 print:border-none" style={{ pageBreakAfter: 'always' }}>
              <div className="w-full h-full relative">
                {slide.content}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-screen h-screen bg-[#0a0a0a] text-zinc-50 overflow-hidden font-sans selection:bg-orange-500/30">
      
      {/* GLOBAL BACKGROUND GLOWS (Matches the logo's lighting) */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-orange-600/10 blur-[120px] rounded-full pointer-events-none z-0" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-amber-500/5 blur-[120px] rounded-full pointer-events-none z-0" />

      {/* SLIDE CONTAINER */}
      <div className="relative w-full h-full flex items-center justify-center z-10">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={page}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: 'spring', stiffness: 300, damping: 30 },
              opacity: { duration: 0.3 },
              scale: { duration: 0.4 }
            }}
            className="absolute inset-0 w-full h-full"
          >
            {slides[slideIndex].content}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* UI CONTROLS */}
      <div className="absolute bottom-0 left-0 right-0 p-6 flex items-center justify-between z-50 pointer-events-none">
        
        {/* Progress Indicator */}
        <div className="flex gap-2 pointer-events-auto">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                const dir = idx > slideIndex ? 1 : -1;
                setPage([idx, dir]);
              }}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === slideIndex ? 'w-8 bg-gradient-to-r from-orange-500 to-amber-400' : 'w-2 bg-white/20 hover:bg-white/40'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Navigation & Tools */}
        <div className="flex items-center gap-4 pointer-events-auto">
          <div className="flex items-center gap-2 bg-zinc-900/80 backdrop-blur-md p-1.5 rounded-full border border-white/10">
            <button
              onClick={() => slideIndex > 0 && paginate(-1)}
              disabled={slideIndex === 0}
              className="p-2 rounded-full hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-xs font-mono text-zinc-400 px-2">
              {slideIndex + 1} / {slides.length}
            </span>
            <button
              onClick={() => slideIndex < slides.length - 1 && paginate(1)}
              disabled={slideIndex === slides.length - 1}
              className="p-2 rounded-full hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
              aria-label="Next slide"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <button
            onClick={toggleFullscreen}
            className="p-3 rounded-full bg-zinc-900/80 backdrop-blur-md border border-white/10 hover:bg-white/10 transition-colors"
            aria-label="Toggle fullscreen"
          >
            <Maximize className="w-5 h-5" />
          </button>

          <button
            onClick={() => setIsPrintMode(true)}
            className="p-3 rounded-full bg-zinc-900/80 backdrop-blur-md border border-white/10 hover:bg-white/10 transition-colors"
            aria-label="Print to PDF"
            title="Gerar PDF"
          >
            <Printer className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
