import { Button } from "@/components/ui/button";
import { Music, Users, FileText, MessageCircle, ChevronLeft, ChevronRight, Send, Calendar } from "lucide-react";
import { Standard } from "@typebot.io/react";
import { useState, useEffect } from "react";

/**
 * Portal do Louvor - Página Principal
 * Design: Elegância Moderna com Tema Escuro
 * 
 * Estrutura:
 * 1. Header: Logo + Nome do Ministério
 * 2. Carrossel de Avisos
 * 3. Hero Section: Imagem abstrata de louvor
 * 4. Typebot Integration: Ficha de Cadastro 2026
 * 5. Sobre o Ministério
 * 6. Calendário de Eventos
 * 7. Recursos do Ministério
 * 8. Formulário de Feedback
 * 9. Footer
 */

const AVISOS = [
  {
    id: 1,
    titulo: "Ensaio Especial",
    mensagem: "Ensaio especial para a apresentação de Páscoa. Sexta-feira às 19h na sala de louvor.",
    tipo: "info"
  },
  {
    id: 2,
    titulo: "Novo Integrante",
    mensagem: "Bem-vindo ao novo integrante do ministério! Que Deus te abençoe nessa jornada conosco.",
    tipo: "success"
  },
  {
    id: 3,
    titulo: "Mudança de Horário",
    mensagem: "O próximo ensaio será às 20h ao invés de 19h. Favor se organizar!",
    tipo: "warning"
  },
  {
    id: 4,
    titulo: "Apresentação Confirmada",
    mensagem: "Nossa apresentação no culto de domingo está confirmada. Todos devem chegar 30min antes.",
    tipo: "info"
  }
];

const EVENTOS = [
  { data: "2026-01-15", titulo: "Ensaio Geral", descricao: "Ensaio com toda a equipe" },
  { data: "2026-01-18", titulo: "Culto Especial", descricao: "Apresentação no culto principal" },
  { data: "2026-01-25", titulo: "Ensaio MOV", descricao: "Ensaio para culto geracional" },
  { data: "2026-02-01", titulo: "Confraternização", descricao: "Encontro do ministério" }
];

export default function Home() {
  const [avisoAtual, setAvisoAtual] = useState(0);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    const intervalo = setInterval(() => {
      setAvisoAtual((prev) => (prev + 1) % AVISOS.length);
    }, 5000);
    return () => clearInterval(intervalo);
  }, []);

  const proximoAviso = () => {
    setAvisoAtual((prev) => (prev + 1) % AVISOS.length);
  };

  const avisoAnterior = () => {
    setAvisoAtual((prev) => (prev - 1 + AVISOS.length) % AVISOS.length);
  };

  const enviarFeedback = () => {
    if (feedback.trim()) {
      alert("Obrigado pelo feedback! Sua mensagem foi enviada com sucesso.");
      setFeedback("");
    }
  };

  const getTipoCor = (tipo: string) => {
    switch (tipo) {
      case "success":
        return "bg-green-900/30 border-green-700 text-green-300";
      case "warning":
        return "bg-yellow-900/30 border-yellow-700 text-yellow-300";
      case "error":
        return "bg-red-900/30 border-red-700 text-red-300";
      default:
        return "bg-blue-900/30 border-blue-700 text-blue-300";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 flex flex-col">
      {/* ===== HEADER ===== */}
      <header className="sticky top-0 z-50 bg-gray-800/80 backdrop-blur-md border-b border-gray-700/50 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3 hover:opacity-80 transition-opacity cursor-pointer">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
              <Music className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Portal Holy Way Music</h1>
              <p className="text-xs text-gray-400">Ministério de Louvor</p>
            </div>
          </div>
        </div>
      </header>

      {/* ===== MAIN CONTENT ===== */}
      <main className="flex-1 container mx-auto px-4 py-12">
        {/* ===== CARROSSEL DE AVISOS ===== */}
        <section className="mb-16">
          <div className={`rounded-2xl p-6 border-2 ${getTipoCor(AVISOS[avisoAtual].tipo)} shadow-lg transition-all duration-300`}>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-2">📢 {AVISOS[avisoAtual].titulo}</h3>
                <p className="text-lg leading-relaxed">{AVISOS[avisoAtual].mensagem}</p>
              </div>
            </div>
            
            {/* Controles do Carrossel */}
            <div className="flex items-center justify-between mt-6">
              <button
                onClick={avisoAnterior}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-all duration-200 hover:scale-110 active:scale-95"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              
              <div className="flex gap-2">
                {AVISOS.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setAvisoAtual(idx)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      idx === avisoAtual ? "bg-white w-6" : "bg-white/50 hover:bg-white/70"
                    }`}
                  />
                ))}
              </div>
              
              <button
                onClick={proximoAviso}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-all duration-200 hover:scale-110 active:scale-95"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </section>

        {/* Hero Section */}
        <section className="mb-16">
          <div className="relative rounded-2xl overflow-hidden shadow-lg mb-8 h-64 md:h-80 hover:shadow-2xl transition-shadow duration-300">
            <img
              src="/images/hero-louvor.jpg"
              alt="Louvor e Adoração"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white">
              <h2 className="text-4xl md:text-5xl font-bold mb-2">Bem-vindo!</h2>
              <p className="text-lg md:text-xl text-gray-100">
                Atualize seus dados para 2026
              </p>
            </div>
          </div>

          {/* Introdução */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-white">
                Ficha de Cadastro 2026
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Preencha o formulário ao lado para manter seus dados atualizados no nosso ministério. Suas informações nos ajudam a organizar melhor a escala
              </p>
              <div className="space-y-2 pt-4">
                <div className="flex items-center gap-3 text-gray-300 hover:text-blue-300 transition-colors">
                  <div className="w-2 h-2 rounded-full bg-blue-600" />
                  <span>Dados pessoais e de contato</span>
                </div>
                <div className="flex items-center gap-3 text-gray-300 hover:text-purple-300 transition-colors">
                  <div className="w-2 h-2 rounded-full bg-purple-600" />
                  <span>Informações de vida cristã</span>
                </div>
                <div className="flex items-center gap-3 text-gray-300 hover:text-blue-300 transition-colors">
                  <div className="w-2 h-2 rounded-full bg-blue-600" />
                  <span>Disponibilidade para servir</span>
                </div>
              </div>
            </div>

            {/* Typebot Container */}
            <div className="rounded-2xl bg-gray-800 shadow-lg overflow-hidden border border-gray-700 hover:border-blue-500 hover:shadow-2xl transition-all duration-300">
              <div className="h-96 md:h-full min-h-screen">
                <Standard
                  typebot="hwmics"
                  style={{
                    width: "100%",
                    height: "100%",
                  }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ===== SOBRE O MINISTÉRIO ===== */}
        <section className="mb-16">
          <div className="rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 p-8 border border-gray-700 hover:border-purple-500 hover:shadow-2xl transition-all duration-300">
            <h2 className="text-4xl font-bold text-white mb-6">Sobre o Ministério</h2>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p className="text-lg">
                O Ministério de Louvor da Caminho Santo é um grupo dedicado a levar a adoração e louvor a Deus através da música. Somos formados por músicos talentosos e apaixonados que utilizam seus dons para glorificar o nome do Senhor.
              </p>
              <p className="text-lg">
                Nossa missão é criar um ambiente de comunhão e adoração genuína, onde cada membro possa expressar seu amor por Deus através da música. Acreditamos que a música é uma linguagem universal que toca o coração e aproxima as pessoas de Deus.
              </p>
              <p className="text-lg">
                Com mais de 50 integrantes, nosso ministério se dedica a ensaios regulares, apresentações em cultos e eventos especiais. Cada membro contribui com seus talentos únicos para criar uma experiência musical memorável para toda a comunidade.
              </p>
              <p className="text-lg">
                Somos gratos a Deus por cada oportunidade de servir e esperamos continuar crescendo e impactando vidas através do poder transformador da música e da Palavra de Deus.
              </p>
            </div>
          </div>
        </section>

        {/* ===== CALENDÁRIO DE EVENTOS ===== */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Calendário de Eventos</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {EVENTOS.map((evento, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-gray-800 border border-gray-700 p-4 hover:border-blue-500 hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer"
              >
                <div className="flex items-center gap-2 mb-3 text-blue-400">
                  <Calendar className="w-5 h-5" />
                  <span className="text-sm font-semibold">{evento.data}</span>
                </div>
                <h4 className="text-white font-bold mb-2">{evento.titulo}</h4>
                <p className="text-gray-400 text-sm">{evento.descricao}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-16">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent" />
          <span className="text-gray-400 text-sm font-semibold">Acesso Rápido</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent" />
        </div>

        {/* Quick Access Buttons */}
        <section className="mb-16">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">
            Recursos do Ministério
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Escala */}
            <a
              href="https://docs.google.com/spreadsheets/d/1ihKlfFT16VlqYZCvRz9agYx3Jzkr79Wx/edit?pli=1&gid=876732746#gid=876732746"
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <div className="h-full p-6 rounded-xl bg-gray-800 border border-gray-700 shadow-sm hover:shadow-md hover:shadow-blue-500/50 transition-all duration-300 hover:border-blue-500 hover:bg-gray-700 hover:scale-105 cursor-pointer">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-900 to-blue-800 flex items-center justify-center mb-4 group-hover:from-blue-800 group-hover:to-blue-700 transition-colors">
                  <Users className="w-6 h-6 text-blue-400" />
                </div>
                <h4 className="font-semibold text-white mb-2">Escala</h4>
                <p className="text-sm text-gray-400">
                  Consulte a escala de louvor
                </p>
              </div>
            </a>

            {/* Cifras */}
            <a
              href="https://drive.google.com/drive/folders/1D66tnCDg7_Mis1cgI75O5ACW4y1Gej-f"
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <div className="h-full p-6 rounded-xl bg-gray-800 border border-gray-700 shadow-sm hover:shadow-md hover:shadow-purple-500/50 transition-all duration-300 hover:border-purple-500 hover:bg-gray-700 hover:scale-105 cursor-pointer">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-900 to-purple-800 flex items-center justify-center mb-4 group-hover:from-purple-800 group-hover:to-purple-700 transition-colors">
                  <FileText className="w-6 h-6 text-purple-400" />
                </div>
                <h4 className="font-semibold text-white mb-2">Cifras</h4>
                <p className="text-sm text-gray-400">
                  Acesse as cifras das músicas
                </p>
              </div>
            </a>

            {/* Grupo WhatsApp */}
            <a
              href="https://chat.whatsapp.com/ICBpDsvw6GOJ9YiPH2wpMC"
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <div className="h-full p-6 rounded-xl bg-gray-800 border border-gray-700 shadow-sm hover:shadow-md hover:shadow-green-500/50 transition-all duration-300 hover:border-green-500 hover:bg-gray-700 hover:scale-105 cursor-pointer">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-green-900 to-green-800 flex items-center justify-center mb-4 group-hover:from-green-800 group-hover:to-green-700 transition-colors">
                  <MessageCircle className="w-6 h-6 text-green-400" />
                </div>
                <h4 className="font-semibold text-white mb-2">WhatsApp</h4>
                <p className="text-sm text-gray-400">
                  Grupo do ministério
                </p>
              </div>
            </a>

            {/* Mais Informações */}
            <a
              href="https://youtube.com/@caminhosanto.jundiai?si=wANltzn9YN04YDK9"
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <div className="h-full p-6 rounded-xl bg-gray-800 border border-gray-700 shadow-sm hover:shadow-md hover:shadow-orange-500/50 transition-all duration-300 hover:border-orange-500 hover:bg-gray-700 hover:scale-105 cursor-pointer">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-orange-900 to-orange-800 flex items-center justify-center mb-4 group-hover:from-orange-800 group-hover:to-orange-700 transition-colors">
                  <Music className="w-6 h-6 text-orange-400" />
                </div>
                <h4 className="font-semibold text-white mb-2">Mais</h4>
                <p className="text-sm text-gray-400">
                  Outros recursos
                </p>
              </div>
            </a>
          </div>
        </section>

        {/* ===== FORMULÁRIO DE FEEDBACK ===== */}
        <section className="mb-16">
          <div className="rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 p-8 border border-gray-700 hover:border-green-500 hover:shadow-2xl transition-all duration-300">
            <h2 className="text-3xl font-bold text-white mb-6">Feedback e Sugestões</h2>
            <p className="text-gray-300 mb-6">
              Sua opinião é muito importante para nós! Compartilhe suas sugestões e feedback para que possamos melhorar continuamente.
            </p>
            <div className="space-y-4">
              <textarea
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Digite sua sugestão ou feedback aqui..."
                className="w-full p-4 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20 transition-all duration-200 resize-none"
                rows={4}
              />
              <button
                onClick={enviarFeedback}
                className="w-full py-3 px-4 rounded-lg bg-gradient-to-r from-green-600 to-green-700 text-white font-semibold hover:from-green-700 hover:to-green-800 hover:shadow-lg hover:shadow-green-500/50 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                Enviar Feedback
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* ===== FOOTER ===== */}
      <footer className="bg-gradient-to-r from-blue-900 via-purple-900 to-blue-900 text-white mt-16">
        <div className="container mx-auto px-4 py-12">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="font-bold mb-4">Sobre</h4>
              <ul className="space-y-2 text-sm text-blue-100">
                <li><a href="#" className="hover:text-white transition-colors hover:underline">Ministério</a></li>
                <li><a href="#" className="hover:text-white transition-colors hover:underline">Equipe</a></li>
                <li><a href="#" className="hover:text-white transition-colors hover:underline">História</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Links Úteis</h4>
              <ul className="space-y-2 text-sm text-blue-100">
                <li><a href="#" className="hover:text-white transition-colors hover:underline">Escala</a></li>
                <li><a href="#" className="hover:text-white transition-colors hover:underline">Cifras</a></li>
                <li><a href="#" className="hover:text-white transition-colors hover:underline">WhatsApp</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contato</h4>
              <p className="text-blue-100 text-sm mb-2">
                Email: <a href="mailto:magnusilva.x@gmail.com" className="hover:text-white transition-colors hover:underline">magnusilva.x@gmail.com</a>
              </p>
              <p className="text-blue-100 text-sm">
                Telefone: <a href="tel:+5511999132254" className="hover:text-white transition-colors hover:underline">+55 (11) 99913-2254</a>
              </p>
            </div>
          </div>
          <div className="border-t border-blue-800 pt-8 text-center text-blue-100 text-sm">
            <p>&copy; 2026 Portal do Louvor. Desenvolvido por Magnu Silva. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
