import { useEffect, useState } from "react";
import { Mail, Download, ArrowDown } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";

const roles = [
  "Aspiring Full-Stack Developer",
  "3rd Year IT Student",
  "React Enthusiast",
  "Problem Solver",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout;
    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 60);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setRoleIndex((i) => (i + 1) % roles.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIndex]);

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center relative px-6 pt-24 pb-16 overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent-2/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full relative z-10">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 border border-[#1e1e2e] rounded-full px-4 py-1.5 mb-8 text-xs text-muted font-mono">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          Available for internships & junior roles
        </div>

        <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight mb-4">
          Hi, I'm{" "}
          <span className="gradient-text">Leo</span>
          <span className="text-gray-400">.</span>
        </h1>

        <div className="h-10 mb-6 flex items-center">
          <span className="font-display text-xl md:text-2xl text-gray-300">
            {displayed}
            <span className="inline-block w-0.5 h-6 bg-accent ml-0.5 animate-[blink_1s_step-end_infinite]" />
          </span>
        </div>

        <p className="text-gray-400 text-lg max-w-xl leading-relaxed mb-10 font-body">
          A 3rd year IT student at Multimedia University of Kenya, passionate about web development,
          system design, and solving real-world problems using technology.
        </p>

        <div className="flex flex-wrap gap-4 mb-12">
          <a
            href="#projects"
            className="bg-accent text-bg font-display font-semibold px-6 py-3 rounded-full hover:bg-accent/90 transition-all duration-200 text-sm"
          >
            View My Work
          </a>
          <a
            href="mailto:deanmugambi890@gmail.com"
            className="border border-[#1e1e2e] text-gray-300 px-6 py-3 rounded-full hover:border-accent hover:text-accent transition-all duration-200 text-sm flex items-center gap-2 font-body"
          >
            <Download size={15} /> Download CV
          </a>
        </div>

        {/* Social links */}
        <div className="flex gap-5">
          {[
            { icon: GithubIcon, href: "https://github.com/leodean2", label: "GitHub" },
            { icon: LinkedinIcon, href: "https://www.linkedin.com/in/leo-den-603024266/", label: "LinkedIn" },
            { icon: Mail, href: "mailto:deanmugambi890@gmail.com", label: "Email" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="w-10 h-10 rounded-full border border-[#1e1e2e] flex items-center justify-center text-muted hover:text-accent hover:border-accent transition-all duration-200"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted animate-bounce">
        <ArrowDown size={16} />
      </div>
    </section>
  );
}
