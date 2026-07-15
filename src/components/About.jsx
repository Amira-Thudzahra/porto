import { FiMapPin, FiMail, FiCalendar } from 'react-icons/fi';
import { profile } from '../data/portofolioData';

const stats = [];

export default function About() {
  return (
    <section id="about" className="py-24 bg-slate-950">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16 section-reveal" data-reveal>
          <span className="text-brand-400 text-sm font-semibold tracking-widest uppercase">Tentang Saya</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="section-reveal" data-reveal>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-6">{profile.bio}</p>

            <div className="grid sm:grid-cols-2 gap-3 mb-8">
              {[
                { icon:<FiMapPin size={16}/>, label:'Lokasi', value:profile.location, color:'brand' },
                { icon:<FiMail size={16}/>,   label:'Email',  value:profile.email,    color:'brand' },
              ].map(({ icon, label, value, color }) => (
                <div key={label} className="flex items-center gap-3 p-4 rounded-xl card-glass">
                  <div className={`w-9 h-9 rounded-lg bg-${color}-500/10 flex items-center justify-center text-${color}-400 flex-shrink-0`}>{icon}</div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">{label}</p>
                    <p className="text-slate-200 text-sm font-medium truncate">{value}</p>
                  </div>
                </div>
              ))}
              {/* <div className="flex items-center gap-3 p-4 rounded-xl card-glass sm:col-span-2">
                <div className="w-9 h-9 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 flex-shrink-0"><FiCalendar size={16}/></div>
                <div>
                  <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">Status</p>
                  <p className="text-emerald-400 text-sm font-semibold">{profile.available ? '✓ Tersedia untuk freelance / full-time' : 'Tidak tersedia saat ini'}</p>
                </div>
              </div> */}
            </div>

            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold transition-colors">
              <FiMail size={15}/> Kirim Email
            </a>
          </div>

          <div className="section-reveal" data-reveal>
            <div className="grid grid-cols-2 gap-4 mb-6">
              {stats.map(({ value, label }) => (
                <div key={label} className="p-6 rounded-2xl card-glass text-center group hover:border-brand-500/40 transition-colors duration-300">
                  <p className="font-display font-extrabold text-4xl text-gradient mb-1 group-hover:scale-105 transition-transform duration-300">{value}</p>
                  <p className="text-slate-400 text-sm">{label}</p>
                </div>
              ))}
            </div>

            <div className="p-6 rounded-2xl card-glass">
              <h3 className="font-display font-semibold text-white mb-4 text-sm uppercase tracking-wide">Pendidikan </h3>
              <ul className="space-y-4 text-sm">
                {[
                  { year:'2024-sekarang',   event:' SMK Wikrama Bogor' },
                  { year:'2021-2024',       event:' SMPN 1 Ciawi' },
                  { year:'2015-2021',       event:' SDN Bendungan 01' },
                ].map(({ year, event }) => (
                  <li key={year} className="flex gap-4 items-start">
                    <span className="flex-shrink-0 mt-0.5 text-xs font-mono text-brand-400 bg-brand-500/10 px-2 py-1 rounded-md">{year}</span>
                    <span className="text-slate-300 leading-snug">{event}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
