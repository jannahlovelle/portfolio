import { useEffect, useState } from "react";
import profileImg from "../assets/profile.png";
import { certifications } from "../data/certifications";
import ScrollReveal from "./ScrollReveal";

const AnimatedCounter = ({ end, duration = 2000 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [end, duration]);

  return <span>{count}</span>;
};

export default function About() {
  const stats = [
    { value: 500, label: "Hours OJT Experience", suffix: "+" },
    { value: 4, label: "Core Featured Projects", suffix: "+" },
    { value: 20, label: "Tech Skills & Databases", suffix: "+" },
    { value: certifications.length, label: "Certifications", suffix: "" },
  ];

  const profileData = [
    {
      label: "Education",
      value: "BS Information Technology, CIT-U (Class of 2026)",
    },
    { label: "Location", value: "Cebu City, Philippines" },
    { label: "Email", value: "jannahlovellesendrijas@gmail.com" },
    { label: "GitHub", value: "github.com/jannahlovelle" },
  ];

  return (
    <section id="about" className="py-12 md:py-16 bg-darker">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-12 md:mb-16" stagger={80}>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            About <span className="text-purple-accent">Me</span>
          </h2>
          <p className="text-gray-400 text-sm md:text-lg">
            Get to know more about my background and experience
          </p>
        </ScrollReveal>

        {/* Main Content */}
        <ScrollReveal
          className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 mb-12 md:mb-16"
          stagger={140}
        >
          {/* Left - Avatar */}
          <div className="flex flex-col justify-center items-center order-2 md:order-1 md:col-span-4">
            <div className="relative w-44 sm:w-56 md:w-72 h-44 sm:h-56 md:h-72 rounded-2xl bg-gradient-to-br from-purple-accent/10 to-blue-accent/10 backdrop-blur-xl border border-purple-accent/20 overflow-hidden shadow-glow flex items-center justify-center">
              <img
                src={profileImg}
                alt="Jannah Lovelle — Professional headshot"
                className="w-[94%] h-[94%] object-cover rounded-2xl ring-2 ring-white/5 transition-transform duration-300 hover:scale-[1.02]"
                loading="lazy"
                decoding="async"
              />
            </div>

            {/* Compact status badges under avatar */}
            <div className="mt-4 flex flex-col items-center gap-2">
              <span className="text-sm font-semibold text-purple-light">
                Web Development
              </span>
              <div className="flex gap-2">
                <span className="px-3 py-1 text-xs font-medium bg-purple-accent/15 text-purple-light rounded-full border border-purple-accent/20">
                  Seeking Employment
                </span>
                <span className="px-3 py-1 text-xs font-medium bg-blue-accent/10 text-blue-200 rounded-full border border-blue-accent/20">
                  Available May 2026
                </span>
              </div>
            </div>
          </div>

          {/* Right - Profile Info */}
          <div className="space-y-6 md:space-y-8 order-1 md:order-2 md:col-span-8">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 md:mb-4">
                Bridging Full-Stack Engineering with Low-Code Innovation
              </h3>
              <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-3 md:mb-4">
                I bridge the gap between traditional full-stack engineering and
                rapid low-code development. With a deep baseline in tech stack
                principles, cloud systems, and prompt engineering, I build
                robust, production-ready modules efficiently.
              </p>
              <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                My expertise spans from React and Node.js to FlutterFlow and AI
                integrations, enabling me to deliver scalable solutions across
                web, mobile, and emerging technologies.
              </p>
            </div>

            {/* Profile Grid */}
            <div className="grid grid-cols-1 gap-3 md:gap-4">
              {profileData.map((item, index) => (
                <div
                  key={index}
                  className="p-3 md:p-4 bg-purple-accent/5 border border-purple-accent/20 rounded-lg hover:bg-purple-accent/10 transition-colors"
                >
                  <p className="text-purple-light text-xs md:text-sm font-semibold mb-1">
                    {item.label}
                  </p>
                  <p className="text-gray-300 text-xs sm:text-sm break-all">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Stats Grid */}
        <ScrollReveal
          className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6"
          stagger={120}
        >
          {stats.map((stat, index) => (
            <div
              key={index}
              className="p-4 md:p-6 bg-gradient-to-br from-purple-accent/10 to-blue-accent/10 backdrop-blur-xl border border-purple-accent/30 rounded-xl hover:border-purple-accent/60 transition-all duration-300 hover:shadow-glow group"
            >
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-purple-light mb-2">
                <AnimatedCounter end={stat.value} />
                {stat.suffix}
              </div>
              <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-tight">
                {stat.label}
              </p>
            </div>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}
