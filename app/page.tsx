import {
  FaArrowRight,
  FaBars,
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaRegHeart,
  FaStar,
} from 'react-icons/fa';

const phone = '+233242509683';
const whatsapp = 'https://wa.me/233242509683';

const collections = [
  {
    title: 'Human Hair Wigs',
    description: 'Beautiful looks, made to feel like you.',
    className: 'product-hair',
    number: '01',
  },
  {
    title: "Ladies' Fashion",
    description: 'Easy, elegant pieces for every occasion.',
    className: 'product-fashion',
    number: '02',
  },
  {
    title: 'Hair Blends & Accessories',
    description: 'Finishing touches that complete your look.',
    className: 'product-accessories',
    number: '03',
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      <div className="bg-[#211b1d] px-5 py-2.5 text-center text-[10px] font-semibold uppercase tracking-[.22em] text-white sm:text-xs">
        A little beauty, a lot of confidence · Accra, Ghana
      </div>

      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
        <a href="#" className="leading-none">
          <span className="block text-xl font-semibold tracking-[.12em] text-[#211b1d] sm:text-2xl">
            ARMADIO
          </span>
          <span className="mt-1 block text-[9px] tracking-[.42em] text-[#a94f68]">
            DIBELLEZZA
          </span>
        </a>

        <nav className="hidden items-center gap-9 text-xs font-medium uppercase tracking-[.15em] text-[#55484c] md:flex">
          <a className="transition hover:text-[#a94f68]" href="#home">
            Home
          </a>
          <a className="transition hover:text-[#a94f68]" href="#collections">
            Collections
          </a>
          <a className="transition hover:text-[#a94f68]" href="#about">
            Our story
          </a>
          <a className="transition hover:text-[#a94f68]" href="#contact">
            Contact
          </a>
        </nav>

        <a
          href={whatsapp}
          target="_blank"
          rel="noreferrer"
          className="hidden items-center gap-2 border border-[#a94f68] px-5 py-3 text-[10px] font-bold uppercase tracking-[.16em] text-[#a94f68] transition hover:bg-[#a94f68] hover:text-white sm:flex"
        >
          <FaWhatsapp size={14} /> Chat with us
        </a>
        <a
          href="#contact"
          aria-label="Open contact section"
          className="text-2xl text-[#a94f68] sm:hidden"
        >
          <FaBars />
        </a>
      </header>

      <section
        id="home"
        className="hero-wash relative flex min-h-155 items-center sm:min-h-172.5"
      >
        <div className="mx-auto w-full max-w-7xl px-6 py-24 lg:px-10">
          <div className="max-w-2xl text-white">
            <p className="mb-6 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[.32em] text-[#f0cbd4] sm:text-xs">
              <span className="h-px w-10 bg-[#e7b7c4]" /> Your beauty, your
              statement
            </p>
            <h1 className="font-serif text-5xl leading-[1.08] tracking-[-.04em] sm:text-7xl lg:text-[86px]">
              Beauty is
              <br />
              <span className="font-light italic text-[#f0cbd4]">
                always
              </span>{' '}
              in
              <br />
              style.
            </h1>
            <p className="mt-7 max-w-md text-sm leading-7 text-white/80 sm:text-base">
              Discover beautiful human hair wigs, stylish ladies&apos; tops and
              accessories curated to help you look and feel your best.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#collections"
                className="inline-flex items-center gap-4 bg-[#b45d75] px-7 py-4 text-[10px] font-bold uppercase tracking-[.2em] text-white transition hover:bg-[#93445b]"
              >
                Explore collections <FaArrowRight />
              </a>
              <a
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-semibold text-white underline decoration-white/50 underline-offset-8 hover:decoration-white"
              >
                Talk to us on WhatsApp
              </a>
            </div>
          </div>
        </div>
        <div className="absolute bottom-7 right-6 hidden items-center gap-3 text-[9px] uppercase tracking-[.25em] text-white/75 md:flex lg:right-10">
          <span className="h-px w-12 bg-white/60" /> Elegance in every detail
        </div>
      </section>

      <section className="border-b border-[#eadfda] bg-[#f5eeea] px-6 py-7">
        <div className="mx-auto grid max-w-7xl gap-5 text-center sm:grid-cols-3 sm:gap-3">
          <div className="flex items-center justify-center gap-3 text-xs tracking-wide text-[#55484c]">
            <FaRegHeart className="text-[#a94f68]" /> Curated with care
          </div>
          <div className="flex items-center justify-center gap-3 text-xs tracking-wide text-[#55484c]">
            <FaStar className="text-[#a94f68]" /> Style for every moment
          </div>
          <div className="flex items-center justify-center gap-3 text-xs tracking-wide text-[#55484c]">
            <FaWhatsapp className="text-[#a94f68]" /> Personal shopping
            assistance
          </div>
        </div>
      </section>

      <section
        id="collections"
        className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32"
      >
        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[.28em] text-[#a94f68]">
              The collection
            </p>
            <h2 className="font-serif text-4xl tracking-[-.035em] sm:text-5xl">
              Find your kind of beautiful.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-[#786b6e]">
            From everyday essentials to standout looks, find pieces that bring
            your personal style to life.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {collections.map((item) => (
            <a
              key={item.number}
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="group"
            >
              <div
                className={`relative h-97.5 overflow-hidden bg-cover bg-center sm:h-110 ${item.className}`}
              >
                <div className="absolute inset-0 bg-linear-to-t from-black/65 via-black/5 to-transparent transition group-hover:from-black/75" />
                <span className="absolute left-6 top-6 text-xs tracking-[.2em] text-white/80">
                  {item.number} / 03
                </span>
                <div className="absolute bottom-7 left-7 right-7 text-white">
                  <h3 className="font-serif text-3xl">{item.title}</h3>
                  <p className="mt-2 text-xs text-white/80">
                    {item.description}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.2em]">
                    Enquire now{' '}
                    <FaArrowRight className="transition group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section id="about" className="bg-[#eee2dd]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 lg:px-10 lg:py-28">
          <div className="relative mx-auto w-full max-w-md">
            <div
              className="aspect-4/5 w-full bg-cover bg-center"
              style={{ backgroundImage: "url('/five.jpg')" }}
              role="img"
              aria-label="Ladies fashion and beauty"
            />

            <div className="absolute -bottom-5 -right-3 border border-[#a94f68]/50 bg-[#fbf7f4] px-6 py-5 sm:-right-5">
              <p className="font-serif text-2xl italic text-[#a94f68]">
                Feel beautiful.
              </p>
              <p className="mt-1 text-[9px] uppercase tracking-[.2em] text-[#786b6e]">
                Every single day
              </p>
            </div>
          </div>

          <div className="max-w-lg">
            <p className="mb-5 text-[10px] font-bold uppercase tracking-[.28em] text-[#a94f68]">
              A little about us
            </p>
            <h2 className="font-serif text-4xl leading-tight tracking-[-.035em] sm:text-5xl">
              Your style deserves a beautiful touch.
            </h2>
            <p className="mt-7 text-sm leading-8 text-[#6f6265]">
              Armadio DiBellezza is your destination for beauty and fashion
              essentials in Accra, Ghana. We bring together human hair wigs,
              quality hair blend wigs, ladies&apos; tops and accessories to
              complement your individual style.
            </p>
            <p className="mt-4 text-sm leading-8 text-[#6f6265]">
              We believe feeling confident starts with finding pieces that feel
              right for you. Get in touch and let us help you find your next
              favourite look.
            </p>
            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-4 border-b border-[#a94f68] pb-3 text-[10px] font-bold uppercase tracking-[.2em] text-[#a94f68]"
            >
              Let&apos;s find your look <FaArrowRight />
            </a>
          </div>
        </div>
      </section>

      <section className="bg-[#211b1d] px-6 py-20 text-center text-white sm:py-24">
        <p className="mb-5 text-[10px] font-bold uppercase tracking-[.3em] text-[#e7b7c4]">
          A new look is waiting
        </p>
        <h2 className="mx-auto max-w-3xl font-serif text-4xl leading-tight tracking-[-.035em] sm:text-6xl">
          Your next favourite look starts here.
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-white/65">
          Our full online experience is coming soon. Until then, contact us
          directly for product enquiries and orders.
        </p>
        <a
          href={whatsapp}
          target="_blank"
          rel="noreferrer"
          className="mt-9 inline-flex items-center gap-3 bg-[#b45d75] px-7 py-4 text-[10px] font-bold uppercase tracking-[.2em] transition hover:bg-[#93445b]"
        >
          <FaWhatsapp size={16} /> Chat on WhatsApp
        </a>
      </section>

      <footer id="contact" className="bg-[#fbf7f4] px-6 pb-8 pt-16">
        <div className="mx-auto grid max-w-7xl gap-10 border-b border-[#eadfda] pb-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div className="lg:col-span-2">
            <a href="#" className="inline-block leading-none">
              <span className="block text-2xl font-semibold tracking-[.12em]">
                ARMADIO
              </span>
              <span className="mt-1 block text-[9px] tracking-[.42em] text-[#a94f68]">
                DIBELLEZZA
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-7 text-[#786b6e]">
              Beauty, hair and fashion essentials to make every day feel a
              little more beautiful.
            </p>
            <div className="mt-6 flex gap-4 text-lg text-[#a94f68]">
              <a
                href="https://www.instagram.com/"
                aria-label="Instagram"
                target="_blank"
                rel="noreferrer"
              >
                <FaInstagram />
              </a>
              <a
                href="https://www.facebook.com/"
                aria-label="Facebook"
                target="_blank"
                rel="noreferrer"
              >
                <FaFacebookF />
              </a>
              <a
                href={whatsapp}
                aria-label="WhatsApp"
                target="_blank"
                rel="noreferrer"
              >
                <FaWhatsapp />
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-[.2em]">
              Explore
            </h3>
            <div className="mt-5 flex flex-col gap-3 text-sm text-[#786b6e]">
              <a href="#home" className="hover:text-[#a94f68]">
                Home
              </a>
              <a href="#collections" className="hover:text-[#a94f68]">
                Collections
              </a>
              <a href="#about" className="hover:text-[#a94f68]">
                Our story
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-[.2em]">
              Get in touch
            </h3>
            <p className="mt-5 text-sm leading-7 text-[#786b6e]">
              Accra, Ghana
            </p>
            <a
              href={`tel:${phone}`}
              className="mt-2 block text-sm text-[#a94f68] hover:underline"
            >
              {phone}
            </a>
            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-block text-xs font-semibold text-[#786b6e] hover:text-[#a94f68]"
            >
              Message us on WhatsApp
            </a>
          </div>
        </div>
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 pt-6 text-[10px] tracking-wide text-[#97898c] sm:flex-row">
          <p>
            © {new Date().getFullYear()} Armadio DiBellezza. All rights
            reserved.
          </p>
          <p>Made with care in Accra, Ghana.</p>
        </div>
      </footer>
    </main>
  );
}
