
const categories = [
  {
    number: "01",
    name: "Shirts",
    description: "Made to define your presence.",
  },
  {
    number: "02",
    name: "Trousers",
    description: "Tailored for a refined fit.",
  },
  {
    number: "03",
    name: "Fragrances",
    description: "A signature that stays.",
  },
  {
    number: "04",
    name: "Footwear",
    description: "The finishing touch.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F5F0E6] text-[#111111]">
      <div className="border-b border-black/10 bg-[#111111] px-5 py-2 text-center text-[10px] tracking-[0.2em] text-[#D6BD8B]">
        ADENSÉ — A NEW STANDARD OF EVERYDAY STYLE
      </div>

      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 md:px-12">
        <a href="#" className="text-2xl font-semibold tracking-[0.22em]">
          ADENSÉ<span className="text-[#B3945E]">.</span>
        </a>

        <nav className="hidden items-center gap-9 text-[11px] uppercase tracking-[0.16em] md:flex">
          <a href="#collections" className="transition hover:text-[#A18452]">
            Collections
          </a>
          <a href="#originals" className="transition hover:text-[#A18452]">
            ADENSÉ Originals
          </a>
          <a href="#about" className="transition hover:text-[#A18452]">
            Our Story
          </a>
        </nav>

        <a
          href="#collections"
          className="border border-[#111111] px-5 py-3 text-[10px] uppercase tracking-[0.15em] transition hover:bg-[#111111] hover:text-[#F5F0E6]"
        >
          Explore
        </a>
      </header>

      <section className="relative mx-4 flex min-h-[570px] items-center overflow-hidden bg-[#171715] px-7 py-20 text-[#F5F0E6] md:mx-8 md:min-h-[650px] md:px-20">
        <div className="absolute -right-24 top-16 h-80 w-80 rounded-full border border-[#D6BD8B]/20 md:right-20 md:h-[470px] md:w-[470px]" />
        <div className="absolute -right-10 top-32 h-64 w-64 rounded-full border border-[#D6BD8B]/15 md:right-36 md:h-[350px] md:w-[350px]" />

        <div className="relative z-10 max-w-2xl">
          <p className="mb-7 text-[10px] uppercase tracking-[0.35em] text-[#D6BD8B]">
            The art of dressing well
          </p>

          <h1 className="font-serif text-6xl leading-[1.05] tracking-tight md:text-8xl">
            Style is
            <br />
            a statement.
            <br />
            <span className="italic text-[#D6BD8B]">Make yours.</span>
          </h1>

          <p className="mt-8 max-w-md text-sm leading-7 text-white/60">
            Thoughtfully selected fashion and timeless essentials for the
            modern gentleman.
          </p>

          <a
            href="#collections"
            className="mt-10 inline-flex border border-[#D6BD8B] px-8 py-4 text-[10px] uppercase tracking-[0.2em] text-[#D6BD8B] transition hover:bg-[#D6BD8B] hover:text-[#111111]"
          >
            Discover the collection
          </a>
        </div>

        <div className="absolute bottom-8 right-8 hidden text-right md:block">
          <p className="text-[9px] uppercase tracking-[0.3em] text-white/40">
            ADENSÉ
          </p>
          <p className="mt-2 font-serif text-xl italic text-[#D6BD8B]">
            Elegance in every detail.
          </p>
        </div>
      </section>

      <section id="collections" className="mx-auto max-w-7xl px-6 py-24 md:px-12">
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-[10px] uppercase tracking-[0.3em] text-[#A18452]">
              Explore ADENSÉ
            </p>
            <h2 className="font-serif text-4xl md:text-5xl">
              The collections
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-black/55">
            A considered selection of clothing, fragrances and everyday
            essentials.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px bg-black/10 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <a
              href="#originals"
              key={category.number}
              className="group flex min-h-64 flex-col justify-between bg-[#F5F0E6] p-7 transition hover:bg-[#EAE2D3]"
            >
              <span className="text-[10px] tracking-[0.2em] text-[#A18452]">
                {category.number}
              </span>
              <div>
                <h3 className="font-serif text-3xl">{category.name}</h3>
                <p className="mt-3 text-xs text-black/55">
                  {category.description}
                </p>
                <p className="mt-7 text-[10px] uppercase tracking-[0.2em] transition group-hover:text-[#A18452]">
                  Explore collection →
                </p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section id="originals" className="bg-[#111111] px-6 py-24 text-[#F5F0E6] md:px-12">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-[#D6BD8B]">
              Designed by ADENSÉ
            </p>
            <h2 className="font-serif text-5xl leading-tight md:text-6xl">
              Introducing
              <br />
              <span className="italic text-[#D6BD8B]">ADENSÉ Originals.</span>
            </h2>
          </div>

          <div>
            <p className="max-w-lg text-sm leading-8 text-white/60">
              Our own collection of carefully made shirts and trousers.
              Designed with attention to fit, fabric and the details that
              matter.
            </p>
            <p className="mt-7 text-[10px] uppercase tracking-[0.2em] text-[#D6BD8B]">
              Made to order · Akure, Nigeria
            </p>
          </div>
        </div>
      </section>

      <section id="about" className="px-6 py-24 text-center md:px-12">
        <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-[#A18452]">
          The next chapter
        </p>
        <h2 className="font-serif text-4xl md:text-6xl">
          Made for him.
          <br />
          <span className="italic text-[#A18452]">More to come.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-md text-sm leading-7 text-black/55">
          The ADENSÉ Women&apos;s Collection is coming soon. A new expression
          of the brand, in its own time.
        </p>
        <span className="mt-8 inline-block border border-black/20 px-6 py-3 text-[10px] uppercase tracking-[0.2em]">
          Women&apos;s Collection — Coming Soon
        </span>
      </section>

      <footer className="bg-[#111111] px-6 py-10 text-[#F5F0E6] md:px-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-xl font-semibold tracking-[0.2em]">ADENSÉ.</p>
            <p className="mt-2 text-[10px] tracking-[0.12em] text-white/40">
              Elegance in every detail.
            </p>
          </div>
          <p className="text-[10px] tracking-[0.1em] text-white/40">
            © {new Date().getFullYear()} ADENSÉ. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
