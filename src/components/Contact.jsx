import { FiMail, FiMapPin, FiSend, FiGithub, FiLinkedin, FiInstagram, FiTwitter, FiYoutube } from 'react-icons/fi';
import { profile, socialLinks } from '../data/portofolioData';

const iconMap = {
  github:<FiGithub size={18}/>, linkedin:<FiLinkedin size={18}/>, instagram:<FiInstagram size={18}/>,
  twitter:<FiTwitter size={18}/>, youtube:<FiYoutube size={18}/>,
};

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    const f = e.target;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(f.subject.value)}&body=${encodeURIComponent(`Halo ${profile.name.split(' ')[0]},\n\n${f.message.value}\n\n— ${f.name.value}`)}`;
  };

  return (
    <section id="contact" className="py-24 bg-slate-950">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14 section-reveal" data-reveal>
          <span className="text-brand-400 text-sm font-semibold tracking-widest uppercase">Kontak</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2 text-white">Mari <span className="text-gradient">Terhubung</span></h2>
          <p className="text-slate-400 mt-3 max-w-xl mx-auto text-sm sm:text-base">Punya proyek menarik? Saya terbuka untuk kolaborasi dan peluang baru.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 section-reveal" data-reveal>
          <div className="space-y-5">
            {[
              { icon:<FiMail size={18}/>, label:'Email', value:<a href={`mailto:${profile.email}`} className="text-slate-200 text-sm hover:text-brand-400 transition-colors font-medium">{profile.email}</a> },
              { icon:<FiMapPin size={18}/>, label:'Lokasi', value:<p className="text-slate-200 text-sm font-medium">{profile.location}</p> },
            ].map(({ icon, label, value }) => (
              <div key={label} className="flex items-center gap-3 p-5 rounded-2xl card-glass">
                <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center text-brand-400">{icon}</div>
                <div><p className="text-xs text-slate-500 uppercase tracking-wide font-medium mb-0.5">{label}</p>{value}</div>
              </div>
            ))}

            <div className="p-5 rounded-2xl card-glass">
              <p className="text-xs text-slate-500 uppercase tracking-wide font-medium mb-4">Temukan Saya Di</p>
              <div className="flex flex-wrap gap-2">
                {socialLinks.map(({ platform, url, icon }) => (
                  <a key={platform} href={url} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 hover:border-brand-500/50 text-slate-400 hover:text-brand-400 text-sm font-medium transition-all duration-200">
                    {iconMap[icon]}<span>{platform}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-6 rounded-2xl card-glass space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-xs text-slate-400 font-medium mb-1.5">Nama</label>
                <input id="name" name="name" type="text" required placeholder="nama kamu"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 placeholder-slate-500 text-sm focus:outline-none focus:border-brand-500/60 focus:ring-1 focus:ring-brand-500/30 transition-colors" />
              </div>
              <div>
                <label htmlFor="subject" className="block text-xs text-slate-400 font-medium mb-1.5">Subjek</label>
                <input id="subject" name="subject" type="text" required placeholder="Kolaborasi Proyek"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 placeholder-slate-500 text-sm focus:outline-none focus:border-brand-500/60 focus:ring-1 focus:ring-brand-500/30 transition-colors" />
              </div>
            </div>
            <div>
              <label htmlFor="message" className="block text-xs text-slate-400 font-medium mb-1.5">Pesan</label>
              <textarea id="message" name="message" rows={5} required placeholder="Halo, saya ingin mendiskusikan..."
                className="w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 placeholder-slate-500 text-sm focus:outline-none focus:border-brand-500/60 focus:ring-1 focus:ring-brand-500/30 transition-colors resize-none" />
            </div>
            <button type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-semibold text-sm transition-all duration-200 hover:scale-[1.01] active:scale-[0.99]">
              <FiSend size={15}/> Kirim Pesan
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
