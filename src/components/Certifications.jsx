import { certifications } from "../data/certifications";
import ScrollReveal from "./ScrollReveal";

export default function Certifications() {
  return (
    <section id="certifications" className="py-12 md:py-16 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-8" stagger={80}>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Certifications &amp;{" "}
            <span className="text-purple-accent">Training</span>
          </h2>
          <p className="text-gray-400 text-sm md:text-base">
            Professional certifications and specialized training programs
          </p>
        </ScrollReveal>

        <ScrollReveal
          className="grid sm:grid-cols-1 md:grid-cols-3 gap-6"
          stagger={130}
        >
          {certifications.map((c, idx) => {
            const card = (
              <div
                className={`p-5 bg-gradient-to-br from-purple-accent/5 to-blue-accent/5 border border-purple-accent/30 rounded-2xl backdrop-blur-xl ${c.link ? "hover:shadow-glow transition-shadow duration-200" : ""}`}
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg md:text-xl font-bold text-white">
                    {c.title}
                  </h3>
                  <span className="text-xs md:text-sm px-2 py-1 rounded-full bg-green-600/15 text-green-300 border border-green-600/20">
                    {c.status}
                  </span>
                </div>
                <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                  {c.description}
                </p>
              </div>
            );

            return c.link ? (
              <a
                key={idx}
                href={c.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
                aria-label={`Open certificate: ${c.title}`}
              >
                {card}
              </a>
            ) : (
              <div key={idx}>{card}</div>
            );
          })}
        </ScrollReveal>
      </div>
    </section>
  );
}
