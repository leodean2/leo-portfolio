import { useRef, useEffect } from "react";
import { ExternalLink, User } from "lucide-react";
import { GithubIcon } from "./Icons";

const projects = [
  {
    name: "FitCoach App",
    emoji: "🏋️",
    description:
      "Many people who work out fail to track their progress. FitCoach solves this by letting you log workouts and generating a report that shows whether you've improved, stagnated, or regressed. It also features a body transformation section to inspire others, and a coaching area where trainers can share workout programs.",
    problem: "Lack of structured workout progress tracking",
    solution: "Automated progress reports with visual transformation gallery & coach programs",
    learned: "Sharpened React and Tailwind CSS skills significantly while building this project.",
    role: "Sole Developer",
    tech: ["React", "Tailwind CSS", "Node.js"],
    github: "https://github.com/leodean2/fitness-coaching-app",
    live: "https://fitness-coaching-app-sigma.vercel.app/",
    featured: true,
  },
  {
    name: "Student Management System",
    emoji: "🎓",
    description:
      "A database-driven system for managing student records and course enrollment, built as part of the Database Design & Management coursework. Features a Java GUI for performing CRUD operations on student data.",
    problem: "Manual management of student records is error-prone and inefficient",
    solution: "MySQL-backed Java application with normalized schema and a clean GUI interface",
    learned: "Deepened understanding of database normalization (3NF), ER diagram design, and Java Swing GUI development.",
    role: "Solo Academic Project",
    tech: ["Java", "MySQL", "NetBeans"],
    github: null,
    live: null,
    featured: false,
  },
];

export default function Projects() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto section-fade" ref={ref}>
        <div className="flex items-center gap-4 mb-12">
          <span className="font-mono text-accent text-sm">03.</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold">Projects</h2>
          <div className="flex-1 h-px bg-[#1e1e2e] ml-4" />
        </div>

        <div className="space-y-8">
          {projects.map((p) => (
            <div
              key={p.name}
              className="border border-[#1e1e2e] rounded-2xl overflow-hidden bg-[#111118] hover:border-accent/40 transition-colors duration-300"
            >
              {/* Header bar */}
              <div className="border-b border-[#1e1e2e] px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{p.emoji}</span>
                  <div>
                    <h3 className="font-display font-bold text-white text-lg">{p.name}</h3>
                    <div className="flex items-center gap-1 text-xs text-muted font-mono mt-0.5">
                      <User size={11} /> {p.role}
                    </div>
                  </div>
                </div>
                {p.featured && (
                  <span className="text-xs font-mono border border-accent/40 text-accent px-3 py-1 rounded-full">
                    Featured
                  </span>
                )}
              </div>

              <div className="p-6 grid md:grid-cols-3 gap-6">
                <div className="md:col-span-2">
                  <p className="text-gray-400 font-body leading-relaxed mb-4">{p.description}</p>

                  <div className="grid sm:grid-cols-2 gap-4 mb-6">
                    <div className="bg-[#0a0a0f] rounded-xl p-4 border border-[#1e1e2e]">
                      <span className="text-xs font-mono text-muted uppercase tracking-wider">Problem</span>
                      <p className="text-sm text-gray-300 mt-1 font-body">{p.problem}</p>
                    </div>
                    <div className="bg-[#0a0a0f] rounded-xl p-4 border border-[#1e1e2e]">
                      <span className="text-xs font-mono text-muted uppercase tracking-wider">Solution</span>
                      <p className="text-sm text-gray-300 mt-1 font-body">{p.solution}</p>
                    </div>
                  </div>

                  <div className="bg-accent/5 border border-accent/20 rounded-xl p-4 mb-6">
                    <span className="text-xs font-mono text-accent uppercase tracking-wider">What I Learned</span>
                    <p className="text-sm text-gray-300 mt-1 font-body">{p.learned}</p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <span key={t} className="font-mono text-xs border border-[#1e1e2e] text-gray-400 px-3 py-1 rounded-full">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-2 bg-accent text-bg font-display font-semibold text-sm px-5 py-3 rounded-xl hover:bg-accent/90 transition-all duration-200"
                    >
                      <ExternalLink size={15} /> Live Demo
                    </a>
                  )}
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-2 border border-[#1e1e2e] text-gray-300 text-sm px-5 py-3 rounded-xl hover:border-accent/50 hover:text-accent transition-all duration-200 font-body"
                    >
                      <GithubIcon size={15} /> View Code
                    </a>
                  )}
                  {!p.live && !p.github && (
                    <div className="border border-dashed border-[#1e1e2e] rounded-xl p-4 text-center">
                      <p className="text-xs text-muted font-mono">Academic project</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}

          {/* More projects teaser */}
          <div className="border border-dashed border-[#1e1e2e] rounded-2xl p-8 text-center">
            <p className="text-muted font-body mb-3">More projects coming soon...</p>
            <a
              href="https://github.com/leodean2"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-accent hover:underline font-mono"
            >
              <GithubIcon size={15} /> See all repos on GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
