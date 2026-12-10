import React, { useState } from 'react';
import {
  BookOpen,
  Check,
  Copy,
  GraduationCap,
  MessageSquare,
  Phone,
  School,
} from 'lucide-react';
import { Medium } from '../types/cs';

interface AboutViewProps {
  medium: Medium;
}

const DEVELOPER_PHONE = '7603930445';
const WHATSAPP_URL = `https://wa.me/91${DEVELOPER_PHONE}`;

export const AboutView: React.FC<AboutViewProps> = ({ medium }) => {
  const isEn = medium === 'en';
  const [copied, setCopied] = useState(false);

  const handleCopyPhone = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(DEVELOPER_PHONE);
      } else {
        const input = document.createElement('input');
        input.value = DEVELOPER_PHONE;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Banner */}
      <section className="rounded-3xl bg-gradient-to-r from-[#1e1b4b] via-[#312e81] to-[#4c1d95] text-white px-6 py-7 shadow-md">
        <div className="text-xs font-bold text-amber-300 mb-1">
          {isEn
            ? 'KalviX Hub · Tamil Nadu State Board (11th & 12th Standard)'
            : 'KalviX Hub · தமிழ்நாடு மாநிலப் பாடத்திட்டம் (11 & 12ஆம் வகுப்பு)'}
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          {isEn ? 'About' : 'செயலி பற்றி (About)'}
        </h1>
        <p className="text-sm sm:text-base text-indigo-100 mt-1">
          {isEn
            ? 'Developer details and contact information for KalviX Hub.'
            : 'KalviX Hub செயலியின் உருவாக்குநர் மற்றும் தொடர்பு விவரங்கள்.'}
        </p>
      </section>

      {/* App Developer Info Card */}
      <section
        aria-label={isEn ? 'App Developer Info' : 'செயலி உருவாக்குநர் விவரம்'}
        className="rounded-3xl bg-gradient-to-br from-[#071338] via-[#0b1c50] to-[#08102c] text-white px-5 py-10 sm:px-10 sm:py-12 shadow-lg border border-blue-900/40"
      >
        <div className="max-w-2xl mx-auto">
          {/* Top Centered Icon & Title */}
          <div className="flex flex-col items-center text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center shadow-md mb-4">
              <GraduationCap className="w-8 h-8 stroke-[2.2]" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-amber-400">
              App Developer Info
            </h2>
          </div>

          {/* Developer Details Surface */}
          <div className="rounded-2xl border border-blue-400/20 bg-white/[0.04] p-6 sm:p-8 space-y-6">
            <div className="text-xs font-bold tracking-[0.14em] uppercase text-sky-300/90">
              DEVELOPED BY
            </div>

            <div className="flex items-start gap-4 sm:gap-5">
              <div className="w-14 h-14 rounded-2xl bg-blue-900/50 border border-blue-500/30 flex items-center justify-center shrink-0">
                <BookOpen className="w-6 h-6 text-amber-400" />
              </div>
              <div className="space-y-1.5 min-w-0">
                <div className="text-xl sm:text-2xl font-black tracking-wide text-white">
                  P. SIVA
                </div>
                <div className="text-sm font-bold text-amber-400">
                  M.Sc., B.Ed., M.Phil., MCA.
                </div>
                <div className="text-sm font-semibold text-slate-100">
                  PG Computer Science Teacher
                </div>
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-100 pt-0.5">
                  <School className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Govt Hr Sec School, Pannaipuram</span>
                </div>
              </div>
            </div>

            <div className="border-t border-blue-300/15" />

            {/* Contact Row */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-blue-900/50 border border-blue-500/30 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <div className="text-[11px] font-bold tracking-[0.12em] uppercase text-sky-300/80">
                    CELL NO
                  </div>
                  <div className="text-lg sm:text-xl font-extrabold font-mono tabular-nums text-white tracking-wide">
                    {DEVELOPER_PHONE}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-blue-400/30 bg-white/[0.06] hover:bg-white/[0.12] text-white text-xs sm:text-sm font-bold transition-colors min-h-[42px] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{isEn ? 'Copied' : 'நகலெடுக்கப்பட்டது'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>Copy</span>
                    </>
                  )}
                </button>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition-colors min-h-[42px] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
                >
                  <MessageSquare className="w-4 h-4 shrink-0" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
