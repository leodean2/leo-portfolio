import { useRef, useEffect } from "react";
import { GraduationCap, BookOpen } from "lucide-react";

const coursework = [
  "Object-Oriented Programming",
  "Database Design & Management",
  "Web Development",
  "Networking Fundamentals",
  "System Analysis & Design",
  "Data Structures",
  "Software Engineering",
];

export default function Education() {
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
    <section id="education" className="py-24 px-6 bg-[#111118]/40">
      <div className="max-w-6xl mx-auto section-fade" ref={ref}>
        <div className="flex items-center gap-4 mb-12">
          <span className="font-mono text-accent text-sm">05.</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold">Education</h2>
          <div className="flex-1 h-px bg-[#1e1e2e] ml-4" />
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="border border-[#1e1e2e] rounded-2xl p-8 bg-[#0a0a0f] hover:border-accent/30 transition-colors duration-300">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                <GraduationCap size={22} className="text-accent" />
              </div>
              <div>
                <h3 className="font-display font-bold text-white text-lg">
                  Multimedia University of Kenya
                </h3>
                <p className="text-accent text-sm font-mono mt-1">Bachelor of Science — Information Technology</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <span className="text-xs text-muted font-mono uppercase tracking-wider">Status</span>
                <p className="text-sm text-gray-200 mt-1">3rd Year (Current)</p>
              </div>
              <div>
                <span className="text-xs text-muted font-mono uppercase tracking-wider">Graduation</span>
                <p className="text-sm text-gray-200 mt-1">September 2027</p>
              </div>
              <div>
                <span className="text-xs text-muted font-mono uppercase tracking-wider">Location</span>
                <p className="text-sm text-gray-200 mt-1">Nairobi, Kenya</p>
              </div>
              <div>
                <span className="text-xs text-muted font-mono uppercase tracking-wider">Available From</span>
                <p className="text-sm text-gray-200 mt-1">July 2026</p>
              </div>
            </div>

            {/* Timeline bar */}
            <div className="mb-2">
              <div className="flex justify-between text-xs text-muted font-mono mb-2">
                <span>2024</span><span>2027</span>
              </div>
              <div className="h-1.5 bg-[#1e1e2e] rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-accent to-accent-2 rounded-full" style={{ width: "60%" }} />
              </div>
              <p className="text-xs text-muted mt-2 font-mono">~60% complete</p>
            </div>
          </div>

          <div className="border border-[#1e1e2e] rounded-2xl p-8 bg-[#0a0a0f] hover:border-accent/30 transition-colors duration-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-accent-2/10 flex items-center justify-center">
                <BookOpen size={18} className="text-accent-2" />
              </div>
              <h3 className="font-display font-semibold text-white">Relevant Coursework</h3>
            </div>

            <div className="flex flex-col gap-3">
              {coursework.map((c, i) => (
                <div key={c} className="flex items-center gap-3">
                  <span className="font-mono text-xs text-muted w-6">{String(i + 1).padStart(2, "0")}</span>
                  <div className="flex-1 h-px bg-[#1e1e2e]" />
                  <span className="text-sm text-gray-300 font-body">{c}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
