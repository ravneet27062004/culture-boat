import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import {
  CAPABILITIES,
  CLIENT_CATEGORIES,
  CLIENT_ROSTER,
  PROCESS_STEPS,
  STUDIO_METRICS,
  STUDIO_ROLES,
} from '../data/studioData';

function PillarIcon({ id, className = 'w-6 h-6' }) {
  if (id === 'design') {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="5" r="2" />
        <path d="M12 7v14M8 10h8M5 14a7 7 0 0 0 14 0" />
      </svg>
    );
  }
  if (id === 'pr') {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3l3.5 3h-7L12 3z" />
        <rect x="9" y="6" width="6" height="4" />
        <path d="M9 10l-1.5 11h9L15 10" />
        <path d="M3 7l3 .7M3 10l3-.5M21 7l-3 .7M21 10l-3-.5" />
      </svg>
    );
  }
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="15" cy="8" r="5" />
      <circle cx="7" cy="14.5" r="3" />
      <circle cx="11" cy="20" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function HomePage() {
  const [activePillarId, setActivePillarId] = useState('design');
  const [activeCategory, setActiveCategory] = useState('All');

  const activePillar = CAPABILITIES.find((c) => c.id === activePillarId) || CAPABILITIES[0];
  const filteredClients =
    activeCategory === 'All'
      ? CLIENT_ROSTER
      : CLIENT_ROSTER.filter((client) => client.category === activeCategory);

  return (
    <div className="min-h-screen flex flex-col bg-[#16293b] text-white">
      <Navbar currentPage="home" />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#2a4862] via-[#1f374d] to-[#16293b] pt-28 pb-20 sm:pt-36 sm:pb-28">
          {/* Ambient water caustic glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 right-[-10%] w-[520px] h-[520px] rounded-full bg-[#7ec8e3]/15 blur-3xl water-glow"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-[-8%] w-[420px] h-[420px] rounded-full bg-[#e89b72]/10 blur-3xl"
          />

          <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-7">
              <p className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-[#7ec8e3]">
                <span className="w-8 h-[1px] bg-[#7ec8e3]" aria-hidden="true" />
                Creative Studio · Brand Strategy &amp; Digital Creation
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[4.25rem] font-normal leading-[1.08] tracking-tight text-white">
                Everybody loves a good story —{' '}
                <span className="italic text-[#7ec8e3]">and we build</span> the ones people
                remember.
              </h1>

              <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
                Cultre Boat partners with ambitious fashion, beauty, lifestyle, and hospitality
                brands to align strategy, visual identity, PR, and social storytelling into one
                unmistakable voice.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <a
                  href="./contact/"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#16293b] px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] hover:bg-[#7ec8e3] transition-colors shadow-lg shadow-black/20"
                >
                  Start a Project
                  <span aria-hidden="true">→</span>
                </a>
                <a
                  href="#capabilities"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/5 px-7 py-3.5 text-xs sm:text-sm uppercase tracking-[0.18em] text-white hover:bg-white/10 hover:border-white/60 transition-colors"
                >
                  Explore Capabilities
                </a>
              </div>
            </div>

            {/* Interactive Studio Compass Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-[#0e1c29]/75 backdrop-blur-md p-6 sm:p-8 shadow-2xl shadow-black/30">
                <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/10">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.26em] text-white/50">
                      Studio Compass
                    </p>
                    <p className="text-sm text-white/85 mt-1">
                      Select a discipline to preview our craft
                    </p>
                  </div>
                  <span className="text-xs px-3 py-1 rounded-full bg-[#2a4862] text-[#7ec8e3] border border-white/10">
                    Delhi · Global
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2.5 my-5" role="tablist" aria-label="Studio discipline quick preview">
                  {CAPABILITIES.map((cap) => {
                    const selected = cap.id === activePillar.id;
                    return (
                      <button
                        key={cap.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActivePillarId(cap.id)}
                        className={`flex flex-col items-center gap-2 rounded-xl px-3 py-3.5 text-center border transition-all cursor-pointer ${
                          selected
                            ? 'bg-[#2a4862] border-[#7ec8e3] text-white shadow-md'
                            : 'bg-white/5 border-white/10 text-white/65 hover:text-white hover:border-white/25'
                        }`}
                      >
                        <PillarIcon id={cap.id} className="w-5 h-5" />
                        <span className="text-[11px] uppercase tracking-[0.16em] font-medium">
                          {cap.id === 'pr' ? 'PR' : cap.id}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-4 pt-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] uppercase tracking-[0.24em]" style={{ color: activePillar.accent }}>
                      {activePillar.eyebrow}
                    </span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl text-white">
                    {activePillar.title}
                  </h2>
                  <p className="text-sm text-white/75 leading-relaxed">
                    {activePillar.tagline}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {activePillar.deliverables.slice(0, 3).map((item) => (
                      <span
                        key={item}
                        className="text-xs px-3 py-1 rounded-full bg-white/5 border border-white/15 text-white/80"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <div className="pt-2">
                    <a
                      href={`./contact/?service=${encodeURIComponent(activePillar.id)}`}
                      className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#7ec8e3] hover:text-white transition-colors"
                    >
                      Brief us on {activePillar.title} <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* METRICS BAR */}
        <section aria-label="Studio track record" className="border-y border-white/10 bg-[#0e1c29]/70">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-10 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {STUDIO_METRICS.map((m) => (
              <div key={m.label} className="flex items-baseline gap-4">
                <span className="font-condensed text-4xl sm:text-5xl text-[#7ec8e3] tracking-wider">
                  {m.value}
                </span>
                <span className="text-xs sm:text-sm uppercase tracking-[0.18em] text-white/70">
                  {m.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* CAPABILITIES SECTION */}
        <section id="capabilities" className="py-20 sm:py-28 bg-[#16293b]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
            <div className="max-w-3xl space-y-4 mb-12 sm:mb-16">
              <p className="text-xs uppercase tracking-[0.28em] text-[#7ec8e3]">What We Do</p>
              <h2 className="font-display text-3xl sm:text-5xl font-normal text-white leading-tight">
                Three disciplines designed to move together.
              </h2>
              <p className="text-white/75 text-base sm:text-lg leading-relaxed">
                Instead of splitting identity, press, and social across disconnected vendors, our
                studio keeps strategy, visual craft, and amplification under one roof.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
              {CAPABILITIES.map((cap) => (
                <article
                  key={cap.id}
                  className="group rounded-2xl border border-white/12 bg-[#1c3348]/70 hover:bg-[#223d56] hover:border-white/25 transition-all p-7 sm:p-8 flex flex-col justify-between"
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between">
                      <span
                        className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white/5 border border-white/15"
                        style={{ color: cap.accent }}
                      >
                        <PillarIcon id={cap.id} className="w-6 h-6" />
                      </span>
                      <span className="text-[11px] uppercase tracking-[0.24em] text-white/50">
                        {cap.eyebrow}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl text-white">
                      {cap.title}
                    </h3>
                    <p className="text-sm text-white/75 leading-relaxed">{cap.description}</p>

                    <ul className="space-y-2 pt-2 border-t border-white/10">
                      {cap.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-white/85">
                          <span
                            className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                            style={{ backgroundColor: cap.accent }}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-8 mt-6 border-t border-white/10 flex items-center justify-between">
                    <a
                      href={`./contact/?service=${encodeURIComponent(cap.id)}`}
                      className="text-xs uppercase tracking-[0.2em] font-semibold text-white group-hover:text-[#7ec8e3] transition-colors"
                    >
                      Inquire on this scope →
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* HOW WE WORK + PEOPLE */}
        <section id="process" className="py-20 sm:py-28 bg-[#0e1c29] border-y border-white/10">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-xs uppercase tracking-[0.28em] text-[#7ec8e3]">How We Work</p>
                <h2 className="font-display text-3xl sm:text-5xl font-normal text-white">
                  From brand positioning to cultural momentum.
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                  We&apos;re marketers, copywriters, thinkers, social media enthusiasts, visual
                  designers, and most importantly, communicators.
                </p>
              </div>
            </div>

            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {PROCESS_STEPS.map((item) => (
                <li
                  key={item.step}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-7 space-y-4"
                >
                  <span className="font-condensed text-3xl tracking-widest text-[#7ec8e3]">
                    {item.step}
                  </span>
                  <h3 className="font-display text-2xl text-white">{item.title}</h3>
                  <p className="text-sm text-white/70 leading-relaxed">{item.description}</p>
                </li>
              ))}
            </ol>

            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <span className="text-xs uppercase tracking-[0.24em] text-white/50 mr-2">
                Our Crew:
              </span>
              {STUDIO_ROLES.map((role) => (
                <span
                  key={role}
                  className="text-xs uppercase tracking-[0.16em] px-4 py-2 rounded-full border border-white/15 bg-white/5 text-white/85"
                >
                  {role}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* SELECTED CLIENT ROSTER */}
        <section id="clients" className="py-20 sm:py-28 bg-[#16293b]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-3">
                <p className="text-xs uppercase tracking-[0.28em] text-[#7ec8e3]">
                  Selected Partners
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-normal text-white">
                  50+ brands across fashion, beauty &amp; culture.
                </h2>
              </div>

              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter clients by category">
                {CLIENT_CATEGORIES.map((category) => {
                  const active = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveCategory(category)}
                      aria-pressed={active}
                      className={`px-4 py-2 rounded-full text-xs uppercase tracking-[0.16em] border transition-colors cursor-pointer ${
                        active
                          ? 'bg-white text-[#16293b] border-white font-semibold'
                          : 'bg-white/5 text-white/75 border-white/20 hover:border-white/50 hover:text-white'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {filteredClients.map((client) => (
                <div
                  key={client.name}
                  className="rounded-xl border border-white/12 bg-[#1c3348]/60 px-6 py-5 flex items-center justify-between gap-4 hover:border-[#7ec8e3]/60 transition-colors"
                >
                  <div>
                    <h3 className="text-base sm:text-lg font-medium text-white tracking-wide">
                      {client.name}
                    </h3>
                    <p className="text-xs text-white/60 mt-1">{client.scope}</p>
                  </div>
                  <span className="text-[11px] uppercase tracking-[0.16em] px-3 py-1 rounded-full bg-white/5 border border-white/15 text-[#7ec8e3] shrink-0">
                    {client.category}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CLOSING CTA */}
        <section className="py-20 sm:py-24 bg-gradient-to-r from-[#2a4862] via-[#1f3b53] to-[#2a4862] border-t border-white/10">
          <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center space-y-6">
            <p className="text-xs uppercase tracking-[0.28em] text-[#7ec8e3]">
              Ready When You Are
            </p>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-normal text-white leading-tight">
              Tell us about your next chapter.
            </h2>
            <p className="text-white/80 max-w-2xl mx-auto text-base sm:text-lg">
              Whether you&apos;re launching a flagship label, refreshing your identity, or scaling
              cultural PR and social — let&apos;s build a story that travels.
            </p>
            <div className="pt-2">
              <a
                href="./contact/"
                className="inline-flex items-center gap-3 rounded-full bg-white text-[#16293b] px-8 py-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] hover:bg-[#7ec8e3] transition-colors shadow-xl shadow-black/20"
              >
                Open Project Brief <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer currentPage="home" />
    </div>
  );
}
