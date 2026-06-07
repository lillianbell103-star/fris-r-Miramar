export default function Philosophy() {
  return (
    <section id="philosophy" className="section-padding relative">
      <div className="section-container">
        {/* Section Label */}
        <div className="mb-12 md:mb-16">
          <span className="overline-text">Vår Filosofi</span>
        </div>

        <div className="grid md:grid-cols-2 gap-16 md:gap-20 lg:gap-30">
          {/* Left — Main statement */}
          <div>
            <h2 className="font-serif text-heading-2 md:text-heading-1 font-light leading-tight text-balance mb-8">
              Där tystnad och{' '}
              <span className="italic text-luxe-taupe font-normal">skönhet</span>{' '}
              möts i varje ögonblick
            </h2>

            <div className="w-16 h-px bg-luxe-taupe/40 mb-8" />
          </div>

          {/* Right — Description */}
          <div className="flex flex-col gap-8">
            <p className="body-text">
              Hos Frisör Miramar tror vi på kraften i det enkla. I en värld som ständigt 
              accelererar erbjuder vi en plats där tiden får lov att ta den tid den behöver. 
              Vår salong är en fristad — en plats för eftertanke, omsorg och äkta hantverk.
            </p>
            <p className="body-text">
              Med gedigen erfarenhet från Stockholms främsta salonger har vi utvecklat ett 
              arbetssätt som förenar skandinavisk enkelhet med internationell elegans. 
              Varje klippning, varje färgbehandling är noggrant genomtänkt och utförd med 
              precision.
            </p>

            {/* Signature block */}
            <div className="mt-6 pt-8 border-t border-luxe-sand/60">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-luxe-sand flex items-center justify-center">
                  <span className="font-serif text-sm text-luxe-taupe">EM</span>
                </div>
                <div>
                  <p className="font-serif text-heading-4 text-luxe-black">Elena Miramar</p>
                  <p className="font-sans text-tiny uppercase tracking-[0.12em] text-luxe-taupe/70">
                    Grundare & Creative Director
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats / Trust signals */}
        <div className="mt-20 md:mt-30 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 pt-16 md:pt-20 border-t border-luxe-sand/40">
          {[
            { number: '15+', label: 'Års erfarenhet' },
            { number: '10K+', label: 'Nöjda kunder' },
            { number: '4.9', label: 'Genomsnittsbetyg' },
            { number: '98%', label: 'Återkommande' },
          ].map((stat) => (
            <div key={stat.label} className="text-center md:text-left">
              <p className="font-serif text-heading-1 md:text-display text-luxe-black/90 font-light">
                {stat.number}
              </p>
              <p className="font-sans text-tiny uppercase tracking-[0.12em] text-luxe-taupe/70 mt-2">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}