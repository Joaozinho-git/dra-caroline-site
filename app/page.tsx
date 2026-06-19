"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { Smile, Sparkles, Heart, ShieldCheck } from "lucide-react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const heroContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.14, delayChildren: 0.1 },
  },
};

const cardsContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const revealProps = {
  variants: fadeUp,
  initial: "hidden",
  whileInView: "visible",
  viewport: { once: true, amount: 0.3 },
} as const;

const WHATSAPP_URL =
  "https://wa.me/5554996080230?text=Olá!%20Vim%20pelo%20site%20e%20gostaria%20de%20agendar%20uma%20avaliação";

const heroWords = "Quando você gosta do seu sorriso, tudo muda.".split(" ");

const reasons = [
  {
    icon: Smile,
    text: "Vontade de alinhar o sorriso e sorrir sem pensar duas vezes.",
  },
  {
    icon: ShieldCheck,
    text: "Manter a saúde bucal em dia, sem aquela sensação de consultório.",
  },
  {
    icon: Sparkles,
    text: "Realçar seus traços com naturalidade, sem exageros.",
  },
];

const services = [
  {
    title: "Ortodontia",
    subtitle: "O sorriso que você usa sem pensar duas vezes",
    description:
      "Alinhamento personalizado, do primeiro encontro ao resultado que te faz sorrir de verdade. Aparelho fixo, móvel ou alinhadores — o caminho certo para o seu caso.",
    href: "/servicos/ortodontia",
    icon: Smile,
  },
  {
    title: "Clínica Geral",
    subtitle: "Saúde bucal sem complicação",
    description:
      "Prevenção e cuidado constante para você nunca mais adiar o que sempre quis resolver. Limpeza, clareamento e restaurações com leveza.",
    href: "/servicos/clinica-geral",
    icon: Sparkles,
  },
  {
    title: "Harmonização Facial",
    subtitle: "Realce o que já é seu",
    description:
      "Procedimentos discretos que trazem equilíbrio ao rosto, com a naturalidade que você merece. Sem mudar quem você é, revelando a sua melhor versão.",
    href: "/servicos/harmonizacao",
    icon: Heart,
  },
];

const pillars = [
  {
    title: "Experiência que se vê",
    text: "+10 anos de prática e especialização em Ortodontia pelo IGPGO.",
  },
  {
    title: "Sem linha de produção",
    text: "Seu tempo é respeitado. Cada caso recebe a atenção que merece.",
  },
  {
    title: "Um olhar completo",
    text: "Sorriso e rosto pensados em conjunto, nunca separados.",
  },
];

// Ative quando houver depoimentos reais (não inventar).
const SHOW_TESTIMONIALS = false;
const testimonials: { quote: string; name: string }[] = [];

export default function Home() {
  return (
    <>
      {/* 1. HERO */}
      <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-gradient-to-br from-[#A68A6E] to-[#8A7058]">
        {/* Placeholder da foto (cor sólida) + overlay gradiente (mais escuro embaixo) */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/25 to-black/60" />

        <motion.div
          variants={heroContainer}
          initial="hidden"
          animate="visible"
          className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6"
        >
          <motion.p
            variants={fadeUp}
            className="text-xs font-medium uppercase tracking-[0.25em] text-taupe sm:text-sm"
          >
            Odontologia &amp; Harmonização Facial · Vacaria/RS
          </motion.p>

          <h1 className="mt-5 font-serif text-5xl font-semibold leading-tight text-cream sm:text-6xl lg:text-7xl">
            {heroWords.map((word, index) => (
              <motion.span
                key={`${word}-${index}`}
                variants={fadeUp}
                className="mr-3 inline-block last:mr-0"
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            variants={fadeUp}
            className="mt-4 font-serif text-xl italic text-cream/80 sm:text-2xl"
          >
            Sorriso. Harmonia. Você.
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-cream/90 sm:text-lg"
          >
            Mais de 10 anos desenhando sorrisos e harmonizando rostos, com a
            precisão de quem sabe que cada detalhe conta. Em Vacaria, com hora
            marcada e sem pressa.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-9">
            <motion.div
              animate={{ scale: [1, 1.04, 1] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              className="inline-block"
            >
              <Link
                href="/contato"
                className="inline-block rounded-full bg-cream px-8 py-3.5 text-sm font-medium text-espresso shadow-lg transition-colors hover:bg-white"
              >
                Agendar minha avaliação
              </Link>
            </motion.div>
          </motion.div>

          <motion.p variants={fadeUp} className="mt-4 text-xs text-cream/70">
            Sem compromisso. Eu mesma respondo.
          </motion.p>
        </motion.div>
      </section>

      {/* 2. BARRA DE CONFIANÇA */}
      <motion.section
        {...revealProps}
        className="bg-[#F0E9E1] px-4 py-5 sm:px-6"
      >
        <p className="mx-auto max-w-5xl text-center text-sm font-medium text-espresso/80 sm:text-base">
          +10 anos transformando sorrisos · Especialista em Ortodontia (IGPGO) ·
          SIMVA e particular · Vacaria/RS
        </p>
      </motion.section>

      {/* 3. IDENTIFICAÇÃO */}
      <section className="bg-cream px-4 py-20 sm:px-6 md:py-28">
        <div className="mx-auto max-w-6xl">
          <motion.h2
            {...revealProps}
            className="text-center font-serif text-4xl font-semibold text-espresso sm:text-5xl"
          >
            O que te traz aqui?
          </motion.h2>

          <motion.div
            variants={cardsContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-14 grid gap-10 md:grid-cols-3"
          >
            {reasons.map((reason) => {
              const Icon = reason.icon;
              return (
                <motion.div
                  key={reason.text}
                  variants={fadeUp}
                  className="flex flex-col items-center text-center"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F0E9E1]">
                    <Icon className="h-6 w-6 text-taupe" strokeWidth={1.8} />
                  </div>
                  <p className="mt-5 max-w-xs text-base leading-relaxed text-espresso/80">
                    {reason.text}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>

          <motion.p
            {...revealProps}
            className="mx-auto mt-14 max-w-2xl text-center font-serif text-xl italic text-espresso/70"
          >
            Seja qual for o seu motivo, o cuidado certo existe. Veja como posso te
            ajudar.
          </motion.p>
        </div>
      </section>

      {/* 4. SERVIÇOS */}
      <section className="bg-cream px-4 py-20 sm:px-6 md:py-28">
        <div className="mx-auto max-w-6xl">
          <motion.div {...revealProps} className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-4xl font-semibold text-espresso sm:text-5xl">
              Como posso cuidar de você
            </h2>
          </motion.div>

          <motion.div
            variants={cardsContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-14 grid gap-6 md:grid-cols-3"
          >
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <motion.article
                  key={service.title}
                  variants={fadeUp}
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="flex flex-col rounded-2xl border border-[#F0E9E1] bg-white p-8 shadow-lg transition-shadow duration-300 hover:shadow-2xl"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F0E9E1]">
                    <Icon className="h-6 w-6 text-taupe" strokeWidth={1.8} />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-semibold text-espresso">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium uppercase tracking-wide text-taupe">
                    {service.subtitle}
                  </p>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-espresso/70">
                    {service.description}
                  </p>
                  <Link
                    href={service.href}
                    className="group/link mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-taupe transition-colors hover:text-espresso"
                  >
                    Saiba mais
                    <span className="transition-transform duration-200 group-hover/link:translate-x-1">
                      →
                    </span>
                  </Link>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* 5. RESPIRO DE POSSIBILIDADE */}
      <motion.section
        {...revealProps}
        className="bg-taupe px-4 py-16 text-center text-white sm:px-6 md:py-20"
      >
        <p className="mx-auto max-w-3xl font-serif text-2xl italic leading-relaxed sm:text-3xl">
          Imagine falar, rir e posar para uma foto sem pensar no seu sorriso. É
          esse o objetivo de cada tratamento daqui.
        </p>
      </motion.section>

      {/* 6. POR QUE A DRA. CAROLINE */}
      <section className="bg-[#F0E9E1] px-4 py-20 sm:px-6 md:py-28">
        <div className="mx-auto max-w-6xl">
          <motion.h2
            {...revealProps}
            className="text-center font-serif text-4xl font-semibold text-espresso sm:text-5xl"
          >
            Por que a Dra. Caroline
          </motion.h2>

          <motion.div
            variants={cardsContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-14 grid gap-10 md:grid-cols-3"
          >
            {pillars.map((pillar) => (
              <motion.div key={pillar.title} variants={fadeUp}>
                <h3 className="text-lg font-semibold text-espresso">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-espresso/70">
                  {pillar.text}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 7. AVALIAÇÃO (voz da Dra. em primeira pessoa) */}
      <motion.section
        {...revealProps}
        className="bg-cream px-4 py-20 sm:px-6 md:py-28"
      >
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-4xl font-semibold text-espresso sm:text-5xl">
            Comece com uma conversa, não com um compromisso
          </h2>
          <p className="mt-6 text-base leading-relaxed text-espresso/70 sm:text-lg">
            Sei que dar o primeiro passo pode dar um frio na barriga. Por isso a
            avaliação é leve: a gente conversa, eu entendo o que você quer,
            esclareço cada dúvida e te mostro os caminhos, com transparência
            sobre etapas, tempo e valores. Sem dor surpresa, sem custo escondido,
            sem pressão. Você decide com calma.
          </p>
          <Link
            href="/contato"
            className="mt-9 inline-block rounded-full bg-taupe px-8 py-3.5 text-sm font-medium text-cream shadow-lg transition-colors hover:bg-espresso"
          >
            Agendar minha avaliação
          </Link>
          <p className="mt-4 text-xs text-espresso/60">
            Leva 2 minutos pelo WhatsApp. Eu mesma respondo.
          </p>
        </div>
      </motion.section>

      {/* 8. CTA FINAL (voz da Dra. em primeira pessoa) */}
      <motion.section
        {...revealProps}
        className="bg-taupe px-4 py-20 text-center text-white sm:px-6 md:py-28"
      >
        <div className="mx-auto max-w-2xl">
          <h2 className="font-serif text-4xl font-semibold sm:text-5xl">
            Vamos cuidar do seu sorriso?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/90">
            Estou em Vacaria, pronta para te receber. Me chame no WhatsApp e dê o
            primeiro passo, no seu tempo.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-8 py-4 text-base font-medium text-white shadow-lg transition-colors hover:bg-[#1FAD52]"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 0 1 8.413 3.488 11.82 11.82 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.515 5.26l-.999 3.648 3.973-1.043zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
            </svg>
            Falar no WhatsApp
          </a>
        </div>
      </motion.section>

      {/* 9. DEPOIMENTOS (oculto até haver depoimentos reais) */}
      {SHOW_TESTIMONIALS && (
        <section className="bg-cream px-4 py-20 sm:px-6 md:py-28">
          <div className="mx-auto max-w-6xl">
            <motion.h2
              {...revealProps}
              className="text-center font-serif text-4xl font-semibold text-espresso sm:text-5xl"
            >
              O que dizem os pacientes
            </motion.h2>

            <motion.div
              variants={cardsContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="mt-14 grid gap-6 md:grid-cols-3"
            >
              {testimonials.map((testimonial) => (
                <motion.figure
                  key={testimonial.name}
                  variants={fadeUp}
                  className="flex flex-col rounded-2xl border border-[#F0E9E1] bg-white p-8 shadow-lg"
                >
                  <blockquote className="flex-1 text-sm leading-relaxed text-espresso/70">
                    “{testimonial.quote}”
                  </blockquote>
                  <figcaption className="mt-6 text-sm font-medium text-espresso">
                    {testimonial.name}
                  </figcaption>
                </motion.figure>
              ))}
            </motion.div>
          </div>
        </section>
      )}
    </>
  );
}
