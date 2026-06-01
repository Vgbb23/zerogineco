import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import {
  ArrowRight,
  BatteryLow,
  ChevronDown,
  Droplets,
  Flame,
  Heart,
  Leaf,
  Menu,
  Pill,
  ShieldCheck,
  Star,
  Timer,
  TrendingUp,
  X,
  Zap,
  Activity,
  CircleDot,
  Check,
} from 'lucide-react';
import { BRAND, OFFERS, type Offer } from '../config/product';
import { OptimizedImage } from './OptimizedImage';
import { BrandLogo } from './BrandLogo';

const PARTICLES = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: `${(i * 17 + 7) % 100}%`,
  top: `${(i * 23 + 11) % 100}%`,
  delay: `${(i % 8) * 0.7}s`,
  duration: `${6 + (i % 5)}s`,
}));

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState({ minutes: 14, seconds: 59 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { minutes: prev.minutes - 1, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-green-500/30 bg-green-950/50 text-green-200 text-xs font-semibold tracking-wide"
    >
      <Timer size={14} className="text-green-400 animate-pulse" />
      <span>
        Oferta especial expira em{' '}
        <strong className="text-white tabular-nums">
          {timeLeft.minutes.toString().padStart(2, '0')}:{timeLeft.seconds.toString().padStart(2, '0')}
        </strong>
      </span>
    </motion.div>
  );
};

type FadeInProps = React.ComponentProps<typeof motion.div> & {
  delay?: number;
};

const FadeIn = ({ children, className = '', delay = 0, ...rest }: FadeInProps) => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const links = [
    { href: '#solucao', label: 'Mecanismo' },
    { href: '#beneficios', label: 'Benefícios' },
    { href: '#oferta', label: 'Oferta' },
    { href: '#faq', label: 'FAQ' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-nav py-2">
      <motion.div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
        <a href="#" className="flex items-center gap-3">
          <BrandLogo className="h-10 md:h-11 w-auto max-w-[180px]" priority />
          <span className="text-[9px] text-slate-400 uppercase tracking-[0.2em] hidden sm:block">{BRAND.company}</span>
        </a>

        <div className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-xs font-semibold uppercase tracking-wider text-slate-300 hover:text-white transition-colors">
              {l.label}
            </a>
          ))}
          <a href="#oferta" className="btn-cta text-xs py-2.5 px-5 !rounded-lg">
            Comprar
          </a>
        </div>

        <button type="button" onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 text-white" aria-label="Menu">
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </motion.div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#031008]/98 border-b border-white/10 overflow-hidden"
          >
            <div className="px-5 py-4 flex flex-col gap-3">
              {links.map((l) => (
                <a key={l.href} href={l.href} onClick={() => setIsMenuOpen(false)} className="font-semibold text-slate-200 uppercase text-sm py-2">
                  {l.label}
                </a>
              ))}
              <a href="#oferta" onClick={() => setIsMenuOpen(false)} className="btn-cta text-center mt-2">
                Comprar Agora
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section className="relative min-h-[100dvh] flex items-center bg-mesh overflow-x-hidden pt-20 pb-16">
    <motion.div className="particles">
      {PARTICLES.map((p) => (
        <span key={p.id} className="particle" style={{ left: p.left, top: p.top, animationDelay: p.delay, animationDuration: p.duration }} />
      ))}
    </motion.div>

    <div className="max-w-6xl mx-auto px-4 w-full relative z-10">
      <div className="flex flex-col items-center text-center w-full sm:max-w-2xl sm:mx-auto">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-green-400 text-xs font-semibold uppercase tracking-[0.25em] mb-4"
          >
            {BRAND.company}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-bold leading-[1.1] text-white mb-6"
          >
            Recupere sua{' '}
            <span className="text-gradient">autoestima e confiança</span>{' '}
            para tirar a camiseta sem vergonha
          </motion.h1>

          <div className="relative mb-6 sm:mb-8 w-full flex justify-center">
            <div className="relative flex justify-center items-center w-[92vw] max-w-[min(92vw,28rem)] sm:w-full sm:max-w-lg md:max-w-xl mx-auto">
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-[85vw] max-w-md h-[40dvh] sm:w-72 sm:h-72 md:w-96 md:h-96 rounded-full bg-green-500/20 blur-3xl" />
            </div>
            <OptimizedImage
              src={BRAND.productImage}
              alt={BRAND.name}
              className="relative z-10 block mx-auto w-full h-auto min-h-[40dvh] max-h-[52dvh] sm:min-h-0 sm:max-h-none object-contain object-center drop-shadow-2xl"
              priority
            />
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-slate-300 text-base md:text-lg leading-relaxed mb-6"
          >
            Fórmula natural com <strong className="text-white">11 ativos selecionados</strong> para apoiar o equilíbrio hormonal masculino, auxiliar no controle do estrogênio e favorecer um peitoral com aparência mais firme.
          </motion.p>

          <motion.div className="flex flex-wrap justify-center gap-2 mb-6">
            {['Sem cirurgia', 'Fórmula natural', 'Uso diário'].map((badge) => (
              <span key={badge} className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border border-green-500/30 bg-green-950/40 text-green-200">
                {badge}
              </span>
            ))}
          </motion.div>

          <motion.div className="mb-6 flex justify-center">
            <CountdownTimer />
          </motion.div>

          <motion.a
            href="#oferta"
            className="btn-cta btn-cta-pulse w-full sm:w-auto mb-4"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Quero cuidar do meu peitoral <ArrowRight size={18} />
          </motion.a>

          <motion.p className="text-slate-500 text-xs flex items-center justify-center gap-2">
            <ShieldCheck size={14} className="text-green-400" />
            Suplemento natural • Sem medicamento controlado
          </motion.p>
      </div>
    </div>
  </section>
);

const PainSection = () => {
  const symptoms = [
    { icon: BatteryLow, title: 'Vergonha de tirar a camiseta', desc: 'Praia, piscina e vestiário viram momentos de tensão.' },
    { icon: Heart, title: 'Insegurança na intimidade', desc: 'A preocupação com o peitoral atrapalha sua confiança.' },
    { icon: Flame, title: 'Treino que não resolve', desc: 'Mesmo com dieta e academia, o volume no peito continua incomodando.' },
    { icon: TrendingUp, title: 'Roupas para esconder', desc: 'Você escolhe peças largas e escuras para disfarçar a região.' },
    { icon: Activity, title: 'Autoestima abalada', desc: 'Olhares, comentários e comparações pesam mais do que deveriam.' },
  ];

  return (
    <section className="py-16 md:py-24 bg-section-dark relative">
      <motion.div className="max-w-6xl mx-auto px-4">
        <FadeIn className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            A ginecomastia está afetando sua autoestima?
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm md:text-base">
            Muitos homens sofrem em silêncio com o volume no peito e procuram uma alternativa natural antes de pensar em procedimentos invasivos.
          </p>
        </FadeIn>

        <motion.div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {symptoms.map((s, i) => (
            <FadeIn key={s.title} delay={i * 0.08}>
              <motion.div className="card-premium p-6 h-full group">
                <div className="w-11 h-11 rounded-xl bg-green-950/80 border border-green-500/20 flex items-center justify-center mb-4 group-hover:border-green-400/40 transition-colors">
                  <s.icon size={20} className="text-green-400" />
                </div>
                <h3 className="font-display text-lg font-bold text-white mb-2">{s.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            </FadeIn>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

const TruthSection = () => {
  const causes = [
    'Queda natural de testosterona após os 30 anos',
    'Aumento de gordura corporal, que pode favorecer a conversão hormonal',
    'Exposição frequente a plásticos, industrializados e outros xenoestrogênios',
    'Uso de anabolizantes, medicamentos ou ciclos mal orientados',
    'Estresse crônico, sono ruim e rotina que prejudica o equilíbrio masculino',
  ];

  return (
    <section className="py-16 md:py-24 bg-mesh relative overflow-hidden">
      <motion.div className="absolute inset-0 bg-gradient-to-b from-transparent via-green-950/10 to-transparent pointer-events-none" />
      <motion.div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <FadeIn>
            <p className="text-green-400 text-xs font-semibold uppercase tracking-[0.2em] mb-3">A verdade por trás do incômodo</p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-white leading-tight mb-6">
              Por que o seu peito cresceu?
            </h2>
            <div className="space-y-5 text-slate-300 text-sm md:text-base leading-relaxed">
              <p>
                A ginecomastia não é frescura e não é apenas falta de treino. Em muitos homens, o incômodo no peitoral está ligado a desequilíbrios hormonais e ao acúmulo de gordura na região.
              </p>
              <p>
                Quando o organismo fica mais exposto ao estrogênio e a testosterona perde força, o peito pode ganhar volume, sensibilidade e aparência inchada. Por isso, academia e dieta nem sempre resolvem sozinhas.
              </p>
            </div>

            <ul className="mt-7 space-y-3">
              {causes.map((cause) => (
                <li key={cause} className="flex items-start gap-3 text-sm text-slate-300">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-green-400 shadow-[0_0_14px_rgba(74,222,128,0.8)] shrink-0" />
                  <span>{cause}</span>
                </li>
              ))}
            </ul>

            <p className="mt-7 text-slate-300 text-sm md:text-base leading-relaxed">
              A proposta do Zero Gineco é apoiar uma rotina natural de cuidado, com ativos selecionados para auxiliar o equilíbrio hormonal masculino e a confiança com o próprio corpo.
            </p>
          </FadeIn>

          <FadeIn delay={0.12}>
            <div className="relative">
              <div className="absolute -inset-4 rounded-[2rem] bg-green-500/10 blur-2xl" />
              <OptimizedImage
                src="https://i.ibb.co/27w4jbxR/image.png"
                alt="Comparativo visual sobre ginecomastia masculina"
                className="relative aspect-square w-full rounded-3xl border border-white/10 object-cover shadow-2xl shadow-green-950/40"
              />
            </div>
          </FadeIn>
        </div>
      </motion.div>
    </section>
  );
};

const SolutionSection = () => {
  const pillars = [
    {
      icon: Droplets,
      title: 'Controle do estrogênio',
      ingredient: 'DIM + I3C',
      desc: 'Ativos de crucíferas que dão suporte ao metabolismo do estrogênio e ajudam o organismo a manter um equilíbrio hormonal mais favorável.',
      color: 'from-green-600/20 to-green-900/10',
    },
    {
      icon: Zap,
      title: 'Suporte à testosterona',
      ingredient: 'Zinco + Boro + D3',
      desc: 'Minerais e vitaminas essenciais que participam de processos ligados à testosterona, vitalidade e funcionamento masculino.',
      color: 'from-emerald-600/20 to-emerald-900/10',
    },
    {
      icon: CircleDot,
      title: 'Eliminação natural',
      ingredient: 'CDG + Piperina',
      desc: 'Compostos pensados para apoiar fígado, intestino e absorção dos ativos, favorecendo uma rotina de cuidado mais completa.',
      color: 'from-slate-600/20 to-slate-900/10',
    },
  ];

  return (
    <section id="solucao" className="py-16 md:py-24 bg-mesh relative overflow-hidden">
      <motion.div className="max-w-6xl mx-auto px-4">
        <FadeIn className="text-center mb-14">
          <p className="text-green-400 text-xs font-semibold uppercase tracking-[0.2em] mb-3">Como a fórmula atua</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
            {BRAND.name} age em{' '}
            <span className="text-gradient">3 pilares</span> do equilíbrio masculino
          </h2>
        </FadeIn>

        <motion.div className="grid md:grid-cols-3 gap-6">
          {pillars.map((p, i) => (
            <FadeIn key={p.title} delay={i * 0.12}>
              <motion.div
                className={`card-premium p-8 h-full bg-gradient-to-b ${p.color} relative overflow-hidden`}
                whileHover={{ y: -4 }}
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-green-500/5 rounded-full blur-2xl" />
                <div className="w-14 h-14 rounded-2xl bg-green-600/20 border border-green-500/30 flex items-center justify-center mb-6">
                  <p.icon size={26} className="text-green-300" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-green-400">{p.ingredient}</span>
                <h3 className="font-display text-2xl font-bold text-white mt-1 mb-3">{p.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{p.desc}</p>
              </motion.div>
            </FadeIn>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

const BenefitsSection = () => {
  const benefits = [
    {
      icon: ShieldCheck,
      title: 'Equilíbrio hormonal',
      desc: 'Suporte natural para homens que querem cuidar da raiz do incômodo.',
    },
    {
      icon: Droplets,
      title: 'Controle do estrogênio',
      desc: 'Ativos selecionados para apoiar o metabolismo estrogênico masculino.',
    },
    {
      icon: Activity,
      title: 'Peitoral mais firme',
      desc: 'Ajuda na rotina de cuidado para uma aparência mais seca e confiante.',
    },
    {
      icon: Heart,
      title: 'Mais segurança',
      desc: 'Volte a se sentir melhor em praia, piscina, academia e intimidade.',
    },
    {
      icon: Leaf,
      title: '11 ativos naturais',
      desc: 'Fórmula completa com nutrientes, minerais e extratos vegetais.',
    },
    {
      icon: Zap,
      title: 'Sem cirurgia',
      desc: 'Uma alternativa prática, sem cortes, agulhas ou recuperação invasiva.',
    },
  ];

  return (
    <section id="beneficios" className="py-16 md:py-24 bg-section-dark">
      <motion.div className="max-w-6xl mx-auto px-4">
        <FadeIn className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-3">
            Benefícios para voltar a se sentir seguro
          </h2>
          <p className="text-slate-400 text-sm md:text-base">{BRAND.tagline}</p>
        </FadeIn>

        <motion.div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {benefits.map((benefit, i) => (
            <FadeIn key={benefit.title} delay={i * 0.06}>
              <motion.div
                className="card-premium group relative h-full overflow-hidden p-6 md:p-7"
                whileHover={{ y: -4 }}
              >
                <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-green-500/10 blur-2xl transition-opacity group-hover:opacity-90" />
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-green-400/30 bg-gradient-to-br from-green-500/25 to-green-950/40 shadow-lg shadow-green-950/30">
                  <benefit.icon size={22} className="text-green-300" />
                </div>
                <h3 className="font-display text-xl font-bold text-white mb-2">{benefit.title}</h3>
                <p className="text-sm leading-relaxed text-slate-400">{benefit.desc}</p>
              </motion.div>
            </FadeIn>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

const HowItWorksSection = () => {
  const steps = [
    { num: '01', title: 'Uso diário', desc: 'Você inclui as cápsulas na rotina para fornecer ao corpo os ativos da fórmula.' },
    { num: '02', title: 'Suporte hormonal', desc: 'A combinação apoia vias naturais relacionadas ao metabolismo do estrogênio e à testosterona.' },
    { num: '03', title: 'Confiança gradual', desc: 'Com constância, o objetivo é favorecer mais controle, segurança e conforto com o próprio corpo.' },
  ];

  return (
    <section className="py-16 md:py-24 bg-mesh">
      <motion.div className="max-w-6xl mx-auto px-4">
        <FadeIn className="mb-10 md:mb-14">
          <OptimizedImage
            src={BRAND.howItWorksImage}
            alt="Como funciona o Zero Gineco"
            className="w-full max-w-3xl mx-auto rounded-2xl shadow-2xl shadow-green-900/30 border border-white/10"
          />
        </FadeIn>

        <FadeIn className="text-center mb-14">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white">Como funciona</h2>
          <p className="text-slate-400 mt-3 text-sm md:text-base">Um cuidado natural, prático e integrado à sua rotina.</p>
        </FadeIn>

        <motion.div className="relative">
          <motion.div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-px timeline-line" />
          <motion.div className="grid md:grid-cols-3 gap-8 md:gap-4">
            {steps.map((step, i) => (
              <FadeIn key={step.num} delay={i * 0.15} className="relative text-center">
                <motion.div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-green-600 to-green-800 flex items-center justify-center font-display text-xl font-bold text-white mb-5 shadow-lg shadow-green-600/30 relative z-10">
                  {step.num}
                </motion.div>
                <h3 className="font-display text-xl font-bold text-white mb-2">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed max-w-xs mx-auto">{step.desc}</p>
              </FadeIn>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

const CompositionSection = () => {
  const ingredients = [
    {
      name: 'DIM + I3C',
      subtitle: 'Metabolismo do estrogênio',
      desc: 'Derivados de crucíferas usados em fórmulas de suporte ao equilíbrio estrogênico masculino.',
    },
    {
      name: 'Zinco + Boro + Vitamina D3',
      subtitle: 'Suporte hormonal masculino',
      desc: 'Micronutrientes importantes para processos naturais ligados à testosterona, vitalidade e equilíbrio metabólico.',
    },
    {
      name: 'Ashwagandha + CDG + Piperina',
      subtitle: 'Rotina completa de suporte',
      desc: 'Combinação pensada para apoiar resposta ao estresse, eliminação natural e melhor aproveitamento dos ativos.',
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-section-dark">
      <motion.div className="max-w-6xl mx-auto px-4">
        <FadeIn className="text-center mb-12">
          <p className="text-green-400 text-xs font-semibold uppercase tracking-[0.2em] mb-2">Composição</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white">11 ativos em uma fórmula completa</h2>
        </FadeIn>

        <motion.div className="grid md:grid-cols-3 gap-6">
          {ingredients.map((ing, i) => (
            <FadeIn key={ing.name} delay={i * 0.1}>
              <motion.div className="card-premium p-7 h-full border-t-2 border-t-green-500/50">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-green-950 flex items-center justify-center">
                    <Pill size={18} className="text-green-400" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">{ing.name}</h3>
                    <p className="text-[10px] text-green-400 uppercase tracking-wider font-medium">{ing.subtitle}</p>
                  </div>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">{ing.desc}</p>
              </motion.div>
            </FadeIn>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

const TestimonialsSection = () => {
  const reviews = [
    { text: 'Eu evitava praia e piscina por vergonha do peito. Depois que comecei o cuidado, me senti muito mais seguro.', name: 'Marcos', age: '34 anos' },
    { text: 'Treinava e fazia dieta, mas o incômodo continuava. A proposta do Zero Gineco fez sentido para mim.', name: 'Rafael', age: '41 anos' },
    { text: 'Comprei o tratamento completo porque queria constância. Gostei da fórmula e da praticidade no dia a dia.', name: 'Diego', age: '28 anos' },
    { text: 'A maior mudança foi na confiança. Parei de escolher roupa só para esconder o peitoral.', name: 'Thiago', age: '37 anos' },
  ];

  return (
    <section className="py-16 md:py-24 bg-mesh">
      <motion.div className="max-w-6xl mx-auto px-4">
        <FadeIn className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white">Homens que decidiram parar de esconder o peito</h2>
        </FadeIn>

        <motion.div className="grid sm:grid-cols-2 gap-4">
          {reviews.map((r, i) => (
            <FadeIn key={r.name} delay={i * 0.08}>
              <motion.div className="card-premium p-6">
                <div className="flex gap-0.5 text-amber-400 mb-4">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={14} fill="currentColor" />
                  ))}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed mb-4">&ldquo;{r.text}&rdquo;</p>
                <p className="text-white font-semibold text-sm">
                  — {r.name}, <span className="text-slate-500 font-normal">{r.age}</span>
                </p>
              </motion.div>
            </FadeIn>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

const GuaranteeSection = () => (
  <section className="py-12 bg-section-dark border-y border-white/5">
    <motion.div className="max-w-3xl mx-auto px-4 text-center">
      <FadeIn>
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-green-600/30 to-green-900/20 border-2 border-green-500/40 mb-6">
          <ShieldCheck size={36} className="text-green-400" />
        </div>
        <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-3">Risco zero por 30 dias</h2>
        <p className="text-slate-400 text-sm md:text-base leading-relaxed">
          Use o Zero Gineco por 30 dias. Se você não ficar satisfeito com a experiência, entre em contato para receber atendimento e solicitar sua garantia.
        </p>
      </FadeIn>
    </motion.div>
  </section>
);

const PricingSection = ({ onSelectOffer }: { onSelectOffer: (offer: Offer) => void }) => (
  <section id="oferta" className="py-16 md:py-24 bg-mesh relative">
    <motion.div className="max-w-6xl mx-auto px-4">
      <FadeIn className="text-center mb-12">
        <p className="text-green-400 text-xs font-semibold uppercase tracking-[0.2em] mb-2">Oferta exclusiva</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-3">Escolha seu kit e comece hoje</h2>
        <p className="text-slate-400 text-sm">Tratamento completo recomendado: 2 a 3 potes • Pagamento 100% seguro via PIX</p>
      </FadeIn>

      <motion.div className="flex flex-col md:flex-row gap-5 md:items-stretch">
        {OFFERS.map((offer) => (
          <FadeIn key={offer.id} className="flex-1">
            <motion.div
              className={`card-premium p-6 h-full flex flex-col relative ${
                offer.popular ? 'border-green-500/50 ring-2 ring-green-500/30 md:scale-[1.03] z-10' : ''
              }`}
            >
              {offer.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-green-600 to-green-500 text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1 rounded-full">
                  Mais vendido
                </span>
              )}

              <h3 className="font-display text-xl font-bold text-white text-center mb-4">{offer.name}</h3>
              <OptimizedImage
                src={offer.image}
                alt={offer.name}
                className={`mx-auto object-contain mb-4 ${
                  offer.id === 2 ? 'h-44 md:h-48' : offer.id === 3 ? 'h-48 md:h-52' : 'h-36'
                }`}
              />

              <div className="text-center mb-6">
                <p className="text-slate-500 line-through text-sm">De R$ {offer.originalPrice}</p>
                <div className="flex items-baseline justify-center gap-1 mt-1">
                  <span className="text-lg text-green-300 font-semibold">R$</span>
                  <span className="font-display text-5xl font-bold text-white">{offer.price.split(',')[0]}</span>
                  <span className="text-2xl font-bold text-white">,{offer.price.split(',')[1]}</span>
                </div>
              </div>

              <ul className="space-y-2 mb-6 flex-1">
                <li className="flex items-center gap-2 text-xs text-slate-300">
                  <Check size={14} className="text-green-400 shrink-0" /> {offer.capsules}
                </li>
                <li className="flex items-center gap-2 text-xs text-slate-300">
                  <Check size={14} className="text-green-400 shrink-0" /> Envio imediato para todo Brasil
                </li>
                <li className="flex items-center gap-2 text-xs text-slate-300">
                  <Check size={14} className="text-green-400 shrink-0" /> Garantia de 30 dias
                </li>
              </ul>

              <button
                type="button"
                onClick={() => onSelectOffer(offer)}
                className="btn-cta w-full"
              >
                Comprar agora
              </button>
            </motion.div>
          </FadeIn>
        ))}
      </motion.div>

      <FadeIn className="mt-8 text-center">
        <p className="text-slate-500 text-xs flex items-center justify-center gap-2">
          <ShieldCheck size={14} className="text-green-400" />
          Pagamento 100% seguro • Dados criptografados
        </p>
      </FadeIn>
    </motion.div>
  </section>
);

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const questions = [
    {
      q: 'O Zero Gineco funciona para qualquer caso?',
      a: 'A fórmula foi pensada para homens que buscam suporte natural ao equilíbrio hormonal e ao metabolismo do estrogênio. Casos persistentes, dolorosos ou antigos devem ser avaliados por um médico.',
    },
    {
      q: 'Em quanto tempo posso perceber mudanças?',
      a: 'Muitos homens relatam percepção gradual entre 3 e 6 semanas de uso contínuo. Resultados variam conforme organismo, rotina, alimentação e grau do incômodo.',
    },
    {
      q: 'Como devo tomar?',
      a: 'A recomendação é seguir o modo de uso indicado no rótulo. Para uma rotina completa, mantenha constância diária e boa hidratação.',
    },
    {
      q: 'Tem contraindicação?',
      a: 'Pessoas com condições de saúde, uso contínuo de medicamentos ou sensibilidade a algum componente devem consultar um profissional antes do uso. Em caso de reação, suspenda o consumo.',
    },
    {
      q: 'Precisa de receita?',
      a: 'Não. O Zero Gineco é um suplemento alimentar de venda livre. Ele não substitui avaliação ou orientação médica.',
    },
  ];

  return (
    <section id="faq" className="py-16 md:py-24 bg-section-dark">
      <motion.div className="max-w-2xl mx-auto px-4">
        <FadeIn className="text-center mb-10">
          <h2 className="font-display text-3xl font-bold text-white">Perguntas frequentes</h2>
        </FadeIn>

        <motion.div className="space-y-3">
          {questions.map((item, i) => (
            <FadeIn key={item.q} delay={i * 0.05}>
              <motion.div className="card-premium overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left font-semibold text-sm text-white"
                >
                  {item.q}
                  <ChevronDown size={18} className={`text-green-400 transition-transform shrink-0 ml-2 ${openIndex === i ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-slate-400 text-sm leading-relaxed border-t border-white/5 pt-4 faq-answer">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </FadeIn>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

const FinalCTA = () => (
  <section className="py-20 bg-mesh relative overflow-hidden">
    <motion.div className="absolute inset-0 bg-gradient-to-t from-green-900/20 to-transparent pointer-events-none" />
    <motion.div className="max-w-3xl mx-auto px-4 text-center relative z-10">
      <FadeIn>
        <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-6">
          Chega de esconder o peito
        </h2>
        <p className="text-slate-400 mb-8 text-sm md:text-base">
          Escolha seu kit de Zero Gineco e comece uma rotina natural para recuperar confiança, segurança e controle sobre o próprio corpo.
        </p>
        <a href="#oferta" className="btn-cta btn-cta-pulse text-base px-10 py-5">
          Comprar {BRAND.name} com desconto <ArrowRight size={20} />
        </a>
      </FadeIn>
    </motion.div>
  </section>
);

const Marquee = () => (
  <div className="bg-[#030a14] py-3 overflow-hidden border-y border-white/5">
    <div className="flex whitespace-nowrap animate-marquee">
      {[1, 2].map((g) => (
        <div key={g} className="flex items-center">
          {['SEM CIRURGIA', 'FÓRMULA NATURAL', 'EQUILÍBRIO HORMONAL', 'AUTOESTIMA', '11 ATIVOS', 'ZERO GINECO'].map((t) => (
            <span key={`${g}-${t}`} className="mx-6 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500 flex items-center gap-2">
              <Leaf size={12} className="text-green-500" /> {t}
            </span>
          ))}
        </div>
      ))}
    </div>
  </div>
);

const Footer = () => (
  <footer className="bg-[#030a14] py-12 border-t border-white/5">
    <motion.div className="max-w-6xl mx-auto px-4 text-center">
      <div className="flex flex-col items-center gap-3 mb-4">
        <BrandLogo className="h-12 md:h-14 w-auto max-w-[220px] mx-auto" />
      </div>
      <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-6">{BRAND.company}</p>
      <p className="text-[10px] text-slate-600 leading-relaxed max-w-lg mx-auto uppercase tracking-wide">
        Este produto não substitui orientação médica. Resultados podem variar de pessoa para pessoa. Suplemento alimentar. Não é medicamento.
      </p>
      <p className="text-[10px] text-slate-600 mt-6">© {new Date().getFullYear()} {BRAND.company}. Todos os direitos reservados.</p>
    </motion.div>
  </footer>
);

const StickyCTA = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="sticky-cta"
        >
          <a href="#oferta" className="btn-cta w-full text-center text-sm py-3.5">
            Comprar com desconto
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface LandingPageProps {
  onSelectOffer: (offer: Offer) => void;
}

export default function LandingPage({ onSelectOffer }: LandingPageProps) {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <Marquee />
      <PainSection />
      <TruthSection />
      <SolutionSection />
      <BenefitsSection />
      <HowItWorksSection />
      <CompositionSection />
      <TestimonialsSection />
      <PricingSection onSelectOffer={onSelectOffer} />
      <GuaranteeSection />
      <FAQSection />
      <FinalCTA />
      <Footer />
      <StickyCTA />
    </div>
  );
}
