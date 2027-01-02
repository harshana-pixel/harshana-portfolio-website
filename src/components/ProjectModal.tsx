import {useEffect} from 'react';
import {ArrowUpRight, X} from 'lucide-react';
import {type ProjectItem} from '../data/portfolio';
import {MediaFrame} from './MediaFrame';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({project, onClose}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/55 p-4 backdrop-blur-[2px] md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white/95 text-[#0F172A] transition-colors duration-150 hover:bg-[#F1F5F9]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <MediaFrame
          src={project.image}
          alt={project.imageAlt}
          fallbackTitle={project.title}
          className="aspect-[16/10] w-full border-b border-[#E2E8F0]"
        />

        <div className="p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
            <span className="font-mono tabular-nums text-[#1D4ED8]">{project.index}</span>
            <span aria-hidden="true">·</span>
            <span>{project.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{project.stackLabel}</span>
          </div>

          <h3
            id="project-modal-title"
            className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#0F172A]"
          >
            {project.title}
          </h3>

          <p className="mt-3 text-[15px] leading-relaxed text-[#475569]">
            {project.details}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-5">
            <a
              href={project.repoListUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0F172A] px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1D4ED8]"
            >
              <span>Explore on GitHub</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-[#475569] transition-colors duration-150 hover:text-[#0F172A]"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
