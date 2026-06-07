const GALLERY_ITEMS = [
  {
    id: 1,
    title: 'Modern klassiker',
    category: 'Klippning',
    bg: 'bg-luxe-sand/40',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 2,
    title: 'Skandinavisk balayage',
    category: 'Färg',
    bg: 'bg-luxe-taupe/20',
    aspect: 'aspect-square',
  },
  {
    id: 3,
    title: 'Strukturerad textur',
    category: 'Klippning',
    bg: 'bg-luxe-sand/30',
    aspect: 'aspect-[4/5]',
  },
  {
    id: 4,
    title: 'Skärgårdsblond',
    category: 'Färg',
    bg: 'bg-luxe-taupe/15',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 5,
    title: 'Clean barbering',
    category: 'Barbering',
    bg: 'bg-luxe-sand/50',
    aspect: 'aspect-square',
  },
  {
    id: 6,
    title: 'Vintage vågor',
    category: 'Styling',
    bg: 'bg-luxe-taupe/25',
    aspect: 'aspect-[4/5]',
  },
]

export default function Gallery() {
  return (
    <section id="gallery" className="section-padding">
      <div className="section-container">
        {/* Section Label */}
        <div className="mb-12 md:mb-16 flex items-end justify-between">
          <div>
            <span className="overline-text">Galleri</span>
          </div>
          <span className="hidden md:block font-sans text-tiny uppercase tracking-[0.12em] text-luxe-taupe/50">
            {GALLERY_ITEMS.length} verk
          </span>
        </div>

        {/* Heading */}
        <h2 className="font-serif text-heading-2 md:text-heading-1 font-light leading-tight text-balance mb-16 md:mb-20 max-w-3xl">
          En blick in i{' '}
          <span className="italic text-luxe-taupe font-normal">vår värld</span>
        </h2>

        {/* Masonry-like grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {GALLERY_ITEMS.map((item, index) => (
            <div
              key={item.id}
              className={`group relative ${item.aspect} ${item.bg} overflow-hidden cursor-crosshair
                         ${index === 0 ? 'md:row-span-2 md:col-span-1' : ''}
                         ${index === 3 ? 'md:col-start-3 md:row-start-2' : ''}
                         ${index === 4 ? 'md:col-start-1 md:row-start-3' : ''}
                         ${index === 5 ? 'md:col-start-2 md:row-start-3' : ''}`}
            >
              {/* Placeholder visual — editorial abstract */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className={`w-3/4 h-3/4 rounded-full mix-blend-multiply opacity-30
                  ${index % 3 === 0 ? 'bg-luxe-taupe/30' : index % 3 === 1 ? 'bg-luxe-charcoal/20' : 'bg-luxe-black/10'}`} 
                  style={{
                    transform: `translate(${index * 5}px, ${index * -3}px) scale(${1 + index * 0.05})`,
                  }}
                />
              </div>

              {/* Subtle pattern overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-luxe-black/60 via-transparent to-transparent 
                            opacity-0 group-hover:opacity-100 transition-opacity duration-600" />

              {/* Info overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-5 md:p-7 translate-y-4 
                            opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out-expo">
                <p className="font-sans text-tiny uppercase tracking-[0.15em] text-luxe-cream/70 mb-1">
                  {item.category}
                </p>
                <p className="font-serif text-heading-4 text-luxe-cream font-light">
                  {item.title}
                </p>
              </div>

              {/* Decorative number */}
              <span className="absolute top-4 left-4 font-sans text-tiny uppercase tracking-[0.1em] text-luxe-taupe/30">
                {String(item.id).padStart(2, '0')}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}