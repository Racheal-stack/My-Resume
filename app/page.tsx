"use client";

import { useMemo, useState } from "react";

const experiences = [
  {
    role: "Full-Stack Developer",
    company: "FraudWatch360",
    period: "09/2024 – Present",
    location: "UK",
    track: "Full-Stack",
    bullets: [
      "Architected scalable RESTful APIs using NestJS, TypeScript, PostgreSQL, and TypeORM for multi-channel fraud scanning (URLs, SMS, email, documents).",
      "Integrated OpenAI, Google Safe Browsing, and Truecaller for AI-powered threat analysis and phone verification with risk scoring.",
      "Implemented JWT auth with RS256 rotation, bcrypt hashing, email verification, and Google OAuth2 social login.",
      "Built real-time notifications via WebSockets (Socket.io), Firebase Cloud Messaging, and Twilio SMS with user preferences.",
      "Containerized services with Docker/Compose, added Redis rate limiting, and Prometheus/Grafana monitoring.",
      "Documented endpoints with Swagger/OpenAPI and added robust validation and error handling.",
    ],
  },
  {
    role: "Frontend Developer",
    company: "FraudWatch360",
    period: "09/2024 – Present",
    location: "UK",
    track: "Frontend",
    bullets: [
      "Built real-time fraud detection UI using Next.js 14, TypeScript, and Tailwind.",
      "Integrated Google Safe Browsing to classify threats with remediation guidance.",
      "Designed animated scanning workflows, radial progress indicators, and responsive dashboards.",
      "Set up CI/CD with GitHub Actions for Docker-based deployments to Azure Container Registry.",
    ],
  },
  {
    role: "Full-Stack Developer",
    company: "G-Tateth CRM",
    period: "04/2023 – 06/2025",
    location: "US",
    track: "Full-Stack",
    bullets: [
      "Architected multi-tenant CRM supporting WebSocket messaging, AWS SES email, SMS (Africa’s Talking, Telnyx), and WebRTC voice.",
      "Built workflow automation with rule-based triggers, conditional logic, and automated actions.",
      "Implemented bump automation for intelligent follow-ups with adaptive scheduling and conversation-state tracking.",
      "Developed landing pages with A/B testing and conversion tracking for campaign optimization.",
      "Integrated Paystack billing for subscriptions, trials, and usage-based metering.",
      "Created analytics dashboards with GA4 and a chatbot builder with visual flow editor and AI suggestions.",
    ],
  },
  {
    role: "Frontend Developer",
    company: "GoLivwell",
    period: "09/2023 – 01/2026",
    location: "Utah, US",
    track: "Frontend",
    bullets: [
      "Delivered responsive, production-grade UIs using React and Next.js, improving engagement by 25%.",
      "Integrated APIs for bookings, fitness tracking, and user management.",
      "Applied performance optimizations (lazy loading, code splitting, memoization) for responsiveness.",
      "Collaborated with UX, backend, and product to ship deployment-ready features.",
    ],
  },
  {
    role: "Full-Stack Developer",
    company: "Listoglobal",
    period: "06/2020 – 03/2023",
    location: "US",
    track: "Full-Stack",
    bullets: [
      "Built reusable React/TypeScript component libraries and Node.js APIs, reducing feature lead time by ~25%.",
      "Implemented responsive UI and backend integrations with consistent data flow and business logic.",
      "Optimized performance with lazy loading, bundle-size reduction, and API response tuning.",
      "Partnered in Agile delivery cycles, code reviews, and cross-functional collaboration.",
    ],
  },
];

const profileHighlights = [
  "5+ years building scalable full-stack and backend products",
  "Strong in system design, performance, and product ownership",
  "Experienced in cloud-ready architecture and CI/CD delivery",
];

const skillGroups = [
  {
    title: "Backend Engineering",
    items: [
      "Node.js",
      "Express.js",
      "Nest.js",
      "REST APIs & versioning",
      "JWT & OAuth2",
      "Microservices",
      "Event-driven architecture",
      "Observability & reliability",
      "Caching & scalability",
    ],
  },
  {
    title: "Frontend",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Material UI",
      "Responsive UI",
      "State management",
    ],
  },
  {
    title: "Architecture & Practices",
    items: [
      "System design",
      "API design",
      "DDD",
      "TDD",
      "Clean Architecture",
      "SOLID",
      "Concurrency & async patterns",
      "Data structures & algorithms",
    ],
  },
  {
    title: "DevOps & Tools",
    items: [
      "Docker",
      "CI/CD (GitHub Actions, GitLab CI, Jenkins)",
      "Monitoring & logging",
      "Git workflows",
    ],
  },
  {
    title: "Databases",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Supabase"],
  },
  {
    title: "Messaging & Infra",
    items: ["WebSocket", "BullMQ", "Firebase Cloud Messaging", "WebRTC"],
  },
  {
    title: "Payments & Comms",
    items: ["Paystack", "AWS SES", "SMS APIs"],
  },
  {
    title: "Soft Skills",
    items: [
      "Mentoring",
      "Engineering leadership",
      "End-to-end ownership",
      "Communication & collaboration",
    ],
  },
];

const lifestyleItems = [
  "Product-minded builder who values clarity, speed, and user outcomes.",
  "Strong cross-functional collaborator with design, backend, and product teams.",
  "Passionate about applied AI, elegant UI, and robust architecture.",
];

const projects = [
  {
    name: "FraudWatch360 Platform",
    description:
      "AI-powered fraud detection platform with URL/SMS/email analysis, real-time alerts, and risk scoring workflows.",
    stack: ["Next.js", "TypeScript", "NestJS", "PostgreSQL", "Redis", "Docker"],
    liveUrl: "https://fraudwatch360.com/",
    codeUrl: "https://github.com/Racheal-stack",
  },
  {
    name: "G-Tateth CRM",
    description:
      "Multi-tenant CRM with messaging, automation engine, billing workflows, and analytics dashboards.",
    stack: ["React", "WebSocket", "AWS SES", "Paystack", "GA4", "WebRTC"],
    liveUrl: "https://www.g-tateth.com/",
    codeUrl: "https://github.com/Racheal-stack",
  },
  {
    name: "This Portfolio",
    description:
      "Editorial-style interactive portfolio with section navigation, recruiter-focused UX, and dynamic experience filtering.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "#home",
    codeUrl: "https://github.com/Racheal-stack",
  },
];

export default function Home() {
  const [roleFilter, setRoleFilter] = useState<"All" | "Full-Stack" | "Frontend">("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedCard, setExpandedCard] = useState<string | null>(
    `${experiences[0].company}-${experiences[0].role}`,
  );
  const [activeSkillGroup, setActiveSkillGroup] = useState(skillGroups[0].title);
  const [copied, setCopied] = useState(false);

  const filteredExperiences = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return experiences.filter((experience) => {
      const roleMatch = roleFilter === "All" || experience.track === roleFilter;
      const searchMatch =
        query.length === 0 ||
        [
          experience.role,
          experience.company,
          experience.location,
          ...experience.bullets,
        ]
          .join(" ")
          .toLowerCase()
          .includes(query);

      return roleMatch && searchMatch;
    });
  }, [roleFilter, searchTerm]);

  const activeGroup =
    skillGroups.find((group) => group.title === activeSkillGroup) ?? skillGroups[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("rachealjoseph902@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#DCE6D5] text-zinc-900">
      <main className="relative mx-auto min-h-screen w-full max-w-[1280px] border-x border-black/20 p-6 sm:p-10">
        <header className="sticky top-0 z-30 -mx-6 mb-6 border-b border-black/15 bg-[#DCE6D5]/95 px-6 py-4 backdrop-blur sm:-mx-10 sm:px-10">
          <div className="flex items-start justify-between text-[11px] font-semibold uppercase tracking-[0.12em] text-black/70">
            <nav className="flex flex-wrap items-center gap-2 sm:gap-4">
              {[
                { label: "Home", href: "#home" },
                { label: "About", href: "#about" },
                { label: "Projects", href: "#projects" },
                { label: "Hire Me", href: "#hire" },
                { label: "Contact", href: "#contact" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-full border border-black/25 px-2.5 py-1 transition hover:border-black hover:text-black"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="absolute left-1/2 top-4 hidden -translate-x-1/2 sm:block">
              <div className="relative h-14 w-14 text-black/80">
                <span className="absolute left-1/2 top-0 h-14 w-px -translate-x-1/2 bg-current" />
                <span className="absolute left-0 top-1/2 h-px w-14 -translate-y-1/2 bg-current" />
                <span className="absolute left-1/2 top-1/2 h-14 w-px -translate-x-1/2 -translate-y-1/2 rotate-45 bg-current" />
                <span className="absolute left-1/2 top-1/2 h-14 w-px -translate-x-1/2 -translate-y-1/2 -rotate-45 bg-current" />
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
              <a className="hover:text-black" href="https://github.com/Racheal-stack" target="_blank" rel="noreferrer">
                GH
              </a>
              <a className="hover:text-black" href="mailto:rachealjoseph902@gmail.com">
                MAIL
              </a>
              <a className="hover:text-black" href="tel:08136478819">
                CALL
              </a>
            </div>
          </div>
        </header>

        <section id="home" className="scroll-mt-28 relative flex min-h-[520px] flex-col justify-center py-16 sm:min-h-[620px]">
          <p className="absolute left-0 top-1/2 hidden -translate-y-1/2 text-xs tracking-wide text-black/75 sm:block">
            dissii edition
          </p>
          <div className="mx-auto w-full max-w-[960px] text-center">
            <h1 className="font-serif text-[84px] leading-[0.9] text-[#2A2D33] sm:text-[130px] md:text-[170px]">
              Racheal
            </h1>
            <p className="-mt-1 text-2xl font-medium text-black/80 sm:text-3xl">(software engineer)</p>
            <p className="mx-auto mt-8 max-w-3xl text-sm uppercase tracking-[0.14em] text-black/70 sm:text-[12px]">
              Building scalable backend systems, high-performance frontends, and cloud-ready products.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href="#projects" className="bg-black px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white">
                View Live Projects
              </a>
              <a href="#hire" className="border border-black/35 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-black">
                Hire Me
              </a>
            </div>
          </div>

          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <span className="absolute left-[26%] top-[40%] h-5 w-8 rotate-12 rounded-full bg-white/65 shadow-sm animate-[float_6s_ease-in-out_infinite]" />
            <span className="absolute left-[70%] top-[44%] h-4 w-7 -rotate-12 rounded-full bg-white/70 shadow-sm animate-[float_7s_ease-in-out_infinite]" />
            <span className="absolute left-[58%] top-[57%] h-3 w-6 rotate-6 rounded-full bg-white/60 shadow-sm animate-[float_5.2s_ease-in-out_infinite]" />
          </div>
        </section>

        <section id="about" className="scroll-mt-28 border-t border-black/20 pt-10">
          <div className="grid gap-7 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="space-y-4">
              <h2 className="font-serif text-5xl text-[#2A2D33]">About</h2>
              <p className="text-sm leading-6 text-black/80">
                Software Engineer and Frontend Developer with 5+ years of experience delivering scalable,
                cloud-ready products across fintech, security, healthcare, and SaaS.
              </p>
              <ul className="space-y-2 text-sm text-black/80">
                {profileHighlights.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>

              <div className="border-t border-black/20 pt-4">
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-black/70">
                  Skills spotlight: {activeGroup.title}
                </h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {activeGroup.items.slice(0, 8).map((item) => (
                    <span key={item} className="border border-black/20 bg-white/60 px-2 py-1 text-[11px] uppercase tracking-[0.1em]">
                      {item}
                    </span>
                  ))}
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {skillGroups.map((group) => (
                    <button
                      key={group.title}
                      type="button"
                      onClick={() => setActiveSkillGroup(group.title)}
                      className="text-[10px] uppercase tracking-[0.12em] text-black/70 underline underline-offset-4"
                    >
                      {group.title}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-4 border border-black/20 bg-white/45 p-5 text-sm text-black/80">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-black/70">How I work</h3>
              <ul className="space-y-2">
                {lifestyleItems.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
              <h3 className="pt-3 text-xs font-semibold uppercase tracking-[0.14em] text-black/70">Education</h3>
              <p>
                <span className="font-semibold">Henley Business School</span> · Business Administration Management · 04/2023
              </p>
              <p>
                <span className="font-semibold">Kwara State Polytechnic</span> · National Diploma · 09/2017 – 08/2019
              </p>
            </div>
          </div>

          <div className="mt-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              {(["All", "Full-Stack", "Frontend"] as const).map((track) => {
                const selected = roleFilter === track;

                return (
                  <button
                    key={track}
                    type="button"
                    onClick={() => setRoleFilter(track)}
                    className={`rounded-full px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.13em] transition ${
                      selected
                        ? "bg-black text-white"
                        : "border border-black/40 text-black/80 hover:border-black"
                    }`}
                  >
                    {track}
                  </button>
                );
              })}
            </div>

            <input
              type="text"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search role/company/tooling (e.g. NestJS, Docker, CRM)..."
              className="w-full border border-black/35 bg-white/55 px-3 py-2 text-sm outline-none placeholder:text-black/45 focus:border-black"
            />

            <div className="space-y-3">
              {filteredExperiences.map((experience) => {
                const cardId = `${experience.company}-${experience.role}`;
                const isExpanded = expandedCard === cardId;

                return (
                  <article key={cardId} className="border border-black/20 bg-white/45 p-4 backdrop-blur-[1px]">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h3 className="text-base font-semibold text-black">{experience.role}</h3>
                        <p className="text-xs uppercase tracking-[0.12em] text-black/65">
                          {experience.company} · {experience.location}
                        </p>
                      </div>
                      <p className="text-xs text-black/65">{experience.period}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setExpandedCard(isExpanded ? null : cardId)}
                      className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-black underline underline-offset-4"
                    >
                      {isExpanded ? "Hide details" : "Show details"}
                    </button>
                    {isExpanded ? (
                      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-black/80">
                        {experience.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    ) : null}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="projects" className="scroll-mt-28 border-t border-black/20 pt-10">
          <div className="mb-6 flex items-end justify-between gap-4">
            <h2 className="font-serif text-5xl text-[#2A2D33]">Live Projects</h2>
            <a href="#contact" className="text-xs font-semibold uppercase tracking-[0.12em] text-black underline underline-offset-4">
              Need full case studies?
            </a>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <article key={project.name} className="flex h-full flex-col border border-black/20 bg-white/45 p-5">
                <h3 className="font-serif text-3xl text-[#2A2D33]">{project.name}</h3>
                <p className="mt-2 text-sm leading-6 text-black/80">{project.description}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span key={item} className="border border-black/20 bg-white/60 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.1em]">
                      {item}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  <a
                    href={project.liveUrl}
                    className="bg-black px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white"
                    target={project.liveUrl.startsWith("http") ? "_blank" : undefined}
                    rel={project.liveUrl.startsWith("http") ? "noreferrer" : undefined}
                  >
                    Live Preview
                  </a>
                  <a
                    href={project.codeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="border border-black/35 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-black"
                  >
                    Code / Profile
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="hire" className="scroll-mt-28 border-t border-black/20 pt-10">
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="border border-black/20 bg-white/45 p-5">
              <h2 className="font-serif text-5xl text-[#2A2D33]">Hire Me</h2>
              <p className="mt-3 text-sm leading-6 text-black/80">
                If you&apos;re hiring for frontend, backend, or full-stack roles,
                I&apos;m ready to contribute from architecture through delivery.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href="mailto:rachealjoseph902@gmail.com?subject=Interview%20Invitation%20for%20Racheal%20Joseph"
                  className="bg-black px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white"
                >
                  Invite to Interview
                </a>
                <a
                  href="#projects"
                  className="border border-black/35 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-black"
                >
                  Review Projects
                </a>
              </div>
            </div>

            <div className="border border-black/20 bg-white/45 p-5 text-sm text-black/80">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-black/70">Role fit</h3>
              <ul className="mt-3 space-y-2">
                <li>• Senior Frontend Engineer (React/Next.js)</li>
                <li>• Full-Stack Engineer (Node.js + TypeScript)</li>
                <li>• Product-focused Software Engineer</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-28 border-t border-black/20 pb-14 pt-10">
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="border border-black/20 bg-white/45 p-5">
              <h2 className="font-serif text-5xl text-[#2A2D33]">Contact Me</h2>
              <p className="mt-3 text-sm text-black/80">
                Let&apos;s talk about your role, product goals, and where I can add immediate impact.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="border border-black/35 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-black"
                >
                  Copy Email
                </button>
                <a
                  href="mailto:rachealjoseph902@gmail.com"
                  className="bg-black px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white"
                >
                  Send Email
                </a>
                <a
                  href="tel:08136478819"
                  className="border border-black/35 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-black"
                >
                  Call Me
                </a>
              </div>
              {copied ? (
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.1em] text-emerald-700">
                  Email copied. Ready when you are.
                </p>
              ) : null}
            </div>

            <div className="border border-black/20 bg-white/45 p-5 text-sm text-black/80">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-black/70">Direct contact</h3>
              <p className="mt-3 font-medium text-black">rachealjoseph902@gmail.com</p>
              <p className="mt-1">08136478819 · 09032405968</p>
              <p className="mt-1">Onike Iwaya, Sabo Yaba, Lagos, Nigeria</p>
              <a
                href="https://github.com/Racheal-stack"
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-block text-xs font-semibold uppercase tracking-[0.12em] text-black underline underline-offset-4"
              >
                github.com/Racheal-stack
              </a>
            </div>
          </div>
        </section>
        <style jsx>{`
          @keyframes float {
            0%,
            100% {
              transform: translateY(0px);
            }
            50% {
              transform: translateY(-10px);
            }
          }
        `}</style>
      </main>
    </div>
  );
}
