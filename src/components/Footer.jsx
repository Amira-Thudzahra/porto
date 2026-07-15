import { FiGithub, FiLinkedin, FiInstagram, FiTwitter, FiYoutube, FiHeart } from 'react-icons/fi';
import { profile, socialLinks } from '../data/portofolioData';

const iconMap = {
  github:<FiGithub size={16}/>, linkedin:<FiLinkedin size={16}/>, instagram:<FiInstagram size={16}/>,
  twitter:<FiTwitter size={16}/>, youtube:<FiYoutube size={16}/>,
};

const navLinks = [
  { label:'Tentang', href:'#about' }, { label:'Skill', href:'#skills' },
  { label:'Proyek', href:'#projects' }, { label:'Sertifikat', href:'#certs' }, { label:'Kontak', href:'#contact' },
];

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/60">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="font-display font-bold text-lg"><span className="text-gradient">{profile.name.split(' ')[0]}</span><span className="text-slate-600">.</span></p>
            <p className="text-slate-500 text-xs mt-1">{profile.title}</p>
          </div>
          <nav className="flex flex-wrap gap-4 justify-center">
            {navLinks.map(({ label, href }) => (
              <a key={href} href={href} className="text-slate-500 hover:text-slate-300 text-xs font-medium transition-colors">{label}</a>
            ))}
          </nav>
          <div className="flex gap-2">
            {socialLinks.map(({ platform, url, icon }) => (
              <a key={platform} href={url} target="_blank" rel="noopener noreferrer" aria-label={platform}
                className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-500 hover:text-slate-200 border border-slate-700/50 flex items-center justify-center transition-all duration-200">
                {iconMap[icon]}
              </a>
            ))}
          </div>
        </div>
        <div className="border-t border-slate-800/50 mt-8 pt-6 text-center">
          <p className="text-slate-600 text-xs inline-flex items-center gap-1.5">
            © {new Date().getFullYear()} {profile.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
