import {useMemo, useState} from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
} from 'lucide-react';
import {Header} from './components/Header';
import {MediaFrame} from './components/MediaFrame';
import {ProjectModal} from './components/ProjectModal';
import {
  DEVELOPMENT_TOOLS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  TECHNICAL_INTERESTS,
  type ProjectItem,
} from './data/portfolio';

type ProjectFilter = 'All' | ProjectItem['category'];

const FILTER_OPTIONS: {label: string; value: ProjectFilter}[] = [
  {label: 'All Projects', value: 'All'},
  {label: 'Web', value: 'Web'},
  {label: 'DevOps', value: 'DevOps'},
  {label: 'Version Control', value: 'Version Control'},
];

export default function App() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      const textArea = document.createElement('textarea');
      textArea.value = PROFILE.email;
      textArea.style.position = 'fixed';
      textArea.style.opacity = '0';
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#F7F8FA] text-[#0F172A]">
      <Header />

      <main>
        {/* Hero Section */}
        <section
          id="about"
          className="mx-auto max-w-6xl px-6 pb-16 pt-12 md:px-10 md:pb-20 md:pt-16"
        >
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Typographic Column */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                <span>{PROFILE.location}</span>
                <span aria-hidden="true">·</span>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono transition-colors duration-150 hover:text-[#1D4ED8]"
                >
                  {PROFILE.githubUsername}
                </a>
              </div>

              <h1
                className="mt-4 font-display font-bold tracking-tight text-[#0F172A]"
                style={{
                  fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                  lineHeight: 1.04,
                  textWrap: 'balance',
                }}
              >
                {PROFILE.name}
              </h1>

              <p
                className="mt-5 max-w-xl text-lg font-medium leading-snug text-[#1E293B] md:text-xl"
                style={{textWrap: 'balance'}}
              >
                {PROFILE.headline}
              </p>

              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-[#475569]">
                Pursuing {PROFILE.education.degree} at{' '}
                {PROFILE.education.institution}. Building foundations across web
                development, cloud computing, artificial intelligence, machine
                learning, and DevOps.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1E40AF]"
                >
                  <span>Explore Projects</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <div className="flex items-center gap-5 text-sm font-medium text-[#475569]">
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#0F172A] hover:underline underline-offset-4 decoration-[#1D4ED8]/50"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#0F172A] hover:underline underline-offset-4 decoration-[#1D4ED8]/50"
                  >
                    <span>Email</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Visual Column */}
            <div className="lg:col-span-6">
              <MediaFrame
                src={PROFILE.heroImage}
                alt={PROFILE.heroImageAlt}
                fallbackTitle={PROFILE.name}
                className="aspect-[4/3] w-full rounded-2xl border border-[#E2E8F0] lg:aspect-auto lg:h-full lg:min-h-[380px]"
              />
            </div>
          </div>

          {/* Profile Summary Row below Hero Split */}
          <dl className="mt-14 grid grid-cols-1 gap-6 border-t border-[#E2E8F0] pt-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            <div>
              <dt className="text-xs font-medium text-[#64748B]">Degree</dt>
              <dd className="mt-1.5 text-sm font-medium text-[#0F172A]">
                {PROFILE.education.degree}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-[#64748B]">Institution</dt>
              <dd className="mt-1.5 text-sm font-medium text-[#0F172A]">
                {PROFILE.education.institution}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-[#64748B]">Location</dt>
              <dd className="mt-1.5 text-sm font-medium text-[#0F172A]">
                {PROFILE.location}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-[#64748B]">GitHub</dt>
              <dd className="mt-1.5 text-sm font-medium text-[#0F172A]">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[13px] transition-colors duration-150 hover:text-[#1D4ED8]"
                >
                  <span>{PROFILE.githubUsername}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </dd>
            </div>
          </dl>
        </section>

        {/* Projects Section */}
        <section
          id="projects"
          className="mx-auto max-w-6xl scroll-mt-16 border-t border-[#E2E8F0] px-6 py-20 md:px-10 md:py-24"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#0F172A] md:text-4xl">
                Selected Projects
              </h2>
              <p className="mt-2 max-w-xl text-[15px] text-[#475569]">
                Projects published under my GitHub profile covering web
                fundamentals, DevOps rollback workflows, and version control
                practice.
              </p>
            </div>

            {/* Interactive Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-[#EAEFF5] p-1"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = activeFilter === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(option.value)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-150 ${
                      isActive
                        ? 'bg-white text-[#0F172A] shadow-sm'
                        : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white transition-transform duration-200 hover:-translate-y-0.5"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Inspect ${project.title}`}
                  className="block w-full overflow-hidden border-b border-[#E2E8F0] text-left focus-visible:outline-offset-[-2px]"
                >
                  <MediaFrame
                    src={project.image}
                    alt={project.imageAlt}
                    fallbackTitle={project.title}
                    className="aspect-[4/3] w-full"
                    imgClassName="transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                  />
                </button>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                    <span className="font-mono tabular-nums text-[#1D4ED8]">
                      {project.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{project.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.stackLabel}</span>
                  </div>

                  <h3 className="mt-2.5 font-display text-xl font-semibold tracking-tight text-[#0F172A]">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-left transition-colors duration-150 hover:text-[#1D4ED8]"
                    >
                      {project.title}
                    </button>
                  </h3>

                  <p className="mt-2 flex-1 text-[15px] leading-relaxed text-[#475569]">
                    {project.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#F1F5F9] pt-4 text-sm">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="font-medium text-[#1D4ED8] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#1E40AF] hover:underline underline-offset-4"
                    >
                      View details
                    </button>

                    <a
                      href={project.repoListUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-[#475569] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#0F172A]"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Skills & Development Tools Section */}
        <section
          id="skills"
          className="scroll-mt-16 border-y border-[#E2E8F0] bg-white"
        >
          <div className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-24">
            <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
              {/* Skills Column */}
              <div className="lg:col-span-8">
                <h2 className="font-display text-3xl font-semibold tracking-tight text-[#0F172A]">
                  Skills
                </h2>
                <p className="mt-2 text-[15px] text-[#475569]">
                  Core languages, web technologies, database, and version control
                  tools I work with.
                </p>

                <div className="mt-10 divide-y divide-[#E2E8F0] border-t border-[#E2E8F0]">
                  {SKILL_GROUPS.map((group) => (
                    <div
                      key={group.title}
                      className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:items-baseline"
                    >
                      <h3 className="text-sm font-medium text-[#64748B] sm:col-span-4">
                        {group.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[15px] font-medium text-[#0F172A] sm:col-span-8">
                        {group.items.map((item, idx) => (
                          <span key={item} className="inline-flex items-center gap-3">
                            <span>{item}</span>
                            {idx < group.items.length - 1 && (
                              <span
                                aria-hidden="true"
                                className="text-[#CBD5E1]"
                              >
                                ·
                              </span>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Development Tools Column */}
              <div className="lg:col-span-4">
                <h2 className="font-display text-3xl font-semibold tracking-tight text-[#0F172A]">
                  Tools
                </h2>
                <p className="mt-2 text-[15px] text-[#475569]">
                  Everyday development environment and design utilities.
                </p>

                <ul className="mt-10 divide-y divide-[#E2E8F0] border-t border-[#E2E8F0]">
                  {DEVELOPMENT_TOOLS.map((tool, index) => (
                    <li
                      key={tool}
                      className="flex items-baseline justify-between gap-4 py-6"
                    >
                      <span className="text-[15px] font-medium text-[#0F172A]">
                        {tool}
                      </span>
                      <span className="font-mono text-xs tabular-nums text-[#64748B]">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Education & Technical Interests Section */}
        <section className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-24">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
            {/* Education */}
            <div className="lg:col-span-6">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#0F172A]">
                Education
              </h2>
              <div className="mt-8 border-t border-[#E2E8F0] pt-6">
                <h3 className="font-display text-xl font-semibold tracking-tight text-[#0F172A]">
                  {PROFILE.education.institution}
                </h3>
                <p className="mt-2 text-[15px] font-medium text-[#1D4ED8]">
                  {PROFILE.education.degree}
                </p>
                <p className="mt-1.5 text-[15px] text-[#475569]">
                  Department: {PROFILE.education.department}
                </p>
                <p className="mt-1 text-sm text-[#64748B]">
                  {PROFILE.education.location}
                </p>
              </div>
            </div>

            {/* Technical Interests */}
            <div className="lg:col-span-6">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#0F172A]">
                Technical Interests
              </h2>
              <ul className="mt-8 grid grid-cols-1 divide-y divide-[#E2E8F0] border-t border-[#E2E8F0] sm:grid-cols-2 sm:gap-x-8 sm:divide-y-0">
                {TECHNICAL_INTERESTS.map((interest, index) => (
                  <li
                    key={interest}
                    className="flex items-baseline gap-3 border-b border-[#E2E8F0] py-4"
                  >
                    <span className="font-mono text-xs tabular-nums text-[#1D4ED8]">
                      {String(index + 1).padStart(2, '0')}.
                    </span>
                    <span className="text-[15px] font-medium text-[#0F172A]">
                      {interest}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="scroll-mt-16 border-t border-[#E2E8F0] bg-[#0F172A] text-white"
        >
          <div className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-24">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="text-xs font-medium tracking-wide text-[#94A3B8]">
                  Get in touch
                </p>
                <h2
                  className="mt-3 font-display text-3xl font-semibold tracking-tight text-white md:text-4xl"
                  style={{textWrap: 'balance'}}
                >
                  Open to connecting with fellow developers and learners.
                </h2>
                <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#CBD5E1]">
                  Reach out directly via email or connect on GitHub and LinkedIn.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#2563EB]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>{PROFILE.email}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#334155] bg-[#1E293B] px-4 py-2.5 text-sm font-medium text-[#E2E8F0] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#475569] hover:text-white"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-4 border-t border-[#1E293B] pt-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border-b border-[#1E293B] pb-4 text-sm transition-colors duration-150 hover:border-[#475569]"
                >
                  <div>
                    <span className="block font-medium text-white">GitHub</span>
                    <span className="font-mono text-xs text-[#94A3B8]">
                      github.com/{PROFILE.githubUsername}
                    </span>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#94A3B8] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border-b border-[#1E293B] pb-4 text-sm transition-colors duration-150 hover:border-[#475569]"
                >
                  <div>
                    <span className="block font-medium text-white">LinkedIn</span>
                    <span className="font-mono text-xs text-[#94A3B8]">
                      linkedin.com/in/harshanaaa
                    </span>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#94A3B8] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#1E293B] bg-[#0F172A] text-[#94A3B8]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-6 text-xs sm:flex-row sm:items-center md:px-10">
          <p>
            {PROFILE.name} · {PROFILE.location}
          </p>
          <div className="flex items-center gap-5">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-150 hover:text-white"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-150 hover:text-white"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="transition-colors duration-150 hover:text-white"
            >
              Email
            </a>
          </div>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
