import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useRef, useState } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { useMutation } from '@tanstack/react-query';
import { ArrowRight, Bot, ChevronRight, CreditCard, FileText, Gauge, Headphones, Info, MapPin, MessageSquare, Motorbike, Plus, Send, ShieldCheck, Sparkles, Wrench } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import motorcycleAsset from '@/assets/motoblue-motorcycle.png.asset.json';
import { formatCOP, sources } from '@/lib/bluebot';
import { askBlueBot } from '@/lib/bluebot.functions';
import { BLUEBOT_MODEL, needsHuman, privacyAnswer, providerError, safeHistory, type AIAnswer } from '@/lib/bluebot-ai';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'BlueBot | Tu asistente de MotoBlue Medellín' },
    { name: 'description', content: 'Consulta motocicletas, precios de ejemplo, financiación y servicios con BlueBot, el asistente virtual de demostración de MotoBlue.' },
    { property: 'og:title', content: 'BlueBot | MotoBlue Medellín' },
    { property: 'og:description', content: 'Encuentra tu próxima motocicleta con respuestas claras y fuentes locales de demostración.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Index,
});

const suggestions = [
  { icon: Motorbike, title: 'Motocicletas disponibles', subtitle: 'Encuentra tu próxima moto', question: '¿Qué motocicletas tienen disponibles?' },
  { icon: Gauge, title: 'Bajo cilindraje', subtitle: 'Ágiles para tu día a día', question: '¿Cuáles son las motos de bajo cilindraje?' },
  { icon: CreditCard, title: 'Opciones de financiación', subtitle: 'Da el siguiente paso', question: '¿Qué opciones de financiación ofrecen?' },
  { icon: FileText, title: 'Precios de motocicletas', subtitle: 'Una moto para tu presupuesto', question: '¿Cuáles son los precios de las motocicletas?' },
  { icon: MapPin, title: 'Nuestras sedes', subtitle: 'Estamos en Medellín', question: '¿Dónde están ubicadas sus sedes?' },
  { icon: Motorbike, title: 'Prueba de manejo', subtitle: 'Vive la experiencia MotoBlue', question: '¿Puedo agendar una prueba de manejo?' },
];
type Message = { id: number; role: 'user'; text: string } | { id: number; role: 'bot'; answer: AIAnswer; error?: boolean };

function Avatar({ large = false }: { large?: boolean }) { return <div className={`bot-avatar${large ? ' large' : ''}`}><Bot size={22} strokeWidth={1.6} /></div>; }

function Index() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [modal, setModal] = useState<'info' | 'contact' | null>(null);
  const [active, setActive] = useState('chat');
  const bottomRef = useRef<HTMLDivElement>(null);
  const conversationRef = useRef<HTMLDivElement>(null);
  const requestVersion = useRef(0);
  const sending = useRef(false);
  const ask = useServerFn(askBlueBot);
  const mutation = useMutation({ mutationFn: ask, networkMode: 'always', retry: false });
  const inputRef = useRef<HTMLInputElement>(null);
  const counter = useRef(0);
  useEffect(() => { if (messages.length || loading) bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }); else conversationRef.current?.scrollTo({ top: 0 }); }, [messages, loading]);
  useEffect(() => () => { requestVersion.current += 1; }, []);
  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || sending.current) return;
    const version = ++requestVersion.current;
    sending.current = true;
    counter.current += 1;
    setMessages(current => [...current, { id: counter.current, role: 'user', text: trimmed }]);
    setInput(''); setLoading(true);
    try {
      const history = safeHistory(messages.slice(-12).map(message => ({ role: message.role === 'user' ? 'user' as const : 'assistant' as const, content: (message.role === 'user' ? message.text : message.answer.text).slice(0, 2000) })));
      const result = needsHuman(trimmed) ? { ok: true as const, answer: privacyAnswer } : await mutation.mutateAsync({ data: { message: trimmed, history } });
      if (version !== requestVersion.current) return;
      counter.current += 1;
      setMessages(current => [...current, result.ok ? { id: counter.current, role: 'bot', answer: result.answer } : { id: counter.current, role: 'bot', answer: { kind: 'unknown', text: result.error }, error: true }]);
    } catch {
      if (version !== requestVersion.current) return;
      counter.current += 1;
      setMessages(current => [...current, { id: counter.current, role: 'bot', answer: { kind: 'unknown', text: providerError() }, error: true }]);
    } finally {
      if (version === requestVersion.current) { sending.current = false; setLoading(false); inputRef.current?.focus(); }
    }
  }
  function reset() { requestVersion.current += 1; sending.current = false; setLoading(false); setMessages([]); setInput(''); setActive('chat'); inputRef.current?.focus(); }
  const nav = [
    { id: 'chat', icon: MessageSquare, label: 'Habla con BlueBot', question: '' },
    { id: 'catalog', icon: Motorbike, label: 'Motocicletas', question: '¿Qué motocicletas tienen disponibles?' },
    { id: 'financing', icon: CreditCard, label: 'Financiación', question: '¿Qué opciones de financiación ofrecen?' },
    { id: 'services', icon: Wrench, label: 'Servicios y garantías', question: '¿Qué servicios y garantías ofrecen?' },
    { id: 'locations', icon: MapPin, label: 'Nuestras sedes', question: '¿Dónde están ubicadas sus sedes?' },
  ];
  return <div className="app-shell">
    <header className="masthead">
      <div className="flex items-center"><div className="brand"><Motorbike className="brand-mark" strokeWidth={1.8} /><span>Moto<em>Blue</em><span className="text-electric">.</span></span></div><span className="brand-sub">EL CAMINO ES TUYO.</span></div>
      <div className="masthead-right"><span className="masthead-location flex items-center gap-2"><MapPin size={13} />Medellín, Colombia</span><span className="demo-tag">Versión demo</span></div>
    </header>
    <div className="workspace">
      <aside className="sidebar" aria-label="Menú principal">
        <Button variant="outline" className="new-chat" onClick={reset}><Plus size={15} />Nueva conversación</Button>
        <p className="section-label">Tu asistente MotoBlue</p>
        <nav className="flex flex-col gap-2">{nav.map(item => <Button key={item.id} variant="navigation" data-active={active === item.id} disabled={loading && item.id !== 'chat'} onClick={() => { setActive(item.id); if (item.question) send(item.question); else inputRef.current?.focus(); }}><item.icon size={17} />{item.label}{item.id === 'chat' && <span className="status-dot ml-auto" />}</Button>)}</nav>
        <div className="sidebar-footer"><Headphones size={24} className="text-electric" strokeWidth={1.5} /><p className="advisor-label">Personas que te acompañan</p><p className="advisor-caption">Nuestro equipo está para ayudarte<br />a tomar la mejor decisión.</p><Button variant="outline" className="w-full text-xs" onClick={() => setModal('contact')}>Hablar con un asesor<ArrowRight size={13} /></Button><div className="sidebar-signature"><ShieldCheck size={12} />MotoBlue · Medellín</div></div>
      </aside>
      <main className="chat-column">
        <div className="chat-header"><div className="bot-identity"><Avatar /><div><strong>BlueBot</strong><div className="availability"><span className="status-dot" />Asistente disponible</div></div></div><div className="flex gap-1"><Button variant="ghost" size="icon" aria-label="Nueva conversación" title="Nueva conversación" className="md:hidden" onClick={reset}><Plus /></Button><Button variant="ghost" size="icon" aria-label="Información sobre BlueBot" title="Información sobre BlueBot" onClick={() => setModal('info')}><Info size={17} className="text-muted-foreground" /></Button></div></div>
        <div className="ai-notice"><ShieldCheck size={13} /><p>Soy un asistente virtual con inteligencia artificial. Puedo cometer errores; verifica la información importante con nuestros asesores.</p></div>
        <div ref={conversationRef} className="conversation" aria-label="Conversación con BlueBot">
          {messages.length === 0 ? <section className="welcome"><Avatar large /><p className="welcome-eyebrow">Tu copiloto, en cada decisión</p><h1>¡Hola! Soy <span>BlueBot.</span> <span className="text-foreground">🏍️</span></h1><p className="welcome-copy">Tu asistente virtual de <strong>MotoBlue.</strong><br />Estoy aquí para ayudarte a encontrar la motocicleta ideal y resolver todas tus dudas sobre nuestros productos y servicios.</p><h2 className="suggestion-heading">¿Qué te gustaría conocer hoy?</h2><div className="suggestions">{suggestions.map(item => <Button key={item.title} variant="suggestion" onClick={() => send(item.question)} aria-label={item.question}><item.icon strokeWidth={1.6} /><span><strong>{item.title}</strong><small>{item.subtitle}</small></span><ChevronRight /></Button>)}</div><p className="welcome-footnote"><Sparkles size={12} />Hecho para acompañarte. De la primera pregunta a tu próxima moto.</p></section> : <div className="messages" aria-live="polite" aria-relevant="additions">
            {messages.map(message => message.role === 'user' ? <div className="message user" key={message.id}><div className="user-bubble">{message.text}</div></div> : <div className="message" key={message.id}><Avatar /><div className="answer-content"><p className="message-name">BlueBot <span>Asistente MotoBlue</span></p><p className="answer-text" role={message.error ? 'alert' : undefined}>{message.answer.text}</p>
              {message.answer.model && <details className="source-panel"><summary><Sparkles size={13} />Respuesta generada con OpenRouter<span>Ver modelo <ChevronRight size={10} className="inline" /></span></summary><div className="source-body"><p>Modelo solicitado: {BLUEBOT_MODEL}</p><p>Modelo reportado: {message.answer.model}</p><p>ID de respuesta: {message.answer.requestId}</p><p>Sin variantes de pago ni modelos alternativos. Comprueba este ID en la actividad de tu cuenta de OpenRouter.</p></div></details>}
              {message.answer.bikes && <div className="bike-results">{message.answer.bikes.map(bike => <article className="bike-result" key={bike.id}>{bike.id === 'mt03' && <img src={motorcycleAsset.url} alt="Ilustración generada de una motocicleta naked azul; no es una fotografía del inventario" />}<div className="flex items-center justify-between gap-3"><h3>{bike.brand} {bike.model}</h3><span className="text-xs text-muted-foreground">{bike.cc} cc</span></div><p>{bike.category} · {bike.features}</p><div className="price">{formatCOP(bike.price)}</div><p>{bike.available ? 'Disponible en el catálogo de ejemplo' : 'Bajo consulta en el catálogo de ejemplo'}</p><p className="example-note">Datos de demostración · No es una oferta comercial verificada.</p></article>)}</div>}
              {message.answer.source && <details className="source-panel"><summary><FileText size={13} />{sources[message.answer.source].title}<span>Ver fuente <ChevronRight size={10} className="inline" /></span></summary><div className="source-body"><strong>Sección: {sources[message.answer.source].section}</strong>{sources[message.answer.source].text}<p className="mt-2">Registro local de demostración. No es un PDF ni un catálogo comercial verificado.</p></div></details>}
              {(message.answer.kind !== 'answer' || message.answer.source === 'services' || message.answer.source === 'warranty') && <Button variant="outline" className="handoff-button" onClick={() => setModal('contact')}><Headphones size={14} />Contactar con un asesor<ArrowRight size={13} /></Button>}
            </div></div>)}
            {loading && <div className="message" role="status"><Avatar /><div className="answer-content"><p className="message-name">BlueBot</p><div className="thinking"><i /><i /><i /><span>BlueBot está pensando...</span></div></div></div>}
          </div>}
          <div ref={bottomRef} />
        </div>
        <div className="composer-section"><form className="composer" onSubmit={event => { event.preventDefault(); send(input); }}><input ref={inputRef} aria-label="Pregúntale algo a BlueBot" placeholder="Pregúntale algo a BlueBot..." value={input} maxLength={2000} onChange={event => setInput(event.target.value)} /><Button variant="send" type="submit" disabled={!input.trim() || loading} aria-label="Enviar mensaje" title="Enviar mensaje"><Send size={17} /></Button></form><div className="composer-caption"><span>Información y precios de demostración. No son ofertas comerciales.</span><span className="flex items-center gap-1"><ShieldCheck size={10} />MotoBlue te acompaña</span></div></div>
      </main>
      <aside className="showcase" aria-label="Motocicleta destacada"><div className="showcase-image"><img src={motorcycleAsset.url} alt="Motocicleta naked azul ilustrativa" /><div className="showcase-copy"><p className="section-label">Pasión por las dos ruedas</p><h2>Tu próxima moto.<br />Tu próxima historia.</h2><p>Hay una moto para cada camino.<br />Encuentra la que va contigo.</p></div><span className="image-label">Imagen ilustrativa generada</span></div><div className="showcase-details"><p className="model-category">Destacada · Naked</p><h3>Yamaha MT-03</h3><div className="model-specs"><span>321 cc<small>Cilindraje</small></span><span>ABS<small>Seguridad</small></span><span>6<small>Velocidades</small></span></div><Button variant="outline" className="model-action" disabled={loading} onClick={() => send('Cuéntame sobre la Yamaha MT-03')}>Conoce esta motocicleta<ArrowRight size={14} /></Button><p className="text-muted-foreground text-[9px] mt-3">Modelo y características de demostración.</p></div><div className="showcase-bottom"><MapPin size={13} className="text-electric" />Desde Medellín, hacia tu próxima aventura.</div></aside>
    </div>
    <Dialog open={modal !== null} onOpenChange={open => { if (!open) setModal(null); }}><DialogContent><DialogHeader><DialogTitle>{modal === 'contact' ? 'Tu asesor MotoBlue' : 'Conoce a BlueBot'}</DialogTitle><DialogDescription>{modal === 'contact' ? 'Atención humana · Medellín, Colombia' : 'Asistente virtual oficial · Versión de demostración'}</DialogDescription></DialogHeader>{modal === 'contact' ? <div className="dialog-copy"><Headphones className="text-electric" size={28} /><p className="contact-number">+57 300 000 0000</p><p><strong>Número ficticio de demostración.</strong> No está habilitado para llamadas ni WhatsApp. El contacto con un asesor estará disponible cuando MotoBlue confirme su número oficial.</p><p className="mt-3">Este chat no envía solicitudes ni registra citas. No compartas datos personales o financieros.</p></div> : <div className="dialog-copy"><Avatar large /><p className="mt-4">Soy BlueBot, tu asistente virtual de MotoBlue. Esta versión consulta OpenRouter con el modelo Liquid LFM3-1.7B gratuito y utiliza una base de conocimiento local de demostración. No hay recuperación documental RAG.</p><p className="mt-3">Los modelos, precios, existencias, financiación y direcciones son datos de ejemplo. Puedes consultar el origen de cada respuesta en «Ver fuente».</p><p className="mt-3">Para reclamaciones, pagos, asuntos legales o información personal, te remitiré a un asesor sin enviar esos mensajes a OpenRouter. El historial se conserva solo durante esta conversación y se envían hasta 12 mensajes no sensibles como contexto. Liquid advierte que las consultas y respuestas pueden conservarse y usarse para entrenamiento; evita compartir información privada.</p><Button variant="outline" className="mt-5" onClick={() => setModal('contact')}><Headphones />Contactar con un asesor</Button></div>}</DialogContent></Dialog>
  </div>;
}