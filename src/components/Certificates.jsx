import { useState } from 'react';
import { FiAward, FiExternalLink, FiX } from 'react-icons/fi';
import { certificates } from '../data/portofolioData';

export default function Certificates() {
  const [lightbox, setLightbox] = useState(null);

  return (
    <section id="certs" className="py-24 bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14 section-reveal" data-reveal>
          <span className="text-brand-400 text-sm font-semibold tracking-widest uppercase">Pencapaian</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2 text-white">Sertifikat & <span className="text-gradient">Penghargaan</span></h2>
          <p className="text-slate-400 mt-3 max-w-xl mx-auto text-sm sm:text-base">Sertifikasi profesional yang membuktikan kompetensi teknis saya.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 section-reveal" data-reveal>
          {certificates.map((cert) => (
            <div key={cert.id} onClick={() => setLightbox(cert)}
              className="group cursor-pointer rounded-2xl overflow-hidden card-glass hover:border-yellow-500/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-yellow-500/10">
              <div className="relative h-40 overflow-hidden">
                <img src={cert.image} alt={cert.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
                <div className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-yellow-500/20 border border-yellow-500/40 flex items-center justify-center">
                  <FiAward size={14} className="text-yellow-400" />
                </div>
              </div>
              <div className="p-4">
                <p className="font-semibold text-white text-sm leading-snug mb-1 group-hover:text-yellow-400 transition-colors">{cert.title}</p>
                <p className="text-slate-500 text-xs">{cert.issuer}</p>
                <p className="text-slate-600 text-xs mt-0.5">{cert.year}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {lightbox && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
          <div className="relative max-w-2xl w-full bg-slate-900 rounded-2xl overflow-hidden border border-slate-700 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setLightbox(null)} className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-slate-800/80 flex items-center justify-center text-slate-400 hover:text-white transition-colors">
              <FiX size={16}/>
            </button>
            <img src={lightbox.image} alt={lightbox.title} className="w-full max-h-80 object-cover" />
            <div className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display font-semibold text-white text-lg mb-1">{lightbox.title}</h3>
                  <p className="text-slate-400 text-sm">{lightbox.issuer}</p>
                  <p className="text-slate-500 text-sm">Diterbitkan: {lightbox.year}</p>
                </div>
                <a href={lightbox.credential} target="_blank" rel="noopener noreferrer"
                  className="flex-shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-xs font-semibold transition-colors">
                  <FiExternalLink size={13}/> Verifikasi
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
