export default function Footer() {
  return (
    <footer className="bg-espresso text-cream">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {/* Identificação */}
          <div>
            <h2 className="font-serif text-2xl font-semibold">
              Dra. Caroline Biasolli
            </h2>
            <p className="mt-1 text-sm text-cream/70">CRO-RS 23910</p>
            <p className="mt-4 text-sm text-cream/80">
              Ortodontia · Clínica Geral · Harmonização Facial
            </p>
          </div>

          {/* Contato */}
          <div>
            <h3 className="font-serif text-lg font-medium">Contato</h3>
            <ul className="mt-4 space-y-2 text-sm text-cream/80">
              <li>
                <a
                  href="https://instagram.com/dra.carolbiasolli"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-taupe"
                >
                  @dra.carolbiasolli
                </a>
              </li>
              <li>
                <a
                  href="tel:+5554996080230"
                  className="transition-colors hover:text-taupe"
                >
                  (54) 99608-0230
                </a>
              </li>
            </ul>
          </div>

          {/* Endereço */}
          <div>
            <h3 className="font-serif text-lg font-medium">Endereço</h3>
            <address className="mt-4 text-sm not-italic leading-relaxed text-cream/80">
              Rua Borges de Medeiros, 1091
              <br />
              4º andar, Sala 11
              <br />
              Vacaria/RS
            </address>
          </div>
        </div>

        <div className="mt-10 border-t border-cream/15 pt-6 text-xs text-cream/60">
          © {new Date().getFullYear()} Dra. Caroline Biasolli. Todos os direitos
          reservados.
        </div>
      </div>
    </footer>
  );
}
