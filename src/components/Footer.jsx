import React from 'react';
import { BrandMark } from './BrandMark';
import { SOCIAL_LINKS } from '../data/studioData';

export function Footer({ currentPage = 'home' }) {
  const homeHref = currentPage === 'contact' ? '../' : './';
  const contactHref = currentPage === 'contact' ? './' : './contact/';

  return (
    <footer className="bg-[#0e1c29] border-t border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <a href={homeHref} className="inline-block">
              <BrandMark />
            </a>
            <p className="text-sm text-white/70 leading-relaxed max-w-sm">
              A New Delhi creative studio specialising in brand strategy, visual design, PR,
              celebrity sourcing, and digital creation.
            </p>
            <p className="text-xs uppercase tracking-[0.22em] text-[#7ec8e3]">
              Delhi, India · Working Worldwide
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="text-xs uppercase tracking-[0.25em] text-white/50">Rebuilt Pages</h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href={homeHref} className="text-white/80 hover:text-white transition-colors">
                  Home — Studio Overview
                </a>
              </li>
              <li>
                <a href={contactHref} className="text-white/80 hover:text-white transition-colors">
                  Contact — Project Brief
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h2 className="text-xs uppercase tracking-[0.25em] text-white/50">Connect</h2>
            <ul className="space-y-2.5 text-sm">
              {SOCIAL_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-white/80 hover:text-[#7ec8e3] transition-colors"
                  >
                    <span>{item.label}</span>
                    <span className="text-white/40 text-xs">({item.handle})</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/50">
          <p>© {new Date().getFullYear()} Cultre Boat. Responsive Studio Concept Redesign.</p>
          <p>Brand Strategy · Design · PR · Social Media</p>
        </div>
      </div>
    </footer>
  );
}
