"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const serviceLinks = [
  { label: "Ortodontia", href: "/servicos/ortodontia" },
  { label: "Clínica Geral", href: "/servicos/clinica-geral" },
  { label: "Harmonização Facial", href: "/servicos/harmonizacao" },
];

const navLinks = [
  { label: "Início", href: "/" },
  { label: "Sobre", href: "/sobre" },
  { label: "Dúvidas", href: "/duvidas" },
  { label: "Contato", href: "/contato" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Bloqueia o scroll do corpo enquanto o menu mobile está aberto
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Fecha o dropdown de serviços ao clicar fora
  useEffect(() => {
    const onClickOutside = (event: MouseEvent) => {
      if (
        servicesRef.current &&
        !servicesRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const closeMobile = () => {
    setMenuOpen(false);
    setMobileServicesOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-cream/80 shadow-sm backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link
          href="/"
          className="font-serif text-xl font-semibold tracking-wide text-espresso sm:text-2xl"
        >
          Dra. Caroline Biasolli
        </Link>

        {/* Navegação desktop */}
        <nav className="hidden items-center gap-8 lg:flex">
          <Link
            href="/"
            className="text-sm font-medium text-espresso/80 transition-colors hover:text-taupe"
          >
            Início
          </Link>
          <Link
            href="/sobre"
            className="text-sm font-medium text-espresso/80 transition-colors hover:text-taupe"
          >
            Sobre
          </Link>

          {/* Dropdown Serviços */}
          <div ref={servicesRef} className="relative">
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              onClick={() => setServicesOpen((v) => !v)}
              className="flex items-center gap-1 text-sm font-medium text-espresso/80 transition-colors hover:text-taupe"
            >
              Serviços
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`transition-transform duration-200 ${
                  servicesOpen ? "rotate-180" : ""
                }`}
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>

            <div
              className={`absolute left-1/2 top-full mt-3 w-56 -translate-x-1/2 overflow-hidden rounded-xl border border-espresso/10 bg-cream shadow-lg transition-all duration-200 ${
                servicesOpen
                  ? "visible translate-y-0 opacity-100"
                  : "invisible -translate-y-1 opacity-0"
              }`}
            >
              {serviceLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setServicesOpen(false)}
                  className="block px-4 py-3 text-sm text-espresso/80 transition-colors hover:bg-taupe/10 hover:text-taupe"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <Link
            href="/duvidas"
            className="text-sm font-medium text-espresso/80 transition-colors hover:text-taupe"
          >
            Dúvidas
          </Link>
          <Link
            href="/contato"
            className="text-sm font-medium text-espresso/80 transition-colors hover:text-taupe"
          >
            Contato
          </Link>
        </nav>

        {/* CTA desktop */}
        <Link
          href="/contato"
          className="hidden rounded-full bg-taupe px-5 py-2.5 text-sm font-medium text-cream shadow-sm transition-colors hover:bg-espresso lg:inline-block"
        >
          Agendar avaliação
        </Link>

        {/* Botão hambúrguer (mobile) */}
        <button
          type="button"
          aria-label="Abrir menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-espresso lg:hidden"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          >
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>

      {/* Overlay escuro */}
      <div
        onClick={closeMobile}
        className={`fixed inset-0 z-40 bg-espresso/40 transition-opacity duration-300 lg:hidden ${
          menuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Painel deslizante (mobile) */}
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-72 max-w-[80%] flex-col bg-cream px-6 py-6 shadow-xl transition-transform duration-300 ease-out lg:hidden ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="font-serif text-lg font-semibold text-espresso">
            Menu
          </span>
          <button
            type="button"
            aria-label="Fechar menu"
            onClick={closeMobile}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-espresso"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <nav className="mt-8 flex flex-col gap-1">
          <Link
            href="/"
            onClick={closeMobile}
            className="rounded-lg px-2 py-3 text-base font-medium text-espresso/90 transition-colors hover:bg-taupe/10 hover:text-taupe"
          >
            Início
          </Link>
          <Link
            href="/sobre"
            onClick={closeMobile}
            className="rounded-lg px-2 py-3 text-base font-medium text-espresso/90 transition-colors hover:bg-taupe/10 hover:text-taupe"
          >
            Sobre
          </Link>

          {/* Serviços (expansível no mobile) */}
          <button
            type="button"
            aria-expanded={mobileServicesOpen}
            onClick={() => setMobileServicesOpen((v) => !v)}
            className="flex items-center justify-between rounded-lg px-2 py-3 text-base font-medium text-espresso/90 transition-colors hover:bg-taupe/10 hover:text-taupe"
          >
            Serviços
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`transition-transform duration-200 ${
                mobileServicesOpen ? "rotate-180" : ""
              }`}
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
          {mobileServicesOpen && (
            <div className="ml-3 flex flex-col border-l border-espresso/10 pl-3">
              {serviceLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMobile}
                  className="rounded-lg px-2 py-2.5 text-sm text-espresso/80 transition-colors hover:bg-taupe/10 hover:text-taupe"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          )}

          <Link
            href="/duvidas"
            onClick={closeMobile}
            className="rounded-lg px-2 py-3 text-base font-medium text-espresso/90 transition-colors hover:bg-taupe/10 hover:text-taupe"
          >
            Dúvidas
          </Link>
          <Link
            href="/contato"
            onClick={closeMobile}
            className="rounded-lg px-2 py-3 text-base font-medium text-espresso/90 transition-colors hover:bg-taupe/10 hover:text-taupe"
          >
            Contato
          </Link>
        </nav>

        <Link
          href="/contato"
          onClick={closeMobile}
          className="mt-auto rounded-full bg-taupe px-5 py-3 text-center text-sm font-medium text-cream transition-colors hover:bg-espresso"
        >
          Agendar avaliação
        </Link>
      </aside>
    </header>
  );
}
