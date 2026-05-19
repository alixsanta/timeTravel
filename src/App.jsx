import { ArrowRight, Clock3, ConciergeBell, Sparkles } from "lucide-react";

const destinations = [
  {
    title: "Paris 1889",
    subtitle: "Exposition Universelle",
    description:
      "Arrive by private chronocar as the Eiffel Tower rises over gaslit boulevards and champagne salons.",
    image: "/Paris.png",
  },
  {
    title: "Cretaceous Era",
    subtitle: "~70 Ma",
    description:
      "Observe ancient coastlines, colossal fauna, and a planet still writing the rules of wonder.",
    image: "/Jurassic.png",
  },
  {
    title: "Renaissance Florence",
    subtitle: "1500",
    description:
      "Step into a private atelier circuit through marble courtyards, Medici halls, and candlelit studios.",
    image: "/Renaissance.png",
  },
];

function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#071B22]/55 backdrop-blur-2xl">
      <nav className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <a href="#" className="flex items-center gap-3 text-softWhite">
          <span className="grid h-10 w-10 place-items-center rounded-full border border-amberWarm/35 bg-amberWarm/10 shadow-amber">
            <Clock3 className="h-5 w-5 text-amberWarm" strokeWidth={1.8} />
          </span>
          <span className="font-display text-xl tracking-wide sm:text-2xl">
            TimeTravel Agency
          </span>
        </a>

        <div className="hidden items-center gap-8 text-sm text-softWhite/75 md:flex">
          <a className="transition duration-300 hover:text-amberWarm" href="#destinations">
            Destinations
          </a>
          <a className="transition duration-300 hover:text-amberWarm" href="#concierge">
            IA Concierge
          </a>
        </div>

        <a
          href="#book"
          className="rounded-full bg-amberWarm px-4 py-2.5 text-sm font-semibold text-[#10252C] shadow-amber transition duration-300 hover:-translate-y-0.5 hover:bg-[#efb36d] sm:px-5"
        >
          Book a Journey
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative isolate flex min-h-screen items-center overflow-hidden px-5 pt-24 text-center sm:px-8">
      <video
        className="absolute inset-0 -z-30 h-full w-full object-cover"
        src="/Hero.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
      <div className="absolute inset-0 -z-20 bg-gradient-to-b from-[#031015]/65 via-[#071B22]/72 to-[#071B22]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_38%,rgba(225,161,91,0.24),transparent_32%),radial-gradient(circle_at_18%_80%,rgba(15,61,76,0.8),transparent_38%)]" />
      <div className="absolute inset-0 -z-10 bg-grain bg-[length:3px_3px] opacity-25 mix-blend-soft-light" />

      <div className="mx-auto flex max-w-5xl flex-col items-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amberWarm/25 bg-white/8 px-4 py-2 text-xs uppercase tracking-[0.32em] text-amberWarm/90 backdrop-blur-xl">
          <Sparkles className="h-4 w-4" />
          Private temporal itineraries
        </div>
        <h1 className="font-display text-5xl leading-[0.95] text-softWhite drop-shadow-2xl sm:text-7xl lg:text-8xl">
          Explore the Past.
          <span className="block text-amberWarm">Redefine the Present.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-softWhite/78 sm:text-lg">
          Bespoke journeys through lost courts, vanished worlds, and decisive
          moments, orchestrated with discretion, precision, and impossible grace.
        </p>
        <a
          href="#destinations"
          className="mt-9 inline-flex items-center gap-2 rounded-full bg-amberWarm px-7 py-4 text-sm font-bold uppercase tracking-[0.18em] text-[#10252C] shadow-amber transition duration-300 hover:-translate-y-1 hover:bg-[#efb36d]"
        >
          Begin the Journey
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>

      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-xs uppercase tracking-[0.34em] text-softWhite/45 sm:block">
        Temporal Destinations
      </div>
    </section>
  );
}

function DestinationCard({ destination }) {
  return (
    <article className="group overflow-hidden rounded-lg border border-white/10 bg-white/[0.06] shadow-teal backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:scale-[1.02] hover:border-amberWarm/35 hover:shadow-amber">
      <div className="relative aspect-[4/3] overflow-hidden bg-tealDeep">
        <img
          src={destination.image}
          alt={`${destination.title} ${destination.subtitle}`}
          loading="lazy"
          className="h-full w-full object-cover opacity-80 transition duration-300 group-hover:scale-110 group-hover:opacity-95"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071B22] via-transparent to-transparent" />
        <span className="absolute left-4 top-4 rounded-full border border-amberWarm/25 bg-[#071B22]/60 px-3 py-1 text-xs uppercase tracking-[0.2em] text-amberWarm backdrop-blur-md">
          {destination.subtitle}
        </span>
      </div>
      <div className="p-5 sm:p-6">
        <h3 className="font-display text-3xl text-softWhite">
          {destination.title}
        </h3>
        <p className="mt-3 text-sm leading-7 text-softWhite/70">
          {destination.description}
        </p>
      </div>
    </article>
  );
}

function Destinations() {
  return (
    <section
      id="destinations"
      className="relative overflow-hidden bg-[#071B22] px-5 py-20 sm:px-8 sm:py-24 lg:px-10"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amberWarm/45 to-transparent" />
      <div className="absolute right-[-12rem] top-20 h-80 w-80 rounded-full bg-amberWarm/10 blur-3xl" />
      <div className="absolute left-[-10rem] bottom-10 h-96 w-96 rounded-full bg-tealDeep blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.34em] text-amberWarm">
            Curated departures
          </p>
          <h2 className="mt-4 font-display text-4xl leading-tight text-softWhite sm:text-6xl">
            Temporal Destinations
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-7">
          {destinations.map((destination) => (
            <DestinationCard key={destination.title} destination={destination} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ChatbotFab() {
  return (
    <button
      id="concierge"
      type="button"
      aria-label="Open IA Concierge"
      className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full border border-amberWarm/35 bg-amberWarm text-[#10252C] shadow-amber transition duration-300 hover:-translate-y-1 hover:bg-[#efb36d] sm:bottom-8 sm:right-8 sm:h-16 sm:w-16"
    >
      <span className="absolute inset-0 rounded-full bg-amberWarm/35 animate-ping" />
      <ConciergeBell className="relative h-6 w-6" strokeWidth={2.1} />
    </button>
  );
}

export default function App() {
  return (
    <main className="min-h-screen bg-[#071B22] text-softWhite">
      <Header />
      <Hero />
      <Destinations />
      <ChatbotFab />
    </main>
  );
}
