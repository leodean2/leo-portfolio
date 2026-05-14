import { useRef, useEffect } from "react";
import { Briefcase, Award } from "lucide-react";

const experiences = [
  {
    company: "NAYA SOLUTIONS LTD",
    role: "IT / Networking Intern",
    period: "June 2025 – August 2025",
    type: "Internship",
    highlights: [
      "Simulated enterprise network in Packet Tracer with OSPF, VLANs, and ACLs",
      "Troubleshot lab connectivity issues using ping, traceroute, and switch port diagnostics",
      "Documented IP addressing schemes and created Visio topology diagrams for group projects",
    ],
  },
];

const certifications = [
  {
    name: "Web Development & MERN Stack",
    issuer: "Power Learn Project",
    icon: "🏅",
  },
];

export default function Experience() {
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
    <section id="experience" className="py-24 px-6">
      <div className="max-w-6xl mx-auto section-fade" ref={ref}>
        <div className="flex items-center gap-4 mb-12">
          <span className="font-mono text-accent text-sm">04.</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold">Experience</h2>
          <div className="flex-1 h-px bg-[#1e1e2e] ml-4" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Work experience */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Briefcase size={16} className="text-accent" />
              <h3 className="font-display font-semibold text-white">Work Experience</h3>
            </div>

            {experiences.map((exp) => (
              <div
                key={exp.company}
                className="border border-[#1e1e2e] rounded-2xl p-6 bg-[#111118] hover:border-accent/30 transition-colors duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="font-display font-bold text-white">{exp.role}</h4>
                    <p className="text-accent text-sm font-mono mt-1">{exp.company}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-mono border border-accent-2/30 text-accent-2 px-2 py-1 rounded-full">
                      {exp.type}
                    </span>
                    <p className="text-xs text-muted font-mono mt-2">{exp.period}</p>
                  </div>
                </div>

                <ul className="space-y-2">
                  {exp.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-400 font-body">
                      <span className="text-accent mt-1 flex-shrink-0">▸</span>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Award size={16} className="text-accent-2" />
              <h3 className="font-display font-semibold text-white">Certifications</h3>
            </div>

            <div className="flex flex-col gap-4">
              {certifications.map((cert) => (
                <div
                  key={cert.name}
                  className="border border-[#1e1e2e] rounded-2xl p-5 bg-[#111118] hover:border-accent-2/30 transition-colors duration-300 flex items-center gap-4"
                >
                  <span className="text-3xl">{cert.icon}</span>
                  <div>
                    <p className="font-display font-semibold text-white text-sm">{cert.name}</p>
                    <p className="text-xs text-muted font-mono mt-1">{cert.issuer}</p>
                  </div>
                </div>
              ))}

              {/* Soft skills */}
              <div className="border border-[#1e1e2e] rounded-2xl p-5 bg-[#111118] mt-2">
                <p className="text-xs font-mono text-muted uppercase tracking-wider mb-4">Soft Skills</p>
                <div className="flex flex-wrap gap-2">
                  {["Team Collaboration", "Problem-Solving", "Time Management", "Technical Documentation", "Communication"].map((s) => (
                    <span key={s} className="text-xs font-body border border-[#1e1e2e] text-gray-300 px-3 py-1.5 rounded-full hover:border-accent/50 hover:text-accent transition-all duration-200">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
