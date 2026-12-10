import SpotifyWidget from "./SpotifyWidget";

const email = "segunolonade03@gmail.com";
const links = [
  ["GitHub", "https://github.com/preshdevops"],
  ["LinkedIn", "https://www.linkedin.com/in/precious-olonade/"],
  ["Writing", "https://preciouswrites.vercel.app"],
];

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-8 px-5 pt-40 md:px-14">
      <h2 className="statement">Have something to build?</h2>
      <a href={`mailto:${email}`} className="statement mt-2 inline-block break-all text-faint underline decoration-2 underline-offset-8 transition-colors hover:text-ink !text-[clamp(1.35rem,4.6vw,4rem)]">
        {email}
      </a>
      <div className="mt-12 flex flex-wrap items-end justify-between gap-8">
        <ul className="flex gap-6 text-lg font-medium">
          {links.map(([label, href]) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:underline">{label} ↗</a>
            </li>
          ))}
        </ul>
        <SpotifyWidget />
      </div>
    </section>
  );
}
