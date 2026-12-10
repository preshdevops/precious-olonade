import About from "@/components/About";
import Contact from "@/components/Contact";
import Dock from "@/components/Dock";
import Hero from "@/components/Hero";
import StatusBar from "@/components/StatusBar";
import Work from "@/components/Work";

export default function Home() {
  return (
    <div className="md:pb-52">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <main id="main-content">
        <Hero />
        <Work />
        <About />
        <Contact />
      </main>
      <Dock />
      <StatusBar />
    </div>
  );
}
