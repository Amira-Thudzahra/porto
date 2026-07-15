import { useState } from 'react';
import { skills } from '../data/portofolioData';

const categories = ['Semua','Frontend','Backend'];
const categoryColors = {
  Frontend: 'text-blue-400 bg-blue-400/10 border-blue-400/30',
  Backend:  'text-purple-400 bg-purple-400/10 border-purple-400/30',
};
const levelLabel = (n) => n>=85?'Expert':n>=70?'Advanced':n>=50?'Intermediate':'Beginner';

export default function Skills() {
  const [active, setActive] = useState('Semua');
  const filtered = active === 'Semua' ? skills : skills.filter((s) => s.category === active);

  return (
    <section id="skills" className="py-24 bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12 section-reveal" data-reveal>
          <span className="text-brand-400 text-sm font-semibold tracking-widest uppercase">Keahlian</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2 text-white">Skill & <span className="text-gradient">Teknologi</span></h2>
        </div>

        <div className="flex flex-wrap gap-2 justify-center mb-10 section-reveal" data-reveal>
          {categories.map((cat) => (
            <button key={cat} onClick={() => setActive(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all duration-200 ${active===cat ? 'bg-brand-500 border-brand-500 text-white' : 'bg-slate-800/60 border-slate-700 text-slate-400 hover:text-white hover:border-slate-500'}`}>
              {cat}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 section-reveal" data-reveal>
          {filtered.map(({ name, level, category }) => (
            <div key={name} className="p-4 rounded-2xl card-glass hover:border-slate-600 transition-all duration-300 group">
              <div className="flex items-center justify-between mb-3">
                <span className="text-slate-200 font-medium text-sm">{name}</span>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${categoryColors[category]}`}>{category}</span>
              </div>
              <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden mb-2">
                <div className="h-full bg-gradient-to-r from-brand-500 to-brand-400 rounded-full transition-all duration-700 group-hover:from-brand-400 group-hover:to-yellow-400" style={{width:`${level}%`}} />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500 font-medium">{levelLabel(level)}</span>
                <span className="text-xs text-brand-400 font-semibold">{level}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
