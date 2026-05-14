import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="border-t border-[#1e1e2e] py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="font-display text-lg font-bold gradient-text">LD.</span>
          <p className="text-xs text-muted font-mono mt-1">Leo Dean Mugambi · Aspiring Full-Stack Developer</p>
        </div>

        <div className="flex gap-4">
          {[
            { icon: GithubIcon, href: "https://github.com/leodean2" },
            { icon: LinkedinIcon, href: "https://www.linkedin.com/in/leo-den-603024266/" },
            { icon: Mail, href: "mailto:deanmugambi890@gmail.com" },
          ].map(({ icon: Icon, href }, i) => (
            <a
              key={i}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-full border border-[#1e1e2e] flex items-center justify-center text-muted hover:text-accent hover:border-accent transition-all duration-200"
            >
              <Icon size={14} />
            </a>
          ))}
        </div>

        <p className="text-xs text-muted font-mono">
          Built with React + Tailwind · {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
