import { useRef, useEffect } from "react";
import { Code2, Cpu, Globe } from "lucide-react";

const highlights = [
  { icon: Globe, title: "Web Development", desc: "Building full-stack web apps with modern tools like React, Node.js, and Django." },
  { icon: Cpu, title: "AI / ML", desc: "Currently learning and practicing machine learning concepts and integrating AI into projects." },
  { icon: Code2, title: "Open Source", desc: "Active on GitHub with consistent contributions and personal projects." },
];

export default function About() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto section-fade" ref={ref}>
        <div className="flex items-center gap-4 mb-12">
          <span className="font-mono text-accent text-sm">01.</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold">About Me</h2>
          <div className="flex-1 h-px bg-[#1e1e2e] ml-4" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <p className="text-gray-400 leading-relaxed mb-4 font-body">
              I'm <span className="text-white font-medium">Leo Dean Mugambi</span>, a 3rd year Information Technology
              student at <span className="text-accent">Multimedia University of Kenya</span>, expected to graduate in 2027.
            </p>
            <p className="text-gray-400 leading-relaxed mb-4 font-body">
              I'm passionate about building meaningful web applications that solve everyday problems. My main focus is
              full-stack development, with a growing interest in AI/ML and how it can be woven into modern software.
            </p>
            <p className="text-gray-400 leading-relaxed font-body">
              When I'm not coding, I enjoy exploring system design concepts, learning new frameworks, and documenting
              my learning journey. I'm actively looking for internship opportunities where I can grow and contribute.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                ["University", "Multimedia University of Kenya"],
                ["Course", "Information Technology"],
                ["Year", "3rd Year"],
                ["Graduation", "2027"],
                ["Location", "Kenya"],
                ["Status", "Open to opportunities"],
              ].map(([k, v]) => (
                <div key={k}>
                  <span className="text-xs text-muted font-mono uppercase tracking-wider">{k}</span>
                  <p className="text-sm text-gray-200 font-body mt-0.5">{v}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {highlights.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="border border-[#1e1e2e] rounded-xl p-5 hover:border-accent/40 transition-colors duration-300 bg-[#111118]"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                    <Icon size={16} className="text-accent" />
                  </div>
                  <h3 className="font-display font-semibold text-white">{title}</h3>
                </div>
                <p className="text-sm text-gray-400 font-body">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
