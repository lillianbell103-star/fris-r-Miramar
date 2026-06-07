const TESTIMONIALS = [
  {
    quote: 'Äntligen har jag hittat en salong där jag känner mig sedd och förstådd. Elena förstod direkt vad jag ville ha — och resultatet blev bättre än jag kunnat föreställa mig.',
    author: 'Anna K.',
    title: 'Stockholm',
  },
  {
    quote: 'Det är inte bara håret som känns fantastiskt efter ett besök — det är hela upplevelsen. lugnet, omsorgen, detaljerna. Det här är verklig lyx.',
    author: 'Johan E.',
    title: 'Södermalm',
  },
  {
    quote: 'Carlos är en trollkarl med färg. Min balayage har aldrig sett så naturlig ut. Jag får ständigt komplimanger och har redan bokat nästa tid.',
    author: 'Sofia L.',
    title: 'Östermalm',
  },
]

export default function Testimonials() {
  return (
    <section className="section-padding">
      <div className="section-container">
        {/* Section Label */}
        <div className="mb-12 md:mb-16">
          <span className="overline-text">Omdömen</span>
        </div>

        {/* Heading */}
        <div className="mb-16 md:mb-20 max-w-3xl">
          <h2 className="font-serif text-heading-2 md:text-heading-1 font-light leading-tight text-balance">
            Vad våra gäster{' '}
            <span className="italic text-luxe-taupe font-normal">säger</span>
          </h2>
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-10 md:gap-8 lg:gap-12">
          {TESTIMONIALS.map((t) => (
            <div key={t.author} className="flex flex-col">
              {/* Opening quotation mark */}
              <span className="font-serif text-[4rem] md:text-[5rem] leading-none text-luxe-taupe/15 font-bold mb-4 select-none">
                &ldquo;
              </span>

              <blockquote className="font-serif text-heading-4 md:text-heading-3 font-light text-luxe-charcoal/80 leading-relaxed mb-8 flex-1">
                {t.quote}
              </blockquote>

              <div className="pt-6 border-t border-luxe-sand/60">
                <p className="font-serif text-heading-4 text-luxe-black">
                  {t.author}
                </p>
                <p className="font-sans text-tiny uppercase tracking-[0.12em] text-luxe-taupe/70 mt-1">
                  {t.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}