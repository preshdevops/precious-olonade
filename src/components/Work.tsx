import Image from "next/image";
import { projects } from "@/data/projects";

const link = "inline-flex min-h-11 items-center rounded-full border border-line px-5 text-sm font-medium transition-colors hover:border-ink";

export default function Work() {
  return (
    <section id="work" className="scroll-mt-8 pt-10">
      <span id="projects" aria-hidden="true" />
      <p className="watermark px-4 text-center" aria-hidden="true">recent projects</p>
      <h2 className="statement mx-auto mt-16 max-w-[15em] px-5 text-center !text-[clamp(1.9rem,3.8vw,3.5rem)]">
        Desktop, web and mobile products I&rsquo;ve built or helped build.
      </h2>

      <ul className="mt-20 grid gap-x-6 gap-y-16 px-5 md:grid-cols-2 md:px-14">
        {projects.map((p, i) => (
          <li key={p.id} className={i === 0 ? "md:col-span-2" : ""}>
            <div className="relative aspect-[11/6] overflow-hidden rounded-2xl border border-line bg-wash">
              <Image
                src={`/covers/${p.id}.jpg`}
                alt={p.id === "makarios" ? "Makarios app screen designs" : `${p.name} screenshot`}
                fill
                sizes={i === 0 ? "100vw" : "(min-width: 768px) 50vw, 100vw"}
                className="object-cover object-left-top"
              />
            </div>
            <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="text-2xl font-semibold tracking-tight">{p.name}</h3>
              <p className="text-sm text-soft">{p.tagline} · {p.status}</p>
            </div>
            <p className="mt-2 max-w-xl text-lg text-soft">{p.description}</p>
            <details className="group mt-3 max-w-2xl">
              <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 font-medium underline underline-offset-4">
                The story <span aria-hidden="true" className="transition-transform group-open:rotate-45">+</span>
              </summary>
              <dl className="mt-3 space-y-4 border-t border-line pt-5">
                {[["Why I built it", p.whyBuilt], ["How it works", p.howItWorks], ["What I learned", p.learnings]].map(([term, text]) => (
                  <div key={term}>
                    <dt className="font-semibold">{term}</dt>
                    <dd className="mt-1 text-soft">{text}</dd>
                  </div>
                ))}
                <div>
                  <dt className="font-semibold">Built with</dt>
                  <dd className="mt-1 text-soft">{p.stackList.join(", ")}</dd>
                </div>
              </dl>
            </details>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.liveUrl && <a className={link} href={p.liveUrl} target="_blank" rel="noopener noreferrer">Visit site ↗</a>}
              {p.githubUrl && <a className={link} href={p.githubUrl} target="_blank" rel="noopener noreferrer">GitHub ↗</a>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
