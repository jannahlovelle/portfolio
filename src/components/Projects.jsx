import { useState } from "react";
import ScrollReveal from "./ScrollReveal";

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const projects = [
    {
      id: 1,
      title: "TawagLigtas (FastShot AI MVP)",
      description:
        "Hackathon project built using FastShot AI and ChatGPT. Displays a list of nearby first responders and a prominent 911 button to address the lack of a centralized emergency number in the Philippines.",
      categories: ["AI / Hackathons"],
      tags: [
        "FastShot AI",
        "ChatGPT",
        "Prompt Engineering",
        "Rapid Prototyping",
      ],
      github:
        "https://fastshot.ai/gallery/0d477401-a851-4bcd-b3ef-1d0bbc63faca",
    },
    {
      id: 2,
      title: "Couplebox Mobile Website Replication",
      description:
        "Recreated approximately 60% of the Couplebox mobile website using FlutterFlow. Features Google Authentication via Firebase, custom onboarding flow, core homepage logic, reusable components, and pop-ups.",
      categories: ["Mobile / Low-Code"],
      tags: ["FlutterFlow", "Firebase", "Google Auth", "UI Replications"],
      github: "https://couple-box2-ufaet8.flutterflow.app/",
    },
    {
      id: 3,
      title: "Civilify (Capstone Project)",
      description:
        "An AI-powered legal assistant built within a 5-person team. Features a React-based chatbot UI that assesses case plausibility and provides conversational legal guidance.",
      categories: ["Web Apps"],
      tags: ["React.js", "OpenAI GPT-3.5/4o", "Tailwind CSS", "Node.js"],
      github: "https://github.com/keithruezyl1/CivilifyG48",
    },
    {
      id: 4,
      title: "Pawfect Match (Academic Project)",
      description:
        "Android mobile application developed for pet breeding matchmaking. Features full CRUD operations for pet profiles, a home page feed, user authentication, and MongoDB integration.",
      categories: ["Mobile / Low-Code"],
      tags: ["Android Studio", "Java", "MongoDB", "Mobile CRUD"],
      github: "https://github.com/jannahlovelle/pawfect-match",
    },
  ];

  const categories = [
    "All",
    "Web Apps",
    "Mobile / Low-Code",
    "AI / Hackathons",
  ];

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) =>
          project.categories.includes(activeCategory),
        );

  return (
    <section id="projects" className="py-16 bg-darker">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-12" stagger={80}>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Featured <span className="text-purple-accent">Projects</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Showcasing full-stack apps, low-code mobile builds, and AI
            integrations
          </p>
        </ScrollReveal>

        {/* Category Filter */}
        <ScrollReveal
          className="flex flex-wrap justify-center gap-4 mb-12"
          stagger={70}
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                activeCategory === category
                  ? "bg-gradient-to-r from-purple-accent to-blue-accent text-white shadow-glow"
                  : "bg-purple-accent/10 text-purple-light border border-purple-accent/30 hover:border-purple-accent/60"
              }`}
            >
              {category}
            </button>
          ))}
        </ScrollReveal>

        {/* Projects Grid */}
        <ScrollReveal className="grid md:grid-cols-2 gap-8" stagger={130}>
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group p-6 bg-gradient-to-br from-purple-accent/5 to-blue-accent/5 border border-purple-accent/30 rounded-xl backdrop-blur-xl hover:border-purple-accent/60 hover:shadow-glow transition-all duration-300 hover:-translate-y-2"
            >
              {/* Project Header */}
              <div className="mb-4">
                <div className="flex flex-wrap gap-2 mb-3">
                  {project.categories.map((cat) => (
                    <span
                      key={cat}
                      className="px-3 py-1 text-xs font-semibold text-purple-light bg-purple-accent/20 rounded-full border border-purple-accent/30"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-purple-light transition-colors">
                  {project.title}
                </h3>
              </div>

              {/* Description */}
              <p className="text-gray-300 mb-6 leading-relaxed">
                {project.description}
              </p>

              {/* Tech Tags */}
              <div className="mb-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs font-medium text-gray-300 bg-blue-accent/10 border border-blue-accent/30 rounded-md hover:bg-blue-accent/20 transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* GitHub Link */}
              <a
                href={project.github}
                className="inline-flex items-center gap-2 text-purple-light font-semibold hover:text-purple-accent transition-colors group/link"
              >
                View Here →
              </a>
            </div>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}
