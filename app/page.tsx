import { ContactForm } from "./contact-form";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-black text-white">
      <div className="absolute inset-0 -z-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.14),transparent_26%),linear-gradient(135deg,rgba(255,255,255,0.08)_0_1px,transparent_1px_42px)]" />
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-8 sm:px-10 lg:px-12">
        <header className="flex items-center justify-between gap-6">
          <a
            href="/"
            className="text-lg font-semibold tracking-[0.28em] text-white uppercase"
          >
            Pshiva
          </a>
          <a
            href="mailto:jigar.patel@pshiva.com"
            className="rounded-full border border-white/20 px-4 py-2 text-sm font-medium text-white/80 transition hover:border-white/50 hover:text-white"
          >
            jigar.patel@pshiva.com
          </a>
        </header>

        <section className="grid flex-1 items-center gap-12 py-16 lg:grid-cols-[1fr_440px] lg:gap-16">
          <div className="max-w-3xl">
            <p className="mb-5 text-sm font-semibold tracking-[0.4em] text-white/50 uppercase">
              Coming Soon
            </p>
            <h1 className="text-5xl leading-[0.95] font-semibold tracking-tight text-balance sm:text-7xl lg:text-8xl">
              Something new is on the way.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/62 sm:text-xl">
              We are preparing a sharper digital experience for Pshiva. Leave us
              a note and we will get back to you soon.
            </p>
          </div>

          <ContactForm />
        </section>
      </div>
    </main>
  );
}
