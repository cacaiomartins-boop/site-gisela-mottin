import { clinic, couple } from "../data/clinic";
import { CheckIcon } from "./Icons";
import Reveal from "./Reveal";

export default function Couple() {
  return (
    <section id="terapia-de-casal" className="bg-sand py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal><p className="eyebrow">{couple.eyebrow}</p></Reveal>
          <Reveal delay={80}><h2 className="section-title">{couple.title}</h2></Reveal>
          {couple.intro.map((p, i) => (
            <Reveal key={i} delay={140 + i * 60}>
              <p className="mt-5 text-lg font-light leading-relaxed text-ink/80">{p}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14">
          <h3 className="text-center font-display text-2xl text-petrol sm:text-3xl">{couple.topicsTitle}</h3>
        </Reveal>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {couple.topics.map((t, i) => (
            <li key={t.title}>
              <Reveal delay={(i % 2) * 80} className="h-full">
                <div className="flex h-full gap-4 rounded-[1.5rem] border border-petrol/10 bg-white p-6">
                  <span className="mt-0.5 flex h-8 w-8 flex-none items-center justify-center rounded-full bg-sage-soft text-petrol">
                    <CheckIcon className="h-4 w-4" />
                  </span>
                  <p className="leading-relaxed text-ink/80">
                    <strong className="font-medium text-petrol">{t.title}:</strong> {t.text}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mx-auto mt-14 max-w-3xl">
          <div className="rounded-[1.75rem] border border-coral/40 bg-white p-8 sm:p-10">
            <div className="space-y-5 leading-relaxed text-ink/80">
              {couple.deep.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <p className="mt-6 border-t border-petrol/10 pt-6 font-display text-xl leading-snug text-petrol sm:text-2xl">
              {couple.preventive}
            </p>
          </div>
        </Reveal>

        <Reveal className="mt-10 text-center">
          <a href={clinic.whatsappLink} target="_blank" rel="noreferrer" className="btn btn-primary">
            {couple.cta}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
