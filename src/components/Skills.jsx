import { useRef, useEffect } from "react";

const skillGroups = [
  {
    category: "Languages",
    color: "accent",
    skills: ["Python", "JavaScript", "Java", "PHP"],
  },
  {
    category: "Frontend",
    color: "accent-2",
    skills: ["HTML", "CSS", "React", "Tailwind CSS"],
  },
  {
    category: "Backend",
    color: "accent",
    skills: ["Node.js", "Express", "Django"],
  },
  {
    category: "Databases",
    color: "accent-2",
    skills: ["PostgreSQL", "MySQL", "MongoDB"],
  },
  {
    category: "Networking",
    color: "accent",
    skills: ["Routing & Switching", "IP Addressing", "VLANs", "OSPF", "Wireshark", "Packet Tracer"],
  },
  {
    category: "Tools",
    color: "accent-2",
    skills: ["Git & GitHub", "VS Code", "Postman", "Docker", "NetBeans", "MS Office"],
  },
];

export default function Skills() {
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
    <section id="skills" className="py-24 px-6 bg-[#111118]/40">
      <div className="max-w-6xl mx-auto section-fade" ref={ref}>
        <div className="flex items-center gap-4 mb-12">
          <span className="font-mono text-accent text-sm">02.</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold">Skills</h2>
          <div className="flex-1 h-px bg-[#1e1e2e] ml-4" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map(({ category, color, skills }) => (
            <div
              key={category}
              className="border border-[#1e1e2e] rounded-xl p-6 bg-[#0a0a0f] hover:border-accent/30 transition-colors duration-300"
            >
              <h3
                className={`font-display font-semibold text-sm uppercase tracking-widest mb-4 ${
                  color === "accent" ? "text-accent" : "text-accent-2"
                }`}
              >
                {category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((s) => (
                  <span
                    key={s}
                    className="text-xs font-mono border border-[#1e1e2e] text-gray-300 px-3 py-1.5 rounded-full hover:border-accent/50 hover:text-accent transition-all duration-200"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
