import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { GalleryItem, Lang } from '../data/brandData';

interface LightboxProps {
  item: GalleryItem | null;
  lang: Lang;
  onClose: () => void;
}

export const Lightbox: React.FC<LightboxProps> = ({ item, lang, onClose }) => {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative max-w-5xl w-full rounded-[2.25rem] bg-[#161513] border-2 border-gw-yellow/40 overflow-hidden shadow-2xl grid lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 end-4 z-20 rounded-full bg-gw-yellow text-gw-black p-3 border-2 border-gw-black hover:scale-105 transition-transform"
          aria-label={lang === 'fa' ? 'بستن' : 'Close'}
        >
          <X className="w-5 h-5" />
        </button>

        <div className="lg:col-span-7 bg-black flex items-center justify-center">
          <img
            src={item.src}
            alt={item.title[lang]}
            className="w-full h-full max-h-[70vh] object-cover"
          />
        </div>

        <div className="lg:col-span-5 p-6 sm:p-8 text-white flex flex-col justify-between gap-6">
          <div>
            <span className="inline-flex rounded-full bg-gw-yellow text-gw-black font-extrabold text-xs px-4 py-1.5 mb-4">
              {item.tag[lang]}
            </span>
            <h3 className="text-2xl font-black leading-snug mb-2">{item.title[lang]}</h3>
            <p className="text-sm font-semibold text-gw-yellow/90 mb-4">
              {item.subtitle[lang]}
            </p>
            <p className="text-sm text-white/80 leading-relaxed mb-6">
              {item.description[lang]}
            </p>

            <div className="space-y-2">
              <div className="text-xs font-bold text-white/50 uppercase tracking-wider">
                {lang === 'fa' ? 'مشخصات تولید و اجرا' : 'Production Specs'}
              </div>
              <div className="flex flex-wrap gap-2">
                {item.specs.map((spec, idx) => (
                  <span
                    key={idx}
                    className="rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-xs font-medium text-white/90"
                  >
                    {spec[lang]}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-white/5 border border-white/10 p-4 text-xs text-white/75 leading-relaxed">
            <span className="font-extrabold text-gw-yellow">
              {lang === 'fa' ? 'کاربرد در برندبوک: ' : 'Brand Book Role: '}
            </span>
            {item.usage[lang]}
          </div>
        </div>
      </div>
    </div>
  );
};
