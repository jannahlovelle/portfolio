import { useState, useEffect } from "react";
import ScrollReveal from "./ScrollReveal";
import MemoryMatchGame from "./MemoryMatchGame";

export default function Hero() {
  const [displayedText, setDisplayedText] = useState("");
  const [titleMounted, setTitleMounted] = useState(false);
  const fullText = "Full-Stack Developer | Low-Code Developer | AI Innovator";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < fullText.length) {
        setDisplayedText(fullText.substring(0, index + 1));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 30);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setTitleMounted(true), 140);
    return () => clearTimeout(t);
  }, []);

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-16 md:pt-20 pb-8 md:pb-0 bg-gradient-to-b from-dark via-darker to-dark relative overflow-hidden"
    >
      <div className="absolute top-10 md:top-20 left-0 md:left-10 w-48 md:w-96 h-48 md:h-96 bg-purple-accent/20 rounded-full blur-3xl opacity-20 animate-pulse-slow" />
      <div className="absolute bottom-10 md:bottom-10 right-0 md:right-10 w-48 md:w-96 h-48 md:h-96 bg-blue-accent/20 rounded-full blur-3xl opacity-20 animate-pulse-slow" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <ScrollReveal className="space-y-6 md:space-y-8" stagger={140}>
            <div>
              <h1
                className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 md:mb-4 leading-tight transition-all duration-700 ease-out transform ${titleMounted ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`}
              >
                Jannah Lovelle
                <span
                  className={`bg-gradient-to-r from-purple-accent via-blue-accent to-teal-accent bg-clip-text text-transparent block mt-2 transition-all duration-700 ease-out ${titleMounted ? "opacity-100 translate-x-0" : "opacity-0 translate-x-2"}`}
                >
                  B. Sendrijas
                </span>
              </h1>
              <div className="h-10 md:h-12 mb-4 md:mb-6">
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-purple-light font-semibold">
                  {displayedText}
                  <span className="animate-pulse">|</span>
                </p>
              </div>
            </div>

            <p className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed max-w-lg">
              BSIT Graduate from Cebu Institute of Technology – University with
              specialized experience in rapid application development using
              FlutterFlow, full-stack web development, and AI-assisted
              engineering.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 pt-2 md:pt-4">
              <button
                onClick={() => scrollTo("projects")}
                className="px-6 sm:px-8 py-3 md:py-4 bg-gradient-to-r from-purple-accent to-blue-accent text-white font-semibold text-sm md:text-base rounded-lg hover:shadow-glow transition-all duration-300 hover:scale-105 active:scale-95"
              >
                View My Projects
              </button>
              <a
                href="/public/Sendrijas_Resume.pdf"
                download
                className="px-6 sm:px-8 py-3 md:py-4 border-2 border-purple-light text-purple-light font-semibold text-sm md:text-base rounded-lg hover:bg-purple-accent/10 transition-all duration-300 text-center"
              >
                Download Resume
              </a>
            </div>
          </ScrollReveal>

          <MemoryMatchGame onContactClick={() => scrollTo("contact")} />
        </div>
      </div>
    </section>
  );
}
