import { motion, AnimatePresence } from 'motion/react';
import {
  Phone, Clock, ShieldCheck, Truck, Droplets, MapPin, Menu, X,
  ChevronRight, ChevronDown, Star, CheckCircle2, XCircle,
  ArrowRight, Camera, AlertTriangle, Check, Recycle, Users, Wrench, Factory
} from 'lucide-react';
import { useState, useEffect } from 'react';

/* ─── Data ───────────────────────────────────────────────────────────── */
const STATS = [
  { value: '110+', label: 'Dipendenti', icon: <Users className="w-5 h-5" /> },
  { value: '60+', label: 'Mezzi', icon: <Truck className="w-5 h-5" /> },
  { value: '5', label: 'Sedi', icon: <MapPin className="w-5 h-5" /> },
  { value: '45+', label: 'Anni', icon: <Clock className="w-5 h-5" /> },
];

const FLEET = [
  { count: 38, name: 'Canal Jet', color: 'from-emerald-500 to-green-600' },
  { count: 5, name: 'Videoispezione', color: 'from-cyan-500 to-blue-600' },
  { count: 5, name: 'Semirimorchi', color: 'from-amber-500 to-orange-600' },
  { count: 4, name: 'Trattori Stradali', color: 'from-violet-500 to-purple-600' },
  { count: 3, name: 'Trattori Agricoli', color: 'from-lime-500 to-emerald-600' },
  { count: 2, name: 'Riciclo', color: 'from-teal-500 to-cyan-600' },
  { count: 3, name: 'Giornalieri', color: 'from-rose-500 to-pink-600' },
];

const SERVICES = [
  {
    icon: <Droplets className="w-7 h-7" />,
    title: 'Reti Fognarie e Depurazione',
    desc: 'Pulizia, manutenzione e riqualificazione di reti fognarie e impianti di depurazione.',
    includes: ['Canal Jet alta pressione (38 mezzi)', 'Aspirazione con semirimorchi', 'Manutenzione depuratori', 'Smaltimento FIR'],
    excludes: ['Opere edili strutturali'],
    gradient: 'from-emerald-50 to-teal-50',
    accent: 'text-emerald-600',
    badge: 'bg-emerald-100 text-emerald-700',
  },
  {
    icon: <Camera className="w-7 h-7" />,
    title: 'Servizi Tecnici — Videoispezione',
    desc: 'Mappatura non distruttiva con 5 unità mobili robotizzate HD.',
    includes: ['Telecamere HD robotizzate', 'Mappatura e collaudo', 'Referto tecnico + video', 'Localizzazione al cm'],
    excludes: ['Intervento edile di riparazione'],
    gradient: 'from-sky-50 to-blue-50',
    accent: 'text-sky-600',
    badge: 'bg-sky-100 text-sky-700',
  },
  {
    icon: <Recycle className="w-7 h-7" />,
    title: 'Gestione Rifiuti',
    desc: 'Raccolta, trasporto e smaltimento rifiuti speciali con 2 mezzi riciclo dedicati.',
    includes: ['Trasporto autorizzato', 'Gestione moduli FIR', 'Impianti certificati', 'Rifiuti pericolosi e non'],
    excludes: [],
    gradient: 'from-amber-50 to-yellow-50',
    accent: 'text-amber-600',
    badge: 'bg-amber-100 text-amber-700',
  },
  {
    icon: <Clock className="w-7 h-7" />,
    title: 'Pronto Intervento 24/7',
    desc: 'Emergenze su tutto il territorio con 60+ mezzi operativi giorno e notte.',
    includes: ['Entro 60 minuti', 'Notturno e festivo', 'Sistemi By-Pass', 'Approvvigionamento idrico'],
    excludes: ['Riparazioni murarie'],
    gradient: 'from-rose-50 to-pink-50',
    accent: 'text-rose-600',
    badge: 'bg-rose-100 text-rose-700',
  },
];

const TIMELINE = [
  { year: '1981', title: 'Nasce Spaggiari Espurghi', desc: 'Fondata da Luciano Alfredo Spaggiari come azienda di espurghi civili a Correggio.' },
  { year: '2009', title: 'Acquisizione L\'Espurgo', desc: 'Il Gruppo si espande acquisendo L\'Espurgo Srl, ampliando la copertura territoriale.' },
  { year: '2014', title: 'Consorzio AmbientEmilia', desc: 'Le aziende del Gruppo fondano il Consorzio Stabile AmbientEmilia, certificato ISO.' },
  { year: '2018', title: 'Espansione Nazionale', desc: 'Nuove sedi a Bologna, Ferrara e Gaggio. Crescita esponenziale di dipendenti e mezzi.' },
];

const TESTIMONIALS = [
  { name: 'Comune di Reggio E.', loc: 'Reggio Emilia', text: 'Affidabilità impeccabile nella manutenzione della rete fognaria. Puntuali anche nei pronto interventi notturni.', rating: 5 },
  { name: 'Ind. Alimentare Rossi', loc: 'Correggio', text: 'Il contratto di manutenzione ci ha azzerato le emergenze. Gestiscono tutto: aspirazione, FIR, smaltimento.', rating: 5 },
  { name: 'Marco B.', loc: 'Bologna', text: 'Videoispezione precisa, hanno trovato la rottura senza demolire. Intervento risolutivo in giornata.', rating: 5 },
  { name: 'Amm. Cond. Verdi', loc: 'Ferrara', text: 'Gestiscono il nostro complesso da 3 anni. Mai un ritardo, documentazione sempre impeccabile.', rating: 5 },
];

const FAQS = [
  { q: 'Chi è il Gruppo Spaggiari?', a: 'Fondato nel 1981 da Luciano Spaggiari, il Gruppo comprende Spaggiari Espurghi, L\'Espurgo e Ambiente Po. Opera con oltre 110 dipendenti e 5 sedi nel nord e centro Italia.' },
  { q: 'Quali certificazioni possedete?', a: 'Siamo certificati ISO 9001, 14001 e OHSAS 18001 tramite il Consorzio AmbientEmilia. Albo Gestori Ambientali e assicurazione RC completa.' },
  { q: 'In quali zone operate?', a: 'Nord e centro Italia: Reggio Emilia, Bologna, Ferrara, Modena, Parma, Mantova e province limitrofe.' },
  { q: 'Quanti mezzi avete?', a: 'Oltre 60 mezzi: 38 Canal Jet, 5 unità videoispezione, 5 semirimorchi, 4 trattori stradali, 3 trattori agricoli, 2 riciclo e 3 giornalieri.' },
  { q: 'Offrite pronto intervento notturno?', a: 'Sì — 24/7 con personale dedicato. Stesso prezzo di giorno, nessun sovrapprezzo per notti, weekend o festivi.' },
];

const AREAS = ['Bologna', 'Reggio Emilia', 'Correggio', 'Ferrara', 'Modena', 'Parma', 'Mantova', 'Gaggio Montano', 'Carpi', 'Guastalla', 'Sassuolo', 'Casalecchio'];

/* ─── Component ──────────────────────────────────────────────────────── */
export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white selection:bg-emerald-600 selection:text-white">

      {/* ═══ NAVBAR ═══ */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-white/80 backdrop-blur-xl shadow-sm py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <img src="/logo.png" alt="Gruppo Spaggiari" className={`h-16 md:h-20 transition-all rounded-xl ${isScrolled ? 'p-1 bg-white shadow' : 'p-2 bg-white/95 shadow-xl'}`} />

          <div className="hidden lg:flex items-center gap-8">
            {['Servizi', 'Chi Siamo', 'Parco Mezzi', 'Contatti'].map(item => (
              <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`}
                className={`text-sm font-semibold transition-colors ${isScrolled ? 'text-zinc-600 hover:text-emerald-600' : 'text-white/90 hover:text-emerald-300 drop-shadow-md'}`}>{item}</a>
            ))}
            <a href="tel:+390522694720" className="flex items-center gap-2 bg-emerald-600 text-white px-5 py-2.5 rounded-full text-sm font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20 hover:scale-105">
              <Phone className="w-4 h-4" /> 0522 694720
            </a>
          </div>

          <button className="lg:hidden p-2 text-zinc-700" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-zinc-100 px-6 py-6 space-y-4 shadow-xl">
              {['Servizi', 'Chi Siamo', 'Parco Mezzi', 'Contatti'].map(item => (
                <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} className="block text-lg font-bold text-zinc-800"
                  onClick={() => setMobileMenuOpen(false)}>{item}</a>
              ))}
              <a href="tel:+390522694720" className="flex items-center justify-center gap-2 bg-emerald-600 text-white py-4 rounded-xl font-bold text-lg">
                <Phone className="w-5 h-5" /> Chiama Ora
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* ═══ HERO — Building as the STAR ═══ */}
      <section className="relative min-h-[85vh] flex items-end overflow-hidden">
        {/* Full-width building — MINIMAL overlay so the sign is clearly visible */}
        <div className="absolute inset-0 z-0">
          <img src="/building.jpg" alt="Sede Gruppo Spaggiari — Correggio" className="w-full h-full object-cover object-center brightness-105" />
          {/* Very light gradient only at bottom for text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
        </div>

        {/* Compact bottom text strip — does NOT cover the building sign */}
        <div className="relative z-10 w-full pb-10 pt-32">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
              className="max-w-2xl">

              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-xs font-bold uppercase tracking-widest mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                Servizi Ambientali dal 1981 — Nord e Centro Italia
              </div>

              <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.05] mb-5 drop-shadow-lg">
                Il Gruppo che <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400">
                  protegge l'ambiente.
                </span>
              </h1>

              <p className="text-lg text-white/80 mb-8 leading-relaxed max-w-lg font-medium drop-shadow-md">
                Tre aziende, 5 sedi operative, oltre 110 dipendenti e 60+ mezzi specializzati al servizio del territorio.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <a href="tel:+390522694720" className="group flex items-center justify-center gap-3 bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-emerald-500 transition-all shadow-[0_0_30px_rgba(16,185,129,0.4)] hover:-translate-y-1">
                  <Phone className="w-5 h-5" /> Chiama Ora
                </a>
                <a href="#servizi" className="group flex items-center justify-center gap-2 px-8 py-4 text-lg font-semibold text-white bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl hover:bg-white/20 transition-all">
                  Scopri i Servizi <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ STATS RIBBON ═══ */}
      <section className="relative z-20 -mt-8 max-w-6xl mx-auto px-6">
        <div className="bg-white rounded-2xl shadow-xl border border-zinc-100 p-6 md:p-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((s, i) => (
              <div key={i} className="text-center group">
                <div className="text-4xl md:text-5xl font-black text-emerald-600 mb-1 group-hover:scale-110 transition-transform">{s.value}</div>
                <div className="text-xs font-bold text-zinc-400 uppercase tracking-widest">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ QUALITY & SAFETY — Workers Photo Section ═══ */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Workers photo — trust factor */}
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img src="/workers.jpg" alt="Operatori Gruppo Spaggiari al lavoro" className="w-full h-[450px] object-cover" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
                <span className="text-white/80 text-sm font-semibold">I nostri operatori specializzati sul campo</span>
              </div>
            </motion.div>

            {/* Quality info */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-widest mb-4">
                Velocità ed Efficienza
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-zinc-900 tracking-tight mb-6">
                Qualità, sicurezza <br />e ambiente.
              </h2>
              <div className="space-y-4 text-zinc-600 leading-relaxed">
                <p>
                  Il Gruppo, composto da <strong>Spaggiari Espurghi Srl</strong>, <strong>L'Espurgo Srl</strong> e <strong>Ambiente Po Srl</strong>,
                  è oggi certificato con un <strong>Sistema di Gestione Integrato ISO 9001, 14001 e OHSAS 18001</strong>.
                </p>
                <p>
                  Tale sistema è stato registrato in capo al <em>Consorzio Stabile AmbientEmilia</em> e attivato sulle aziende consorziate.
                  Il sistema è integrato dal 2014, rinnovato nel 2017 e revisionato annualmente.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                {['ISO 9001', 'ISO 14001', 'OHSAS 18001', 'Albo Gestori Ambientali'].map(cert => (
                  <span key={cert} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-100 text-sm font-bold text-emerald-700">
                    <ShieldCheck className="w-4 h-4" /> {cert}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ SERVICES — Bento Grid ═══ */}
      <section id="servizi" className="py-24 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-widest mb-4">
              I Nostri Servizi
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-zinc-900 tracking-tight">
              Soluzioni complete per <span className="text-emerald-600">ogni esigenza.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICES.map((service, idx) => (
              <motion.div key={idx} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }}
                className={`relative rounded-3xl p-8 bg-gradient-to-br ${service.gradient} border border-white/50 hover:shadow-xl transition-all duration-300 group overflow-hidden`}>
                {/* Subtle shape */}
                <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/30 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>

                <div className="relative z-10">
                  <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full ${service.badge} text-xs font-bold mb-6`}>
                    {service.icon}
                    <span>{service.title}</span>
                  </div>
                  <p className="text-zinc-600 font-medium mb-6">{service.desc}</p>

                  <div className="space-y-4">
                    <div>
                      <span className="text-[10px] font-bold text-green-700 uppercase tracking-widest">✓ Include</span>
                      <ul className="mt-2 space-y-1.5">
                        {service.includes.map((inc, i) => (
                          <li key={i} className="flex items-center gap-2 text-sm text-zinc-700">
                            <Check className="w-3.5 h-3.5 text-green-600 shrink-0" /> {inc}
                          </li>
                        ))}
                      </ul>
                    </div>
                    {service.excludes.length > 0 && (
                      <div>
                        <span className="text-[10px] font-bold text-red-600 uppercase tracking-widest">✗ Non include</span>
                        <ul className="mt-2 space-y-1.5">
                          {service.excludes.map((exc, i) => (
                            <li key={i} className="flex items-center gap-2 text-sm text-zinc-500">
                              <XCircle className="w-3.5 h-3.5 text-red-400 shrink-0" /> {exc}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ TIMELINE — Chi Siamo ═══ */}
      <section id="chi-siamo" className="py-24 mesh-gradient">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div className="sticky top-32">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-widest mb-4">
                La Nostra Storia
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-zinc-900 tracking-tight mb-6">
                Dal 1981, un Gruppo che <span className="text-emerald-600">cresce.</span>
              </h2>
              <p className="text-lg text-zinc-500 leading-relaxed mb-8">
                Guidato da Luciano e dai suoi due figli, il Gruppo Spaggiari è cresciuto da una piccola azienda di espurghi civili a leader nel settore dei servizi ambientali con 3 aziende, 5 sedi e oltre 110 dipendenti.
              </p>
              <div className="flex flex-wrap gap-3">
                {['Spaggiari Espurghi Srl', 'L\'Espurgo Srl', 'Ambiente Po Srl'].map(company => (
                  <span key={company} className="px-4 py-2 rounded-full bg-white border border-zinc-200 text-sm font-bold text-zinc-700 shadow-sm">{company}</span>
                ))}
              </div>
            </div>

            <div className="space-y-0">
              {TIMELINE.map((item, idx) => (
                <motion.div key={idx} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }}
                  className="relative pl-12 pb-12 last:pb-0">
                  {/* Vertical line */}
                  {idx < TIMELINE.length - 1 && <div className="absolute left-[18px] top-10 bottom-0 w-0.5 bg-emerald-200"></div>}
                  {/* Dot */}
                  <div className="absolute left-0 top-1 w-9 h-9 rounded-full bg-emerald-600 flex items-center justify-center text-white text-xs font-black shadow-lg shadow-emerald-600/30">
                    {item.year.slice(2)}
                  </div>
                  <div className="bg-white rounded-2xl p-6 border border-zinc-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-1">{item.year}</div>
                    <h4 className="text-lg font-bold text-zinc-900 mb-2">{item.title}</h4>
                    <p className="text-zinc-500 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FLEET — Parco Mezzi ═══ */}
      <section id="parco-mezzi" className="py-24 mesh-dark text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-4">
              Parco Mezzi
            </div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
              <span className="text-emerald-400">60+</span> Mezzi Specializzati
            </h2>
            <p className="text-white/60 text-lg">Una flotta completa per ogni esigenza ambientale.</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {FLEET.map((item, idx) => (
              <motion.div key={idx} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: idx * 0.05 }}
                className="glass-dark rounded-2xl p-6 text-center hover:bg-white/10 transition-all group cursor-default">
                <div className={`text-5xl font-black bg-gradient-to-br ${item.color} bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform`}>
                  {item.count}
                </div>
                <div className="text-white/70 font-semibold text-sm">{item.name}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ TESTIMONIALS ═══ */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 text-amber-700 text-xs font-bold uppercase tracking-widest mb-4">
              Dicono di Noi
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-zinc-900 tracking-tight">
              La fiducia dei nostri <span className="text-emerald-600">clienti.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TESTIMONIALS.map((t, idx) => (
              <motion.div key={idx} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }}
                className="rounded-3xl border border-zinc-100 p-7 hover:shadow-lg hover:border-emerald-100 transition-all bg-white">
                <div className="flex gap-0.5 text-amber-400 mb-4">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-zinc-600 text-sm leading-relaxed mb-6 font-medium">"{t.text}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-zinc-50">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white font-bold text-sm">{t.name.charAt(0)}</div>
                  <div>
                    <div className="font-bold text-zinc-900 text-sm">{t.name}</div>
                    <div className="text-xs text-zinc-400 flex items-center gap-1"><MapPin className="w-3 h-3" /> {t.loc}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ AREAS ═══ */}
      <section className="py-20 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-white rounded-3xl border border-zinc-100 p-10 md:p-14 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div>
                <h3 className="text-2xl font-black text-zinc-900 mb-3">Zone Coperte</h3>
                <p className="text-zinc-500 text-sm leading-relaxed mb-4">5 sedi operative nel nord e centro Italia. Raggiungiamo qualsiasi luogo.</p>
                <div className="flex items-center gap-2 text-emerald-600 font-bold text-sm">
                  <Truck className="w-4 h-4" /> Flotta Dedicata
                </div>
              </div>
              <div className="lg:col-span-2 grid grid-cols-3 sm:grid-cols-4 gap-3">
                {AREAS.map((area, idx) => (
                  <div key={idx} className="flex items-center gap-2 px-3 py-2 rounded-xl bg-zinc-50 border border-zinc-100">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                    <span className="text-sm font-semibold text-zinc-700">{area}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FAQ ═══ */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-widest mb-4">
              FAQ
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-zinc-900 tracking-tight">Domande frequenti.</h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => (
              <div key={idx} className="rounded-2xl border border-zinc-100 overflow-hidden hover:border-emerald-100 transition-colors">
                <button onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-zinc-50/50 transition-colors">
                  <span className="font-bold text-zinc-900 text-sm pr-4">{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 shrink-0 text-emerald-600 transition-transform duration-300 ${openFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {openFaq === idx && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}
                      className="overflow-hidden">
                      <p className="px-5 pb-5 text-zinc-500 text-sm leading-relaxed">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA ═══ */}
      <section className="py-20 mesh-gradient">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-zinc-900 tracking-tight mb-6">
            Hai bisogno di un <span className="text-emerald-600">intervento?</span>
          </h2>
          <p className="text-lg text-zinc-500 mb-10 max-w-xl mx-auto">
            I nostri 110+ operatori e 60+ mezzi sono pronti. Preventivi trasparenti, interventi rapidi, documentazione completa.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+390522694720" className="group flex items-center justify-center gap-3 bg-emerald-600 text-white px-10 py-5 rounded-2xl font-bold text-xl hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-600/25 hover:-translate-y-1">
              <Phone className="w-6 h-6" /> 0522 694720
            </a>
            <a href="mailto:info@gruppospaggiari.it" className="flex items-center justify-center gap-3 px-10 py-5 bg-white text-zinc-800 rounded-2xl font-bold text-xl border border-zinc-200 hover:bg-zinc-50 transition-all shadow-sm">
              ✉️ Scrivici
            </a>
          </div>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer id="contatti" className="bg-zinc-900 pt-16 pb-8 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <img src="/logo.png" alt="Gruppo Spaggiari" className="h-16 md:h-20 bg-white/95 p-2 rounded-xl shadow-lg mb-6" />
              <p className="text-zinc-400 text-sm leading-relaxed max-w-md mb-6">
                Leader nei servizi ambientali dal 1981. Spurgo, gestione rifiuti, videoispezioni e pronto intervento nel nord e centro Italia.
              </p>
              <div className="flex gap-3">
                {['Spaggiari Espurghi', 'L\'Espurgo', 'Ambiente Po'].map(c => (
                  <span key={c} className="text-xs font-bold text-zinc-500 bg-zinc-800 px-3 py-1 rounded-full">{c}</span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-bold text-sm uppercase tracking-wider mb-5 text-zinc-300">Sedi</h4>
              <ul className="space-y-3 text-zinc-400 text-sm">
                <li className="flex items-start gap-2"><MapPin className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />Via Sant'Orsola, 7 — Correggio (RE)</li>
                <li className="flex items-start gap-2"><MapPin className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />Via del Tappezziere, 2/2 — Bologna</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-sm uppercase tracking-wider mb-5 text-zinc-300">Contatti</h4>
              <ul className="space-y-3 text-zinc-400 text-sm">
                <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-emerald-500" />0522 694720</li>
                <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-emerald-500" />0522 942438</li>
                <li className="flex items-center gap-2"><span className="text-sm">✉️</span> info@gruppospaggiari.it</li>
              </ul>
            </div>
          </div>
          <div className="pt-6 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-zinc-500 text-xs">© {new Date().getFullYear()} Gruppo Spaggiari — Spaggiari Espurghi Srl • P.IVA DUMMY_12345 • Consorzio Stabile AmbientEmilia</p>
            <div className="flex gap-5 text-xs text-zinc-500">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>

      {/* ═══ WHATSAPP FLOATING BUTTON ═══ */}
      <a
        href="https://wa.me/390522694720?text=Buongiorno%2C%20vorrei%20informazioni%20sui%20vostri%20servizi."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contattaci su WhatsApp"
        className="fixed bottom-6 right-6 z-50 group"
      >
        {/* Pulse ring */}
        <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-25 group-hover:opacity-40"></span>
        {/* Button */}
        <span className="relative flex items-center justify-center w-16 h-16 bg-[#25D366] rounded-full shadow-2xl shadow-green-500/30 hover:shadow-green-500/50 hover:scale-110 transition-all duration-300 cursor-pointer">
          <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
        </span>
        {/* Tooltip */}
        <span className="absolute right-20 top-1/2 -translate-y-1/2 bg-zinc-900 text-white text-sm font-semibold px-4 py-2 rounded-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-lg">
          Scrivici su WhatsApp
          <span className="absolute right-[-6px] top-1/2 -translate-y-1/2 w-3 h-3 bg-zinc-900 rotate-45"></span>
        </span>
      </a>
    </div>
  );
}
