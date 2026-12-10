import Image from "next/image";

const now = [
  ["Product", "Working out what makes a product useful, and validating ideas early."],
  ["Android", "Building with Kotlin and Jetpack Compose, with offline support in mind."],
  ["Rust", "Working through the Rust book and writing small command-line tools."],
  ["Tech for development", "Practical software for community tools, education and civic groups."],
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-8 px-5 pt-40 md:px-14">
      <h2 className="statement max-w-[16em]">
        I studied Computer Science at Osun State University.{" "}
        <span className="text-faint">I like figuring out a problem, then building around it.</span>
      </h2>

      <div className="mt-16 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <Image
          src="/me.jpg"
          width={1080}
          height={810}
          sizes="(min-width: 1024px) 50vw, 100vw"
          alt="Precious at his Osun State University convocation, smiling in a tan suit"
          className="h-auto w-full rounded-2xl"
        />
        <div className="space-y-5 text-lg leading-relaxed text-soft">
          <p>I write backend logic in Django, build Android apps with Kotlin and learn Rust to understand what happens lower down. The part I enjoy most is turning a concept into something a person can use.</p>
          <p>At university I focused on software fundamentals, web systems and mobile development. Volunteering with TSDI and OSPCN showed me how everyday people and local communities deal with technology.</p>
          <p>I&rsquo;m looking for early-career product engineering and developer roles, on a team that cares about quality.</p>
          <p>Away from code: writing, film and Manchester United.</p>
          <p className="pt-3 text-2xl font-semibold tracking-tight text-ink">Build with intention. Ship with purpose.</p>
        </div>
      </div>

      <div id="now" className="mt-28 scroll-mt-8">
        <h3 className="text-2xl font-semibold tracking-tight">What I&rsquo;m on now</h3>
        <dl className="mt-6 border-t border-line">
          {now.map(([term, text]) => (
            <div key={term} className="grid gap-1 border-b border-line py-5 md:grid-cols-[18rem_1fr]">
              <dt className="font-medium">{term}</dt>
              <dd className="text-soft">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
