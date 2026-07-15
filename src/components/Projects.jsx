import { useState } from 'react';
import { FiGithub, FiExternalLink, FiStar } from 'react-icons/fi';
import { projects } from '../data/portofolioData';

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const displayed = showAll ? projects : projects.slice(0, 4);

  return (
    <section id="projects" className="py-24 bg-slate-950">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14 section-reveal" data-reveal>
          <span className="text-brand-400 text-sm font-semibold tracking-widest uppercase">Portofolio</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2 text-white">Proyek <span className="text-gradient">Saya</span></h2>
          <p className="text-slate-400 mt-3 max-w-xl mx-auto text-sm sm:text-base">Kumpulan proyek dari side project hingga proyek profesional.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 section-reveal" data-reveal>
          {displayed.map((project) => <ProjectCard key={project.id} {...project} />)}
        </div>

        {!showAll && projects.length > 4 && (
          <div className="text-center mt-10">
            <button onClick={() => setShowAll(true)}
              className="px-6 py-3 rounded-xl border border-slate-700 text-slate-300 hover:text-white hover:border-brand-500/60 hover:bg-slate-800 text-sm font-semibold transition-all duration-200">
              Lihat Semua Proyek ({projects.length})
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function ProjectCard({ title, description, tags, github, preview, image, featured }) {
  return (
    <article className="group relative rounded-2xl overflow-hidden card-glass hover:border-slate-600 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand-500/10">
      <div className="relative h-48 overflow-hidden">
        <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent" />
        {featured && (
          <div className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-yellow-500/20 border border-yellow-500/40 text-yellow-400 text-xs font-semibold">
            <FiStar size={11}/> Featured
          </div>
        )}
        <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {preview && (
            <a href={preview} target="_blank" rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg bg-slate-900/80 backdrop-blur-sm border border-slate-700 flex items-center justify-center text-slate-300 hover:text-white transition-colors" aria-label="Live preview">
              <FiExternalLink size={14}/>
            </a>
          )}
          <a href={github} target="_blank" rel="noopener noreferrer"
            className="w-8 h-8 rounded-lg bg-slate-900/80 backdrop-blur-sm border border-slate-700 flex items-center justify-center text-slate-300 hover:text-white transition-colors" aria-label="GitHub">
            <FiGithub size={14}/>
          </a>
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-display font-semibold text-white text-base mb-2 group-hover:text-brand-400 transition-colors">{title}</h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-4 line-clamp-2">{description}</p>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {tags.map((tag) => (
            <span key={tag} className="px-2.5 py-1 rounded-lg bg-slate-700/60 text-slate-400 text-xs font-medium border border-slate-700/60">{tag}</span>
          ))}
        </div>
        <div className="flex gap-3 pt-3 border-t border-slate-700/50">
          <a href={github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-brand-400 font-medium transition-colors">
            <FiGithub size={13}/> Source Code
          </a>
          {preview && <>
            <span className="text-slate-700">·</span>
            <a href={preview} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-brand-400 font-medium transition-colors">
              <FiExternalLink size={13}/> Live Preview
            </a>
          </>}
        </div>
      </div>
    </article>
  );
}
