import React, { useState, useEffect } from "react";
import { ExternalLink } from "lucide-react";

export default function StudioPortfolio() {
  const [activeSection, setActiveSection] = useState("home");
  const [hoveredNav, setHoveredNav] = useState(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [showAboutBox, setShowAboutBox] = useState(false);

  useEffect(() => {
    let raf;
    const move = (e) => {
      raf && cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() =>
        setMouse({ x: e.clientX, y: e.clientY })
      );
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  const projects = [
    {
      name: "Chatify",
      link: "https://github.com/shastivelan01/Chatify/tree/main/app",
      paragraph:
        "Developed a complete chat application using MongoDB, Express.js, React.js, and Node.js. Implemented Zustand for efficient state management, Cloudinary for image uploads, and JWT authentication.",
    },
    {
      name: "Clarity",
      link: "https://github.com/shastivelan01/Clarity",
      paragraph:
        "Built a rate-limited productivity organizer using the MERN stack. Implemented Upstash for rate limiting, CRUD operations, and a user-friendly task management interface.",
    },
    {
      name: "MovieBase",
      link: "https://github.com/shastivelan01/MovieBase",
      paragraph:
        "Developed a React-based movie discovery app with Appwrite backend, AI chatbot integration, personalized recommendations, and advanced search & filtering.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#5522FF] text-black overflow-hidden">

      {/* Cursor Glow */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background: `radial-gradient(circle at ${mouse.x}px ${mouse.y}px, rgba(255,255,255,0.08), transparent 45%)`,
        }}
      />

      {/* Header */}
      <header className="fixed top-10 left-10 z-40">
        <h1
          onClick={() => setActiveSection("home")}
          className="text-6xl font-black leading-none tracking-tight text-white cursor-pointer hover:scale-[1.02] transition hover:text-amber-600"
        >
          SHASTIVELAN
        </h1>
        <p className="mt-4 text-m text-white/80 tracking-widest hover:text-amber-500">
          DEVELOPER & CyberSecurity
        </p>
      </header>

      {/* MAIN */}
      <main className="relative z-10">

        {/* HOME */}
        {activeSection === "home" && (
          <section className="min-h-screen flex items-center justify-end pr-24">
            <div className="space-y-6 text-right">
              {projects.map((p, i) => (
                <h2
                  key={i}
                  onClick={() => window.open(p.link, "_blank")}
                  className="text-[5rem] md:text-8xl font-black leading-[0.9] cursor-pointer transition-all duration-500 hover:text-yellow-300 hover:-translate-x-6"
                  style={{
                    transform: `rotate(${i % 2 === 0 ? "-3deg" : "2deg"})`,
                  }}
                >
                  {p.name}
                </h2>
              ))}

              <button
                onClick={() => setActiveSection("projects")}
                className="mt-10 inline-flex items-center gap-3 px-8 py-4 bg-black text-white font-bold tracking-widest hover:bg-yellow-300 hover:text-black transition"
              >
                VIEW WORK <ExternalLink size={16} />
              </button>
            </div>
          </section>
        )}

        {/* PROJECTS */}
        {activeSection === "projects" && (
          <section className="min-h-screen px-16 py-32">
            <h2 className="text-7xl font-black mb-20">PROJECTS</h2>

            <div className="grid md:grid-cols-3 gap-12">
              {projects.map((p, i) => (
                <div
                  key={i}
                  onClick={() => window.open(p.link, "_blank")}
                  className="group cursor-pointer"
                >
                  <div className="p-10 bg-black/30 backdrop-blur-md hover:bg-black/50 transition rounded-xl">
                    <h3 className="text-3xl font-black mb-3 group-hover:text-yellow-300 transition">
                      {p.name}
                    </h3>
                    <p className="text-xl opacity-70 mb-6 text-white">
                      {p.paragraph}
                    </p>
                    <span className="inline-flex items-center gap-2 font-bold text-amber-300">
                      View Project <ExternalLink size={14} />
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => setActiveSection("home")}
              className="mt-20 text-sm font-bold tracking-widest hover:text-yellow-300"
            >
              ← BACK HOME
            </button>
          </section>
        )}
      </main>

      {/* FOOTER NAV */}
      <footer className="fixed bottom-10 right-10 z-40 flex gap-10 text-white text-sm">
        {["about", "github", "linkedin"].map((item, i) => (
          <span
            key={i}
            onMouseEnter={() => setHoveredNav(i)}
            onMouseLeave={() => setHoveredNav(null)}
            onClick={() =>
              item === "about"
                ? setShowAboutBox(true)
                : window.open(`https://${item}.com`, "_blank")
            }
            className={`cursor-pointer transition ${
              hoveredNav === i ? "text-yellow-300 translate-x-2" : "opacity-70"
            }`}
          >
            0{i + 1} {item}
          </span>
        ))}
      </footer>

      {/* ABOUT MODAL */}
      {showAboutBox && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowAboutBox(false)}
          />

          {/* Box */}
          <div className="relative bg-white text-black p-10 rounded-2xl w-[90%] max-w-md shadow-2xl animate-scale-in">
            <button
              onClick={() => setShowAboutBox(false)}
              className="absolute top-4 right-4 text-xl font-bold hover:text-red-500 transition"
            >
              ×
            </button>

            <h2 className="text-3xl font-black mb-4">About Me</h2>
            <p className="text-lg leading-relaxed text-gray-700">
              I am a{" "}
              <span className="font-bold text-black">
                Developer
              </span>{" "}
            Passionate Full-Stack Developer with expertise in MERN stack (MongoDB, Express.js, React, Node.js) and 
            Python. Proven track record of building scalable web applications with JWT authentication, state management 
            using Zustand, and cybersecurity fundamentals. Experienced Cybersecurity Intern with hands-on penetration 
            testing skills using Burp Suite and OWASP ZAP. Strong problem-solving abilities and commitment to delivering 
            high-performance, secure solutions. 
            </p>
          </div>
        </div>
      )}

      {/* Animation */}
      <style jsx global>{`
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-scale-in {
          animation: scale-in 0.25s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
