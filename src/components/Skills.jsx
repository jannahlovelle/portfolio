import ScrollReveal from "./ScrollReveal";

export default function Skills() {
  const skillsData = [
    {
      category: "Front-End",
      icon: "🎨",
      skills: [
        "React.js",
        "Next.js",
        "Vite",
        "Tailwind CSS",
        "HTML5",
        "CSS3",
        "JavaScript",
        "TypeScript",
      ],
    },
    {
      category: "Back-End & Mobile",
      icon: "⚙️",
      skills: [
        "FlutterFlow",
        "Node.js",
        "Express.js",
        "Spring Boot",
        "Java",
        "Python",
        "Django",
      ],
    },
    {
      category: "Databases & DevOps",
      icon: "💾",
      skills: [
        "PostgreSQL",
        "MySQL",
        "MongoDB",
        "Supabase",
        "Git",
        "GitHub Actions (CI/CD)",
        "Vercel",
        "AWS (EC2, S3, IAM)",
      ],
    },
    {
      category: "AI Tools & Workflow",
      icon: "🤖",
      skills: [
        "Prompt Engineering",
        "Google AI Studio",
        "FastShot AI",
        "Gamma",
        "Notion",
        "Agile / Scrum",
      ],
    },
  ];

  return (
    <section id="skills" className="py-12 md:py-16 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-12 md:mb-16" stagger={80}>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Technical <span className="text-purple-accent">Stack</span>
          </h2>
          <p className="text-gray-400 text-sm md:text-lg">
            Tools and technologies I've worked with
          </p>
        </ScrollReveal>

        {/* Skills Grid */}
        <ScrollReveal
          className="grid sm:grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-10 md:mb-16"
          stagger={130}
        >
          {skillsData.map((skillGroup, index) => (
            <div
              key={index}
              className="p-6 md:p-8 bg-gradient-to-br from-purple-accent/10 to-blue-accent/10 border border-purple-accent/30 rounded-2xl backdrop-blur-xl hover:border-purple-accent/60 hover:shadow-glow transition-all duration-300 hover:-translate-y-1"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 md:gap-4 mb-5 md:mb-6">
                <span className="text-3xl md:text-4xl flex-shrink-0">
                  {skillGroup.icon}
                </span>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white">
                  {skillGroup.category}
                </h3>
              </div>

              {/* Skills List */}
              <div className="flex flex-wrap gap-2 md:gap-3">
                {skillGroup.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 md:px-4 py-1.5 md:py-2 text-xs md:text-sm bg-purple-accent/20 border border-purple-accent/40 rounded-lg text-gray-200 hover:bg-purple-accent/30 hover:border-purple-light transition-all duration-200 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </ScrollReveal>

        {/* Bottom Stats */}
        <ScrollReveal
          className="p-6 md:p-8 bg-gradient-to-r from-purple-accent/10 to-teal-accent/10 border border-teal-accent/30 rounded-2xl text-center"
          stagger={80}
        >
          <p className="text-gray-300 text-sm md:text-lg mb-2">
            Continuous learner with expertise in full-stack development
          </p>
          <p className="text-purple-light font-semibold text-sm md:text-base">
            Always exploring new technologies and frameworks
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
