import ScrollReveal from "./ScrollReveal";

export default function Experience() {
  const experiences = [
    {
      role: "OJT Intern – Mobile Development",
      company: "Technology Without Borders (via The Interns Hub)",
      timeline: "January 6, 2026 – April 20, 2026 (500+ hrs)",
      contributions: [
        "Developed and replicated application features using FlutterFlow; integrated Firebase authentication and backend services.",
        "Implemented API integrations including Google Maps Platform APIs; debugged location picker issues caused by incomplete API configuration.",
        "Built fully functional modules: onboarding flow, To-Do List (with categorization), Memories (full CRUD), and Trips (map auto-centering, expense calculations/splits, real-time search).",
        "Created custom FlutterFlow actions (e.g., randomly select a question from a coded list).",
        "Took on a team coordination role: initiated daily sync meetings, monitored weekly deliverables, created a standardized presentation template, consolidated team progress, and presented to leadership.",
        "Authored multiple reflective articles on no-code/AI development for NoCodeMentor and created Notion workflows for team tracking.",
      ],
    },
  ];

  return (
    <section id="experience" className="py-12 md:py-16 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-12 md:mb-16" stagger={80}>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Relevant <span className="text-purple-accent">Experience</span>
          </h2>
          <p className="text-gray-400 text-sm md:text-lg">
            My professional journey and key contributions
          </p>
        </ScrollReveal>

        {/* Timeline Cards */}
        <ScrollReveal className="space-y-6 md:space-y-8" stagger={140}>
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="p-6 md:p-8 bg-gradient-to-r from-purple-accent/5 to-blue-accent/5 border border-purple-accent/30 rounded-2xl backdrop-blur-xl hover:border-purple-accent/60 hover:shadow-glow transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6 pb-6 border-b border-purple-accent/20">
                <div className="min-w-0">
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-2">
                    {exp.role}
                  </h3>
                  <p className="text-purple-light text-base sm:text-lg font-semibold mb-2">
                    {exp.company}
                  </p>
                  <p className="text-gray-400 text-xs sm:text-sm">
                    📅 {exp.timeline}
                  </p>
                </div>
              </div>

              {/* Key Contributions */}
              <div>
                <h4 className="text-white font-semibold mb-4 text-base md:text-lg">
                  Key Contributions:
                </h4>
                <ul className="space-y-2 md:space-y-3">
                  {exp.contributions.map((contribution, idx) => (
                    <li key={idx} className="flex gap-3 md:gap-4">
                      <span className="text-purple-accent font-bold flex-shrink-0">
                        •
                      </span>
                      <span className="text-gray-300 text-sm md:text-base leading-relaxed">
                        {contribution}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}
