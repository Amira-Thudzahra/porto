import { FiGithub, FiLinkedin, FiInstagram, FiTwitter, FiYoutube, FiDownload, FiArrowDown } from 'react-icons/fi';
import { profile, socialLinks } from '../data/portofolioData';

const iconMap = {
  github: <FiGithub size={20}/>, linkedin: <FiLinkedin size={20}/>,
  instagram: <FiInstagram size={20}/>, twitter: <FiTwitter size={20}/>, youtube: <FiYoutube size={20}/>,
};

const floatingTags = [];

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950 pt-16">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[520px] h-[520px] bg-brand-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-gold-500/8 rounded-full blur-[100px]" />
      </div>

      <ul className="absolute inset-0 pointer-events-none hidden lg:block" aria-hidden="true">
        {floatingTags.map((tag, i) => (
          <li key={tag} className="absolute text-xs font-mono font-medium px-3 py-1.5 rounded-full bg-slate-800/70 border border-slate-700/60 text-slate-400"
            style={{ top:`${15+i*12}%`, left: i%2===0?`${5+i*2}%`:undefined, right: i%2!==0?`${4+i*2}%`:undefined,
              animation:`float ${4+i*0.6}s ease-in-out ${i*0.4}s infinite` }}>
            {tag}
          </li>
        ))}
      </ul>

      <div className="relative z-10 max-w-6xl mx-auto px-6 flex flex-col-reverse lg:flex-row items-center gap-14 py-20">
        <div className="flex-1 text-center lg:text-left">
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl xl:text-6xl leading-tight tracking-tight mb-4">
            Hi, Saya <span className="text-gradient">{profile.name}</span>
          </h1>
          <p className="font-display text-xl sm:text-2xl font-semibold text-brand-400 mb-4">{profile.title}</p>
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8">{profile.tagline}</p>

          <div className="flex flex-wrap items-center gap-3 justify-center lg:justify-start mb-8">
            <a href="#projects" onClick={(e)=>{e.preventDefault();document.getElementById('projects')?.scrollIntoView({behavior:'smooth'})}}
              className="px-6 py-3 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-semibold transition-all duration-200 hover:scale-105 active:scale-95">
              Lihat Proyek Saya
            </a>
            {/* <a href="/cv-Amira-Thudzahra.pdf" download
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-700 hover:border-brand-500/60 text-slate-300 hover:text-white font-semibold transition-all duration-200 hover:bg-slate-800">
              <FiDownload size={16}/> Download CV
            </a> */}
          </div>

          <div className="flex items-center gap-3 justify-center lg:justify-start">
            {socialLinks.map(({ platform, url, icon }) => (
              <a key={platform} href={url} target="_blank" rel="noopener noreferrer" aria-label={platform}
                className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-brand-500/20 border border-slate-700 hover:border-brand-500/50 text-slate-400 hover:text-brand-400 flex items-center justify-center transition-all duration-200">
                {iconMap[icon]}
              </a>
            ))}
          </div>
        </div>

        <div className="flex-shrink-0 animate-float">
          <div className="relative w-60 h-60 sm:w-72 sm:h-72 xl:w-80 xl:h-80">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-brand-500 to-gold-500 opacity-30 blur-2xl scale-110" />
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-brand-500 via-brand-400 to-gold-500 p-[3px]">
              <div className="w-full h-full rounded-full bg-slate-950 overflow-hidden">
                <img src={profile.photo} alt={profile.name} className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <a href="#about" onClick={(e)=>{e.preventDefault();document.getElementById('about')?.scrollIntoView({behavior:'smooth'})}}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-600 hover:text-slate-400 transition-colors" aria-label="Scroll ke bawah">
        <span className="text-xs tracking-widest uppercase">scroll</span>
        <FiArrowDown size={18} className="animate-bounce" />
      </a>
    </section>
  );
}
