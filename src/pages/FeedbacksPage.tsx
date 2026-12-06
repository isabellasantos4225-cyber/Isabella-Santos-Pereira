import React, { useState } from 'react';
import {
  ArrowLeft,
  Camera,
  CheckCircle2,
  MessageSquareQuote,
  Package,
  Send,
  Star,
  ThumbsUp,
} from 'lucide-react';
import { CustomerFeedback, PageRoute } from '../types';

interface FeedbacksPageProps {
  feedbacks: CustomerFeedback[];
  onNavigate: (route: PageRoute) => void;
}

const PREPARED_SLOTS: Array<{
  key: CustomerFeedback['category'];
  title: string;
  subtitle: string;
  icon: React.FC<{ className?: string }>;
}> = [
  {
    key: 'foto_cliente',
    title: 'Fotos Enviadas pelos Clientes',
    subtitle: 'Espaço reservado para registros reais enviados por clientes da JMW PLACE.',
    icon: Camera,
  },
  {
    key: 'print_conversa',
    title: 'Prints de Conversas e Agradecimentos',
    subtitle: 'Espaço reservado para confirmações reais de atendimento e pós-venda no WhatsApp.',
    icon: MessageSquareQuote,
  },
  {
    key: 'avaliacao',
    title: 'Avaliações de Compradores',
    subtitle: 'Espaço preparado para avaliações autênticas de compras concluídas.',
    icon: Star,
  },
  {
    key: 'depoimento',
    title: 'Depoimentos Verificados',
    subtitle: 'Espaço reservado para relatos verdadeiros sobre atendimento e experiência Apple.',
    icon: ThumbsUp,
  },
  {
    key: 'produto_recebido',
    title: 'Fotos dos Produtos Recebidos',
    subtitle: 'Espaço preparado para fotos reais de aparelhos entregues e embalagens lacradas.',
    icon: Package,
  },
];

const CATEGORY_LABELS: Record<CustomerFeedback['category'], string> = {
  foto_cliente: 'Foto de Cliente',
  print_conversa: 'Print de Agradecimento',
  avaliacao: 'Avaliação de Comprador',
  depoimento: 'Depoimento',
  produto_recebido: 'Produto Recebido',
};

export const FeedbacksPage: React.FC<FeedbacksPageProps> = ({ feedbacks, onNavigate }) => {
  const [selectedFilter, setSelectedFilter] = useState<'todos' | CustomerFeedback['category']>('todos');
  const [showSubmitForm, setShowSubmitForm] = useState(false);

  const [customerName, setCustomerName] = useState('');
  const [productPurchased, setProductPurchased] = useState('');
  const [category, setCategory] = useState<CustomerFeedback['category']>('depoimento');
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState('');
  const [imageDataUrl, setImageDataUrl] = useState<string | undefined>(undefined);
  const [honeypot, setHoneypot] = useState('');
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const filteredFeedbacks =
    selectedFilter === 'todos'
      ? feedbacks
      : feedbacks.filter((item) => item.category === selectedFilter);

  const handleImageFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      setImageDataUrl(undefined);
      return;
    }
    if (file.size > 1_900_000) {
      setStatusMsg({ type: 'err', text: 'Escolha uma imagem de até 1,9 MB (PNG, JPG ou WebP).' });
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/feedbacks/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          productPurchased,
          category,
          rating,
          message,
          imageDataUrl,
          company_hp: honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatusMsg({ type: 'err', text: data.error || 'Erro ao enviar avaliação.' });
      } else {
        setStatusMsg({ type: 'ok', text: data.message });
        setCustomerName('');
        setProductPurchased('');
        setMessage('');
        setImageDataUrl(undefined);
      }
    } catch {
      setStatusMsg({ type: 'err', text: 'Falha de conexão ao enviar avaliação.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-16">
      <div>
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-300 hover:text-[#D4AF37] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar para a Central de Acesso</span>
        </button>
      </div>

      {/* SECTION 10: QUEM COMPRA, RECOMENDA! */}
      <header className="max-w-3xl">
        <p className="text-xs font-semibold tracking-[0.2em] text-[#D4AF37]">
          QUEM COMPRA, RECOMENDA!
        </p>
        <h1 className="mt-2 text-3xl sm:text-5xl font-bold text-white tracking-tight">
          A SATISFAÇÃO DOS NOSSOS CLIENTES É NOSSA MAIOR CONQUISTA.
        </h1>
        <p className="mt-4 text-base sm:text-lg text-zinc-300 leading-relaxed">
          Prezamos pela verdade e pela transparência total: publicamos exclusivamente fotos,
          conversas, avaliações e depoimentos reais verificados pela equipe JMW PLACE.
        </p>
      </header>

      {/* Filter Bar + Customer Submission Toggle */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#0C0E14] border border-white/10 overflow-x-auto">
          <button
            type="button"
            onClick={() => setSelectedFilter('todos')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedFilter === 'todos'
                ? 'bg-[#D4AF37] text-[#050507]'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            Todos os Registros
          </button>
          {PREPARED_SLOTS.map((slot) => (
            <button
              key={slot.key}
              type="button"
              onClick={() => setSelectedFilter(slot.key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedFilter === slot.key
                  ? 'bg-[#D4AF37] text-[#050507]'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {CATEGORY_LABELS[slot.key]}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setShowSubmitForm((prev) => !prev)}
          className="self-start md:self-auto px-5 py-2.5 rounded-xl border border-[#D4AF37]/50 hover:bg-[#D4AF37]/10 text-xs sm:text-sm font-semibold text-[#F5E1A4] transition-colors whitespace-nowrap cursor-pointer"
        >
          {showSubmitForm ? 'Fechar formulário' : 'Já comprou conosco? Enviar seu feedback'}
        </button>
      </div>

      {/* Real Customer Submission Form (Moderated) */}
      {showSubmitForm && (
        <section className="rounded-2xl bg-[#0B0D13] border border-[#D4AF37]/40 p-6 sm:p-8">
          <h2 className="text-xl font-bold text-white">Enviar Avaliação ou Foto do Seu Apple</h2>
          <p className="mt-1 text-sm text-zinc-400">
            Seu envio passará pela verificação da equipe JMW PLACE antes de aparecer nesta página.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
            <input
              type="text"
              name="company_hp"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            <div>
              <label htmlFor="fb-name" className="block text-xs font-medium text-zinc-300 mb-1.5">
                Seu nome
              </label>
              <input
                id="fb-name"
                type="text"
                required
                maxLength={80}
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#06070A] border border-white/15 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <div>
              <label htmlFor="fb-prod" className="block text-xs font-medium text-zinc-300 mb-1.5">
                Aparelho adquirido
              </label>
              <input
                id="fb-prod"
                type="text"
                required
                maxLength={100}
                placeholder="Ex.: iPhone 15 Pro Max 256 GB"
                value={productPurchased}
                onChange={(e) => setProductPurchased(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#06070A] border border-white/15 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <div>
              <label htmlFor="fb-cat" className="block text-xs font-medium text-zinc-300 mb-1.5">
                Tipo de registro
              </label>
              <select
                id="fb-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value as CustomerFeedback['category'])}
                className="w-full px-4 py-3 rounded-xl bg-[#06070A] border border-white/15 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
              >
                <option value="depoimento">Depoimento</option>
                <option value="avaliacao">Avaliação de Comprador</option>
                <option value="produto_recebido">Foto do Produto Recebido</option>
                <option value="foto_cliente">Foto Enviada pelo Cliente</option>
                <option value="print_conversa">Print de Conversa / Agradecimento</option>
              </select>
            </div>

            <div>
              <label htmlFor="fb-photo" className="block text-xs font-medium text-zinc-300 mb-1.5">
                Foto opcional (PNG, JPG ou WebP)
              </label>
              <input
                id="fb-photo"
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleImageFile}
                className="w-full text-xs text-zinc-300 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-[#D4AF37]/20 file:text-[#F5E1A4] file:font-semibold"
              />
            </div>

            <div className="md:col-span-2">
              <label htmlFor="fb-rating" className="block text-xs font-medium text-zinc-300 mb-1.5">
                Nota de satisfação ({rating}/5)
              </label>
              <div id="fb-rating" className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setRating(val)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                      val <= rating
                        ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-[#F5E1A4]'
                        : 'bg-black/30 border-white/10 text-zinc-500'
                    }`}
                  >
                    {val} ★
                  </button>
                ))}
              </div>
            </div>

            <div className="md:col-span-2">
              <label htmlFor="fb-msg" className="block text-xs font-medium text-zinc-300 mb-1.5">
                Seu relato sobre a compra
              </label>
              <textarea
                id="fb-msg"
                rows={3}
                required
                maxLength={600}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Conte como foi seu atendimento e o recebimento do seu Apple..."
                className="w-full px-4 py-3 rounded-xl bg-[#06070A] border border-white/15 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            {statusMsg && (
              <div
                className={`md:col-span-2 text-xs sm:text-sm p-3 rounded-xl border ${
                  statusMsg.type === 'ok'
                    ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
                    : 'bg-red-950/40 border-red-500/40 text-red-200'
                }`}
              >
                {statusMsg.text}
              </div>
            )}

            <div className="md:col-span-2">
              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-3 rounded-xl bg-[#D4AF37] hover:bg-[#E5C453] disabled:opacity-50 text-[#050507] font-semibold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{submitting ? 'Enviando...' : 'Enviar para Verificação'}</span>
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Display Approved Real Feedbacks OR Elegant Gold-Detailed Prepared Showcase Cards */}
      {filteredFeedbacks.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFeedbacks.map((fb) => (
            <article
              key={fb.id}
              className="rounded-2xl bg-[#0C0E14] border border-[#D4AF37]/40 overflow-hidden flex flex-col justify-between shadow-lg"
            >
              <div>
                {fb.imageDataUrl && (
                  <div className="aspect-[4/3] w-full bg-[#06070A] p-3 flex items-center justify-center border-b border-white/10">
                    <img
                      src={fb.imageDataUrl}
                      alt={`Registro enviado por ${fb.customerName}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain rounded-lg"
                    />
                  </div>
                )}
                <div className="p-6">
                  <div className="flex items-center justify-between text-xs text-[#D4AF37]">
                    <span>{CATEGORY_LABELS[fb.category]}</span>
                    <span className="font-mono-tabular">{'★'.repeat(fb.rating)}</span>
                  </div>
                  <p className="mt-3 text-sm text-zinc-200 leading-relaxed">“{fb.message}”</p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                <div>
                  <strong className="text-white block">{fb.customerName}</strong>
                  <span className="text-zinc-400">{fb.productPurchased}</span>
                </div>
                <span className="inline-flex items-center gap-1 text-[#D4AF37]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Verificado</span>
                </span>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <section className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PREPARED_SLOTS.filter(
              (s) => selectedFilter === 'todos' || s.key === selectedFilter
            ).map((slot) => {
              const Icon = slot.icon;
              return (
                <div
                  key={slot.key}
                  className="rounded-2xl studio-card studio-card-gold border border-[#D4AF37]/35 p-6 sm:p-7 flex flex-col justify-between min-h-[240px]"
                >
                  <div>
                    <div className="w-11 h-11 rounded-xl studio-icon-badge border border-[#D4AF37]/35 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-[#D4AF37]" />
                    </div>
                    <h2 className="mt-5 text-lg font-bold text-white">{slot.title}</h2>
                    <p className="mt-2 text-sm text-zinc-400 leading-relaxed">{slot.subtitle}</p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#D4AF37]/20 flex items-center justify-between text-xs text-[#D4AF37]">
                    <span>Espaço Oficial Preparado</span>
                    <span>100% Avaliações Reais</span>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="text-xs text-zinc-400 text-center">
            Administradores da JMW PLACE podem publicar prints, fotos de entregas e avaliações
            verificadas diretamente pelo Painel Administrativo no rodapé.
          </p>
        </section>
      )}

      <div className="pt-4 border-t border-white/10">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/15 hover:border-[#D4AF37] text-sm font-medium text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar para a Página Inicial</span>
        </button>
      </div>
    </div>
  );
};
