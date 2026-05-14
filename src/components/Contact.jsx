import { useRef, useEffect, useState } from "react";
import { Mail, Phone, Send, CheckCircle } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";

const contacts = [
  { icon: Mail, label: "Email", value: "deanmugambi890@gmail.com", href: "mailto:deanmugambi890@gmail.com" },
  { icon: GithubIcon, label: "GitHub", value: "github.com/leodean2", href: "https://github.com/leodean2" },
  { icon: LinkedinIcon, label: "LinkedIn", value: "leo-den-603024266", href: "https://www.linkedin.com/in/leo-den-603024266/" },
  { icon: Phone, label: "Phone", value: "+254 114 864 715", href: "tel:+254114864715" },
];

export default function Contact() {
  const ref = useRef(null);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Opens mail client with pre-filled message
    window.location.href = `mailto:deanmugambi890@gmail.com?subject=Portfolio Contact from ${form.name}&body=${encodeURIComponent(form.message)}%0A%0AFrom: ${form.email}`;
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-6xl mx-auto section-fade" ref={ref}>
        <div className="flex items-center gap-4 mb-12">
          <span className="font-mono text-accent text-sm">05.</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold">Contact</h2>
          <div className="flex-1 h-px bg-[#1e1e2e] ml-4" />
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <p className="text-gray-400 font-body leading-relaxed mb-8">
              I'm actively looking for internship opportunities and junior developer roles.
              Whether you have a project in mind, a question, or just want to say hi — my inbox is open!
            </p>

            <div className="space-y-4">
              {contacts.map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 border border-[#1e1e2e] rounded-xl p-4 hover:border-accent/40 hover:bg-accent/5 transition-all duration-200 group"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#111118] flex items-center justify-center flex-shrink-0 group-hover:bg-accent/10 transition-colors">
                    <Icon size={16} className="text-accent" />
                  </div>
                  <div>
                    <p className="text-xs text-muted font-mono uppercase tracking-wider">{label}</p>
                    <p className="text-sm text-gray-200 font-body">{value}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Quick message form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="text-xs font-mono text-muted uppercase tracking-wider mb-2 block">Your Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="John Doe"
                className="w-full bg-[#111118] border border-[#1e1e2e] rounded-xl px-4 py-3 text-sm text-gray-200 font-body focus:outline-none focus:border-accent/50 transition-colors placeholder:text-muted"
              />
            </div>
            <div>
              <label className="text-xs font-mono text-muted uppercase tracking-wider mb-2 block">Your Email</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="john@example.com"
                className="w-full bg-[#111118] border border-[#1e1e2e] rounded-xl px-4 py-3 text-sm text-gray-200 font-body focus:outline-none focus:border-accent/50 transition-colors placeholder:text-muted"
              />
            </div>
            <div>
              <label className="text-xs font-mono text-muted uppercase tracking-wider mb-2 block">Message</label>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Hi Leo, I'd like to talk about..."
                className="w-full bg-[#111118] border border-[#1e1e2e] rounded-xl px-4 py-3 text-sm text-gray-200 font-body focus:outline-none focus:border-accent/50 transition-colors placeholder:text-muted resize-none"
              />
            </div>
            <button
              type="submit"
              className="flex items-center justify-center gap-2 bg-accent text-bg font-display font-semibold px-6 py-3 rounded-xl hover:bg-accent/90 transition-all duration-200 text-sm"
            >
              {sent ? (
                <><CheckCircle size={16} /> Opening mail client...</>
              ) : (
                <><Send size={15} /> Send Message</>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
