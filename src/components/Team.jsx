const TEAM_MEMBERS = [
  {
    name: 'Elena Miramar',
    role: 'Creative Director & Stylist',
    bio: 'Med över 15 år i branschen är Elena själen bakom Frisör Miramar. Hennes passion för hantverk och detaljer genomsyrar varje besök.',
    initials: 'EM',
    bg: 'bg-luxe-sand/40',
  },
  {
    name: 'Carlos Vega',
    role: 'Senior Colorist',
    bio: 'Carlos är vår färgexpert med en magisk touch för balayage och skandinaviska nyanser. Utbildad i Paris och Milano.',
    initials: 'CV',
    bg: 'bg-luxe-taupe/15',
  },
  {
    name: 'Maja Lind',
    role: 'Barber & Stylist',
    bio: 'Maja kombinerar klassisk barbering med modern klippkonst. Hennes precision och öga för form gör henne till en favorit.',
    initials: 'ML',
    bg: 'bg-luxe-sand/30',
  },
]

export default function Team() {
  return (
    <section id="team" className="section-padding bg-luxe-sand/20">
      <div className="section-container">
        {/* Section Label */}
        <div className="mb-12 md:mb-16">
          <span className="overline-text">Vårt Team</span>
        </div>

        {/* Heading */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 mb-16 md:mb-20">
          <h2 className="font-serif text-heading-2 md:text-heading-1 font-light leading-tight text-balance">
            Människorna bakom{' '}
            <span className="italic text-luxe-taupe font-normal">saxen</span>
          </h2>
          <div className="flex items-end">
            <p className="body-text">
              Bakom varje besök står ett team av dedikerade hantverkare med en gemensam 
              passion — att skapa hår som känns lika bra som det ser ut.
            </p>
          </div>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-3 gap-8 md:gap-10">
          {TEAM_MEMBERS.map((member) => (
            <div key={member.name} className="group">
              {/* Portrait placeholder */}
              <div
                className={`${member.bg} aspect-[4/5] mb-8 relative overflow-hidden`}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-serif text-display md:text-[5rem] text-luxe-taupe/20 font-bold select-none">
                    {member.initials}
                  </span>
                </div>

                {/* Subtle editorial lines */}
                <div className="absolute inset-0 flex flex-col justify-between p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="w-8 h-px bg-luxe-taupe/30" />
                  <div className="w-8 h-px bg-luxe-taupe/30 ml-auto" />
                </div>
              </div>

              {/* Info */}
              <h3 className="font-serif text-heading-3 text-luxe-black font-light mb-1">
                {member.name}
              </h3>
              <p className="font-sans text-tiny uppercase tracking-[0.15em] text-luxe-taupe/70 mb-4">
                {member.role}
              </p>
              <p className="body-text text-luxe-charcoal/70 max-w-sm">
                {member.bio}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}