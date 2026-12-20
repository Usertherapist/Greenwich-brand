import React, { useState } from 'react';
import { QrCode, Stamp, Sparkles, Check } from 'lucide-react';
import { Lang } from '../data/brandData';
import { GreenwichLogo } from './GreenwichLogo';

export const StampSimulator: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [surface, setSurface] = useState<'box' | 'wrap'>('box');
  const [showDots, setShowDots] = useState(true);
  const [showMainStamp, setShowMainStamp] = useState(true);
  const [showQrStamp, setShowQrStamp] = useState(true);

  const toggles = [
    {
      id: 'dots',
      active: showDots,
      toggle: () => setShowDots((v) => !v),
      icon: Sparkles,
      title: { fa: '۱. پترن نقطه‌های زرد', en: '1. Yellow Dots Pattern' },
      desc: {
        fa: 'مهر رندوم یا ردیفی در گوشه‌ها برای هویت‌بخشی سریع',
        en: 'Random or sequential corner dots stamped on raw kraft',
      },
    },
    {
      id: 'logo',
      active: showMainStamp,
      toggle: () => setShowMainStamp((v) => !v),
      icon: Stamp,
      title: { fa: '۲. مهر اصلی گرینویچ', en: '2. Main Logo Stamp' },
      desc: {
        fa: 'مهر اختصاصی لوگوتایپ Final B روی مرکز جعبه یا کیسه',
        en: 'Dedicated rubber stamp for the Final B logotype',
      },
    },
    {
      id: 'qr',
      active: showQrStamp,
      toggle: () => setShowQrStamp((v) => !v),
      icon: QrCode,
      title: { fa: '۳. مهر اطلاعات و QR مادر', en: '3. Info & Master QR Stamp' },
      desc: {
        fa: 'آدرس، شماره تماس و QR کد مستقیم به منو، سایت و لوکیشن',
        en: 'Address, phone & master QR linking to menu, site & maps',
      },
    },
  ];

  return (
    <div className="rounded-[2.25rem] border-2 border-gw-black bg-white p-6 sm:p-8 shadow-[0_10px_0_#111111]">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <span className="gw-pill-badge bg-gw-yellow text-gw-black mb-2">
            {lang === 'fa' ? 'شبیه‌ساز تعاملی بسته‌بندی' : 'Interactive Packaging Lab'}
          </span>
          <h3 className="text-xl sm:text-2xl font-black text-gw-black">
            {lang === 'fa'
              ? 'سیستم سه‌مهری کم‌هزینه روی کرافت خام'
              : '3-Stamp Modular System on Raw Kraft'}
          </h3>
        </div>

        {/* Surface Switcher — Pill shaped */}
        <div className="inline-flex rounded-full bg-gw-black/5 p-1.5 border border-gw-black/15">
          <button
            type="button"
            onClick={() => setSurface('box')}
            className={`rounded-full px-5 py-2.5 text-xs font-extrabold transition-all ${
              surface === 'box'
                ? 'bg-gw-black text-gw-yellow shadow-sm'
                : 'text-gw-black/70 hover:text-gw-black'
            }`}
          >
            {lang === 'fa' ? 'جعبه همبرگر' : 'Burger Box'}
          </button>
          <button
            type="button"
            onClick={() => setSurface('wrap')}
            className={`rounded-full px-5 py-2.5 text-xs font-extrabold transition-all ${
              surface === 'wrap'
                ? 'bg-gw-black text-gw-yellow shadow-sm'
                : 'text-gw-black/70 hover:text-gw-black'
            }`}
          >
            {lang === 'fa' ? 'کاغذ ساندویچ' : 'Sandwich Wrap'}
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-center">
        {/* Live Kraft Preview */}
        <div className="lg:col-span-7">
          <div
            className={`relative kraft-surface border-2 border-gw-black/80 overflow-hidden transition-all duration-300 flex items-center justify-center ${
              surface === 'box'
                ? 'rounded-[2rem] min-h-[300px] sm:min-h-[340px] shadow-[inset_0_-14px_28px_rgba(92,58,24,0.18),0_12px_28px_rgba(0,0,0,0.12)]'
                : 'rounded-[1.5rem] min-h-[300px] sm:min-h-[340px] -rotate-1 shadow-[0_14px_30px_rgba(0,0,0,0.14)]'
            }`}
          >
            {/* Box lid crease line */}
            {surface === 'box' && (
              <div className="absolute inset-x-6 bottom-6 h-px border-b-2 border-dashed border-[#7A5630]/35 pointer-events-none" />
            )}

            {/* Stamp 1: Yellow Dots Pattern */}
            <div
              className={`absolute inset-0 pointer-events-none transition-all duration-500 ${
                showDots ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`}
            >
              {/* Top-left cluster */}
              <div className="absolute -top-6 -left-6 w-24 h-24 rounded-full bg-[#E8A817]/85" />
              <div className="absolute top-12 left-16 w-7 h-7 rounded-full bg-[#E8A817]/80" />
              <div className="absolute top-20 left-8 w-4 h-4 rounded-full bg-[#E8A817]/75" />

              {/* Top-right cluster */}
              <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-[#E8A817]/85" />
              <div className="absolute top-14 right-12 w-5 h-5 rounded-full bg-[#E8A817]/80" />

              {/* Bottom-right cluster */}
              <div className="absolute -bottom-8 -right-6 w-28 h-28 rounded-full bg-[#E8A817]/85" />
              <div className="absolute bottom-16 right-16 w-6 h-6 rounded-full bg-[#E8A817]/80" />
              <div className="absolute bottom-8 right-24 w-4 h-4 rounded-full bg-[#E8A817]/75" />

              {/* Bottom-left cluster */}
              <div className="absolute -bottom-5 -left-5 w-16 h-16 rounded-full bg-[#E8A817]/80" />
              <div className="absolute bottom-14 left-12 w-5 h-5 rounded-full bg-[#E8A817]/75" />
            </div>

            {/* Stamp 2: Main Logo Stamp */}
            <div
              className={`relative z-10 transition-all duration-400 ${
                showMainStamp
                  ? 'opacity-100 scale-100 rotate-[-4deg]'
                  : 'opacity-0 scale-75 rotate-0'
              }`}
            >
              <GreenwichLogo
                className="w-56 sm:w-64 h-auto drop-shadow-[0_1px_0_rgba(255,255,255,0.2)]"
                inkColor="#1B1917"
                circleColor="#E8A817"
              />
            </div>

            {/* Stamp 3: Info & Master QR Code Stamp */}
            <div
              className={`absolute bottom-4 left-5 z-20 transition-all duration-400 ${
                showQrStamp
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-4 pointer-events-none'
              }`}
            >
              <div className="flex items-center gap-2.5 rounded-2xl border-2 border-[#1B1917]/80 bg-[#D5AF82]/90 px-3 py-2 backdrop-blur-xs">
                <div className="w-9 h-9 rounded-lg border-2 border-[#1B1917] p-1 grid grid-cols-3 grid-rows-3 gap-0.5 bg-[#E6C79F]">
                  <span className="bg-[#1B1917] rounded-[1px]" />
                  <span className="bg-transparent" />
                  <span className="bg-[#1B1917] rounded-[1px]" />
                  <span className="bg-transparent" />
                  <span className="bg-[#1B1917] rounded-[1px]" />
                  <span className="bg-[#1B1917] rounded-[1px]" />
                  <span className="bg-[#1B1917] rounded-[1px]" />
                  <span className="bg-[#1B1917] rounded-[1px]" />
                  <span className="bg-transparent" />
                </div>
                <div className="text-[10px] leading-tight text-[#1B1917] font-bold">
                  <div className="font-black">GREENWICH.IR</div>
                  <div className="opacity-80">
                    {lang === 'fa' ? 'منو • لوکیشن • سفارش' : 'MENU • MAP • ORDER'}
                  </div>
                  <div className="font-mono text-[9px] opacity-75">021-8800-GRNW</div>
                </div>
              </div>
            </div>

            {!showDots && !showMainStamp && !showQrStamp && (
              <p className="text-sm font-bold text-[#5C3D1E]/75 px-6 text-center">
                {lang === 'fa'
                  ? 'بسته‌بندی کرافت خام — مهرها را از کنار فعال کنید'
                  : 'Plain raw kraft — toggle stamps to apply identity'}
              </p>
            )}
          </div>
        </div>

        {/* Toggle Controls */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          {toggles.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={item.toggle}
                className={`w-full text-start rounded-[1.75rem] p-4 border-2 transition-all flex items-start gap-3.5 ${
                  item.active
                    ? 'bg-gw-yellow/20 border-gw-black shadow-[0_4px_0_#111111]'
                    : 'bg-gw-cream border-gw-black/15 opacity-70 hover:opacity-100'
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-full shrink-0 flex items-center justify-center border-2 border-gw-black transition-colors ${
                    item.active ? 'bg-gw-yellow text-gw-black' : 'bg-white text-gw-black/60'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-extrabold text-sm sm:text-base text-gw-black">
                      {item.title[lang]}
                    </span>
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs border border-gw-black ${
                        item.active ? 'bg-gw-black text-gw-yellow' : 'bg-white text-transparent'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <p className="text-xs text-gw-black/70 mt-1 leading-relaxed">
                    {item.desc[lang]}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
