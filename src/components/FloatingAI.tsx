import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, Send, X, Bot, Sparkles, Phone } from "lucide-react";

interface Message {
  id: string;
  sender: "bot" | "user";
  text: string;
  timestamp: Date;
  whatsappLink?: string;
  whatsappLabel?: string;
}

export function FloatingAI() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputVal, setInputVal] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [step, setStep] = useState<"greet" | "case" | "chat">("greet");
  const [userName, setUserName] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Inicializar o chat com uma mensagem de boas-vindas acolhedora
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          id: "welcome",
          sender: "bot",
          text: "Seja muito bem-vindo ao **Freitas e Souza Advogados**. Sou o **F&S AI**, seu assistente jurídico virtual. Para darmos início ao atendimento, com quem tenho a honra de falar?",
          timestamp: new Date()
        }
      ]);
    }
  }, [messages.length]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const centralNumber = "5583981708135";

  // Mapeamento de Especialidades para Advogados do Escritório
  const specialtyTriage = (specialtyKey: string, customName?: string) => {
    setIsTyping(true);
    const activeName = customName || userName || "prezado(a)";

    setTimeout(() => {
      let botResponse = "";
      let waLink = "";
      let waLabel = "";

      switch (specialtyKey) {
        case "imobiliario":
          botResponse = `Compreendo perfeitamente, prezado(a) **${activeName}**. Demandas de **Direito Imobiliário** de alto padrão, incorporações e transações seguras são coordenadas pela nossa especialista, **Dra. Tereza Freitas (OAB/PB: 25.320)**. Sob profundo rigor técnico, ela desenhará a melhor estratégia para proteger seu patrimônio. Deseja iniciar uma conversa direta com ela no WhatsApp?`;
          waLink = `https://wa.me/${centralNumber}?text=${encodeURIComponent(`Olá, Dra. Tereza Freitas. Gostaria de agendar uma consulta estratégica sobre Direito Imobiliário com suporte da F&S AI.`)}`;
          waLabel = "Falar com Dra. Tereza Freitas";
          break;
        case "regularizacao":
          botResponse = `Entendo a sua necessidade, prezado(a) **${activeName}**. A **Regularização de Imóveis** urbanos ou rurais, escrituras e usucapião requer ampla experiência cartorária. A **Dra. Tereza Freitas (OAB/PB: 25.320)** lidera nossa divisão de regularizações, garantindo a conformidade total da sua posse. Vamos conversar diretamente no WhatsApp para analisar seu caso?`;
          waLink = `https://wa.me/${centralNumber}?text=${encodeURIComponent(`Olá, Dra. Tereza Freitas. Preciso de suporte especializado em Regularização de Imóveis.`)}`;
          waLabel = "Falar com Dra. Tereza Freitas";
          break;
        case "sucessorio":
          botResponse = `Compreendo a sensibilidade do tema, prezado(a) **${activeName}**. O **Planejamento Sucessório** inteligente e a blindagem patrimonial familiar são geridos conjuntamente pelas nossas sócias, **Dra. Tereza Freitas (OAB/PB: 25.320)** e **Dra. Gisely Sousa (OAB/PB: 28.450)**. Queremos garantir a harmonia e a preservação do seu patrimônio. Deseja agendar um atendimento WhatsApp?`;
          waLink = `https://wa.me/${centralNumber}?text=${encodeURIComponent(`Olá. Gostaria de agendar uma consulta sobre Planejamento Sucessório / Proteção Patrimonial.`)}`;
          waLabel = "Falar com Freitas & Souza";
          break;
        case "empresarial":
          botResponse = `Entendido, prezado(a) **${activeName}**. Suas demandas de **Direito Empresarial**, estruturação societária e constituição de holdings serão conduzidas pela nossa sócia, **Dra. Gisely Sousa (OAB/PB: 28.450)**. Ela desenhará soluções preventivas corporativas focadas em resultados consistentes. Deseja iniciar um contato direto no WhatsApp?`;
          waLink = `https://wa.me/${centralNumber}?text=${encodeURIComponent(`Olá, Dra. Gisely Sousa. Gostaria de suporte sobre demandas societárias / Direito Empresarial.`)}`;
          waLabel = "Falar com Dra. Gisely Sousa";
          break;
        case "contratos":
          botResponse = `Compreendido, prezado(a) **${activeName}**. A análise minuciosa, elaboração ou revisão judicial de **Contratos de Alto Padrão** e comerciais complexos é coordenada pela nossa sócia, **Dra. Gisely Sousa (OAB/PB: 28.450)**, com foco em neutralizar riscos e blindar seu negócio. Deseja contatá-la via WhatsApp agora?`;
          waLink = `https://wa.me/${centralNumber}?text=${encodeURIComponent(`Olá, Dra. Gisely Sousa. Gostaria de uma análise estratégica em Contratos comerciais / imobiliários.`)}`;
          waLabel = "Falar com Dra. Gisely Sousa";
          break;
        case "inventario":
          botResponse = `Compreendo a urgência e o momento, prezado(a) **${activeName}**. A condução de **Inventários céleres** (judiciais ou em cartório) e partilhas é feita sob máximo sigilo pela **Dra. Tereza Freitas (OAB/PB: 25.320)**, buscando sempre transparência, assertividade e economia fiscal. Deseja iniciar um contato direto no WhatsApp para agendamento?`;
          waLink = `https://wa.me/${centralNumber}?text=${encodeURIComponent(`Olá, Dra. Tereza Freitas. Gostaria de agendar um atendimento sigiloso sobre Inventários e Partilha de bens.`)}`;
          waLabel = "Falar com Dra. Tereza Freitas";
          break;
        default:
          botResponse = `Compreendo, prezado(a) **${activeName}**. Atuamos de forma boutique focando com excelência em Direito Imobiliário, Sucessório e Empresarial. Qual das áreas melhor atende à sua necessidade jurídica atual?`;
          break;
      }

      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          sender: "bot",
          text: botResponse,
          timestamp: new Date(),
          whatsappLink: waLink || undefined,
          whatsappLabel: waLabel || undefined
        }
      ]);
    }, 1000);
  };

  // Motor de palavras-chave NLP Conversacional
  const processInputText = (text: string) => {
    const query = text.toLowerCase();
    const activeName = userName || "prezado(a)";

    if (query.includes("imobiliario") || query.includes("imobiliário") || query.includes("imovel") || query.includes("imóvel") || query.includes("compra") || query.includes("venda") || query.includes("terreno") || query.includes("construtora") || query.includes("aluguel") || query.includes("locação") || query.includes("locacao")) {
      specialtyTriage("imobiliario", activeName);
    } else if (query.includes("regularizar") || query.includes("regularizacao") || query.includes("regularização") || query.includes("usucapiao") || query.includes("usucapião") || query.includes("escritura") || query.includes("registro") || query.includes("posse") || query.includes("adjudicação") || query.includes("adjudicacao")) {
      specialtyTriage("regularizacao", activeName);
    } else if (query.includes("sucessorio") || query.includes("sucessório") || query.includes("planejamento") || query.includes("holding") || query.includes("patrimonio") || query.includes("patrimônio") || query.includes("herança") || query.includes("heranca") || query.includes("sucessão") || query.includes("sucessao") || query.includes("testamento")) {
      specialtyTriage("sucessorio", activeName);
    } else if (query.includes("empresa") || query.includes("empresarial") || query.includes("societario") || query.includes("societário") || query.includes("sociedade") || query.includes("fusao") || query.includes("fusão") || query.includes("crescimento") || query.includes("blindagem")) {
      specialtyTriage("empresarial", activeName);
    } else if (query.includes("contrato") || query.includes("contratos") || query.includes("distrato") || query.includes("revisão") || query.includes("revisao") || query.includes("cláusula") || query.includes("analise") || query.includes("análise")) {
      specialtyTriage("contratos", activeName);
    } else if (query.includes("inventario") || query.includes("inventário") || query.includes("partilha") || query.includes("bens") || query.includes("falecimento") || query.includes("obito") || query.includes("óbito") || query.includes("morte")) {
      specialtyTriage("inventario", activeName);
    } else if (query.includes("endereco") || query.includes("endereço") || query.includes("onde") || query.includes("localizacao") || query.includes("localização") || query.includes("fica") || query.includes("joao pessoa") || query.includes("joão pessoa") || query.includes("pb")) {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        setMessages((prev) => [
          ...prev,
          {
            id: Math.random().toString(),
            sender: "bot",
            text: `Nossa sede está localizada na **Avenida Pombal, nº 1504, Manaíra, João Pessoa/PB**. Teremos a honra de recebê-lo(a) para uma consulta. Deseja abrir a rota no Google Maps?`,
            timestamp: new Date(),
            whatsappLink: "https://maps.google.com/?q=Avenida+Pombal+1504+Manaira+Joao+Pessoa",
            whatsappLabel: "Abrir Google Maps"
          }
        ]);
      }, 1000);
    } else if (query.includes("ola") || query.includes("olá") || query.includes("oi") || query.includes("bom dia") || query.includes("boa tarde") || query.includes("boa noite") || query.includes("tudo bem")) {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        setMessages((prev) => [
          ...prev,
          {
            id: Math.random().toString(),
            sender: "bot",
            text: `Olá, prezado(a) **${activeName}**. Estou à disposição para triar seu caso com rigor ético. Qual das especialidades abaixo mais se assemelha ao seu cenário jurídico atual?`,
            timestamp: new Date()
          }
        ]);
      }, 1000);
    } else {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        setMessages((prev) => [
          ...prev,
          {
            id: Math.random().toString(),
            sender: "bot",
            text: `Compreendo, prezado(a) **${activeName}**. Para direcionar seu caso ao especialista de nossa banca, por favor selecione a área abaixo ou descreva seu caso brevemente.`,
            timestamp: new Date()
          }
        ]);
      }, 1100);
    }
  };

  const handleSend = () => {
    if (!inputVal.trim()) return;

    const userText = inputVal.trim();
    const userMsg: Message = {
      id: Math.random().toString(),
      sender: "user",
      text: userText,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal("");

    if (step === "greet") {
      setIsTyping(true);
      setTimeout(() => {
        let name = userText;
        const namePatterns = [
          /meu nome e\s+([a-zA-Záàâãéèêíïóôõöúçñ\s]+)/i,
          /meu nome é\s+([a-zA-Záàâãéèêíïóôõöúçñ\s]+)/i,
          /sou o\s+([a-zA-Záàâãéèêíïóôõöúçñ\s]+)/i,
          /sou a\s+([a-zA-Záàâãéèêíïóôõöúçñ\s]+)/i,
          /me chamo\s+([a-zA-Záàâãéèêíïóôõöúçñ\s]+)/i,
          /aqui é o\s+([a-zA-Záàâãéèêíïóôõöúçñ\s]+)/i,
          /aqui é a\s+([a-zA-Záàâãéèêíïóôõöúçñ\s]+)/i
        ];
        
        for (const pattern of namePatterns) {
          const match = userText.match(pattern);
          if (match && match[1]) {
            name = match[1].trim();
            break;
          }
        }
        
        const nameParts = name.split(/\s+/);
        const displayName = nameParts.length > 2 ? `${nameParts[0]} ${nameParts[1]}` : name;
        
        setUserName(displayName);
        setStep("case");
        setIsTyping(false);
        setMessages((prev) => [
          ...prev,
          {
            id: Math.random().toString(),
            sender: "bot",
            text: `É uma honra, prezado(a) **${displayName}**. O Freitas e Souza Advogados atua sob rigor absoluto. Para direcioná-lo(a) ao especialista correto de nossa banca, qual demanda jurídica necessita de nossa intervenção hoje? (Ou selecione uma das opções abaixo)`,
            timestamp: new Date()
          }
        ]);
      }, 1000);
    } else {
      processInputText(userText);
    }
  };

  const handleChipClick = (label: string, key: string) => {
    const userMsg: Message = {
      id: Math.random().toString(),
      sender: "user",
      text: label,
      timestamp: new Date()
    };
    setMessages((prev) => [...prev, userMsg]);

    const activeName = userName || "Visitante";
    if (!userName) {
      setUserName(activeName);
      setStep("case");
    }
    specialtyTriage(key, activeName);
  };

  const formatMessageText = (text: string) => {
    if (!text.includes("**")) return text;
    
    const parts = text.split("**");
    return parts.map((part, i) => {
      if (i % 2 === 1) {
        return <strong key={i} className="font-bold text-gold-300 drop-shadow-sm">{part}</strong>;
      }
      return part;
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      
      {/* Botão Flutuante */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 bg-gold-500 hover:bg-gold-400 text-brand-900 rounded-full flex items-center justify-center shadow-2xl relative transition-colors duration-300"
        aria-label="Conversar com o F&S AI"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close-icon"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X size={24} />
            </motion.div>
          ) : (
            <motion.div
              key="chat-icon"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center justify-center relative"
            >
              <MessageSquare size={24} />
              <Sparkles size={12} className="absolute -top-1.5 -right-2 text-brand-900 fill-current animate-pulse" />
            </motion.div>
          )}
        </AnimatePresence>
        
        {!isOpen && (
          <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-red-500 rounded-full border-2 border-brand-900 animate-pulse" />
        )}
      </motion.button>

      {/* Janela de Chat (Luxury Glassmorphism) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 350, damping: 30 }}
            className="absolute bottom-16 right-0 w-[340px] sm:w-[380px] h-[520px] bg-brand-900/95 backdrop-blur-lg border border-white/10 shadow-2xl rounded-2xl flex flex-col overflow-hidden"
          >
            
            {/* Header */}
            <div className="p-4 border-b border-white/5 bg-brand-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full overflow-hidden border border-gold-500/30 relative shrink-0">
                  <img src="/foto_advogadas_1.avif" alt="Dras. Gisely e Tereza" className="w-full h-full object-cover object-top" />
                  <span className="absolute bottom-0 right-0 w-2 h-2 bg-green-500 rounded-full border border-brand-800 z-10" />
                </div>
                <div className="flex flex-col">
                  <span className="font-display font-medium text-white text-sm">F&S AI</span>
                  <span className="text-[9px] uppercase tracking-widest text-gold-500 font-semibold font-sans">Triagem Jurídica Conversacional</span>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-cashmere-500 hover:text-white p-1 transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-xl px-4 py-3 text-xs leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-gold-500 text-brand-900 font-medium rounded-tr-none"
                        : "bg-brand-700/60 text-cashmere-300 border border-white/[0.04] rounded-tl-none"
                    }`}
                  >
                    <p className="font-light whitespace-pre-wrap">{formatMessageText(msg.text)}</p>
                    
                    {msg.whatsappLink && (
                      <a
                        href={msg.whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3.5 py-2 px-4 bg-green-650 hover:bg-green-600 text-white font-semibold rounded-lg flex items-center justify-center gap-2 transition-all duration-300 shadow-lg text-[10px] uppercase tracking-wider"
                      >
                        <Phone size={12} className="fill-current" />
                        {msg.whatsappLabel}
                      </a>
                    )}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-brand-700/40 border border-white/[0.04] rounded-xl rounded-tl-none px-4 py-3 flex gap-1 items-center">
                    <span className="w-1.5 h-1.5 bg-gold-500/50 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 bg-gold-500/70 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1.5 h-1.5 bg-gold-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Sugestões Rápidas (Chips Clicáveis) */}
            <div className="px-4 py-2 border-t border-white/5 bg-brand-900/50 flex flex-wrap gap-2 overflow-x-auto max-h-[110px]">
              <button
                onClick={() => handleChipClick("🏢 Direito Imobiliário", "imobiliario")}
                className="text-[9px] uppercase tracking-wider font-semibold text-gold-500 bg-gold-500/5 border border-gold-500/20 hover:bg-gold-500 hover:text-brand-900 px-3 py-1.5 rounded-full transition-all duration-300 shrink-0"
              >
                🏢 Direito Imobiliário
              </button>
              <button
                onClick={() => handleChipClick("🔍 Regularização Imobiliária", "regularizacao")}
                className="text-[9px] uppercase tracking-wider font-semibold text-gold-500 bg-gold-500/5 border border-gold-500/20 hover:bg-gold-500 hover:text-brand-900 px-3 py-1.5 rounded-full transition-all duration-300 shrink-0"
              >
                🔍 Regularização Imobiliária
              </button>
              <button
                onClick={() => handleChipClick("👨‍👩‍👧‍👦 Planejamento Sucessório", "sucessorio")}
                className="text-[9px] uppercase tracking-wider font-semibold text-gold-500 bg-gold-500/5 border border-gold-500/20 hover:bg-gold-500 hover:text-brand-900 px-3 py-1.5 rounded-full transition-all duration-300 shrink-0"
              >
                👨‍👩‍👧‍👦 Planejamento Sucessório
              </button>
              <button
                onClick={() => handleChipClick("📈 Direito Empresarial", "empresarial")}
                className="text-[9px] uppercase tracking-wider font-semibold text-gold-500 bg-gold-500/5 border border-gold-500/20 hover:bg-gold-500 hover:text-brand-900 px-3 py-1.5 rounded-full transition-all duration-300 shrink-0"
              >
                📈 Direito Empresarial
              </button>
              <button
                onClick={() => handleChipClick("📝 Análise de Contratos", "contratos")}
                className="text-[9px] uppercase tracking-wider font-semibold text-gold-500 bg-gold-500/5 border border-gold-500/20 hover:bg-gold-500 hover:text-brand-900 px-3 py-1.5 rounded-full transition-all duration-300 shrink-0"
              >
                📝 Análise de Contratos
              </button>
              <button
                onClick={() => handleChipClick("⚖️ Inventários & Partilhas", "inventario")}
                className="text-[9px] uppercase tracking-wider font-semibold text-gold-500 bg-gold-500/5 border border-gold-500/20 hover:bg-gold-500 hover:text-brand-900 px-3 py-1.5 rounded-full transition-all duration-300 shrink-0"
              >
                ⚖️ Inventários & Partilhas
              </button>
            </div>

            {/* Input Bar */}
            <div className="p-3 border-t border-white/5 bg-brand-800 flex gap-2 items-center">
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder={step === "greet" ? "Como se chama?" : "Qual o seu caso jurídico hoje?"}
                className="flex-1 bg-brand-900 border border-white/5 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-gold-500/50 transition-colors font-light placeholder:text-white/20"
              />
              <button
                onClick={handleSend}
                className="w-9 h-9 rounded-lg bg-gold-500 hover:bg-gold-400 text-brand-900 flex items-center justify-center transition-colors shadow-lg"
              >
                <Send size={14} />
              </button>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
