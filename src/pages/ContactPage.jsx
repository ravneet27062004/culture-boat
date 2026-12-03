import React, { useEffect, useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import {
  CONTACT_BUDGETS,
  CONTACT_FAQS,
  CONTACT_SERVICES,
  CONTACT_TIMELINES,
  SOCIAL_LINKS,
} from '../data/studioData';

const SERVICE_PARAM_MAP = {
  design: 'Brand Strategy & Identity',
  pr: 'PR & Celebrity Sourcing',
  social: 'Social Media & Content',
};

export function ContactPage() {
  const [selectedServices, setSelectedServices] = useState(['Brand Strategy & Identity']);
  const [timeline, setTimeline] = useState('1 – 3 months');
  const [budget, setBudget] = useState('₹3L – ₹7L');
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    brand: '',
    brief: '',
    website: '', // honeypot
  });
  const [errors, setErrors] = useState({});
  const [submittedBrief, setSubmittedBrief] = useState(null);
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const svcKey = params.get('service');
    if (svcKey && SERVICE_PARAM_MAP[svcKey]) {
      setSelectedServices([SERVICE_PARAM_MAP[svcKey]]);
    }
  }, []);

  const toggleService = (service) => {
    setSelectedServices((prev) =>
      prev.includes(service) ? prev.filter((item) => item !== service) : [...prev, service]
    );
  };

  const handleFieldChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.phone.trim() && form.phone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid contact number or leave blank.';
    }
    if (!form.brief.trim() || form.brief.trim().length < 20) {
      nextErrors.brief = 'Share a few details about your goals (at least 20 characters).';
    }
    if (selectedServices.length === 0) {
      nextErrors.services = 'Select at least one service you are exploring.';
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.website) return; // Honeypot trap

    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmittedBrief({
      ...form,
      services: selectedServices,
      timeline,
      budget,
      submittedAt: new Date().toLocaleString(),
    });
  };

  const buildPlainTextBrief = (data) =>
    [
      `Cultre Boat — Project Inquiry`,
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      data.phone ? `Phone: ${data.phone}` : null,
      data.brand ? `Brand / Company: ${data.brand}` : null,
      `Services: ${data.services.join(', ')}`,
      `Timeline: ${data.timeline}`,
      `Estimated Budget: ${data.budget}`,
      `Brief:\n${data.brief}`,
    ]
      .filter(Boolean)
      .join('\n');

  const handleCopyBrief = async () => {
    if (!submittedBrief || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(buildPlainTextBrief(submittedBrief));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#16293b] text-white">
      <Navbar currentPage="contact" />

      <main className="flex-1 pt-28 pb-20 sm:pt-36 sm:pb-28 bg-gradient-to-b from-[#2a4862] via-[#1c3348] to-[#16293b]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          {/* Header */}
          <div className="max-w-3xl space-y-4 mb-12 lg:mb-16">
            <p className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-[#7ec8e3]">
              <span className="w-8 h-[1px] bg-[#7ec8e3]" aria-hidden="true" />
              Project Inquiry · New Delhi Studio
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.08] text-white">
              Tell us about your project and how we can help your brand grow.
            </h1>
            <p className="text-base sm:text-lg text-white/75 leading-relaxed">
              Share your scope, timeline, and story goals below. Our strategy and creative leads
              review every inquiry and reply within 24–48 business hours.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* LEFT COLUMN: FORM / CONFIRMATION */}
            <div className="lg:col-span-7">
              {submittedBrief ? (
                <section
                  aria-live="polite"
                  className="rounded-2xl border border-[#7ec8e3]/40 bg-[#0e1c29]/90 p-7 sm:p-10 space-y-6 shadow-2xl"
                >
                  <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#7ec8e3]/15 border border-[#7ec8e3]/40 text-[#7ec8e3] text-xs uppercase tracking-[0.2em]">
                    <span className="w-2 h-2 rounded-full bg-[#7ec8e3]" aria-hidden="true" />
                    Brief Ready
                  </div>

                  <h2 className="font-display text-3xl sm:text-4xl text-white">
                    Thank you, {submittedBrief.name}.
                  </h2>
                  <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                    Your project brief has been structured below. You can copy it directly or launch
                    your email client to send it straight to our studio team.
                  </p>

                  <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5 space-y-3 text-sm">
                    <div className="flex flex-wrap gap-2">
                      {submittedBrief.services.map((s) => (
                        <span
                          key={s}
                          className="text-xs px-3 py-1 rounded-full bg-[#2a4862] text-white border border-white/15"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                    <p className="text-white/80">
                      <span className="text-white/50">Timeline:</span> {submittedBrief.timeline}{' '}
                      <span className="mx-2 text-white/30">·</span>
                      <span className="text-white/50">Budget:</span> {submittedBrief.budget}
                    </p>
                    <p className="text-white/80 whitespace-pre-line border-t border-white/10 pt-3">
                      {submittedBrief.brief}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={`mailto:hello@cultreboat.com?subject=${encodeURIComponent(
                        `New Project Brief — ${submittedBrief.brand || submittedBrief.name}`
                      )}&body=${encodeURIComponent(buildPlainTextBrief(submittedBrief))}`}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#16293b] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#7ec8e3] transition-colors"
                    >
                      Send via Email App →
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3 text-xs uppercase tracking-[0.18em] text-white hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      {copied ? 'Copied to Clipboard ✓' : 'Copy Brief Summary'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmittedBrief(null)}
                      className="inline-flex items-center justify-center px-4 py-3 text-xs uppercase tracking-[0.18em] text-white/65 hover:text-white cursor-pointer"
                    >
                      Edit Brief
                    </button>
                  </div>
                </section>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-2xl border border-white/15 bg-[#0e1c29]/85 backdrop-blur-md p-6 sm:p-9 space-y-8 shadow-2xl shadow-black/25"
                >
                  {/* Honeypot */}
                  <div aria-hidden="true" className="sr-only">
                    <label htmlFor="website">Website</label>
                    <input
                      id="website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={(e) => handleFieldChange('website', e.target.value)}
                    />
                  </div>

                  {/* Services Multi-select */}
                  <fieldset className="space-y-3">
                    <legend className="text-xs uppercase tracking-[0.22em] text-white/80 font-semibold">
                      01 · What can we help you build?
                    </legend>
                    <div className="flex flex-wrap gap-2.5 pt-1">
                      {CONTACT_SERVICES.map((service) => {
                        const active = selectedServices.includes(service);
                        return (
                          <button
                            key={service}
                            type="button"
                            onClick={() => toggleService(service)}
                            aria-pressed={active}
                            className={`px-4 py-2.5 rounded-full text-xs sm:text-sm border transition-all cursor-pointer ${
                              active
                                ? 'bg-white text-[#16293b] border-white font-semibold shadow-sm'
                                : 'bg-white/5 text-white/80 border-white/20 hover:border-white/45 hover:text-white'
                            }`}
                          >
                            {active ? `✓ ${service}` : service}
                          </button>
                        );
                      })}
                    </div>
                    {errors.services && (
                      <p role="alert" className="text-xs text-[#e89b72]">
                        {errors.services}
                      </p>
                    )}
                  </fieldset>

                  {/* Timeline & Budget */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <fieldset className="space-y-2.5">
                      <legend className="text-xs uppercase tracking-[0.22em] text-white/80 font-semibold">
                        02 · Target Timeline
                      </legend>
                      <div className="flex flex-wrap gap-2">
                        {CONTACT_TIMELINES.map((item) => (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setTimeline(item)}
                            aria-pressed={timeline === item}
                            className={`px-3.5 py-2 rounded-lg text-xs border transition-colors cursor-pointer ${
                              timeline === item
                                ? 'bg-[#2a4862] border-[#7ec8e3] text-white font-medium'
                                : 'bg-white/5 border-white/15 text-white/75 hover:border-white/35'
                            }`}
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    </fieldset>

                    <fieldset className="space-y-2.5">
                      <legend className="text-xs uppercase tracking-[0.22em] text-white/80 font-semibold">
                        03 · Estimated Budget
                      </legend>
                      <div className="flex flex-wrap gap-2">
                        {CONTACT_BUDGETS.map((item) => (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setBudget(item)}
                            aria-pressed={budget === item}
                            className={`px-3.5 py-2 rounded-lg text-xs border transition-colors cursor-pointer ${
                              budget === item
                                ? 'bg-[#2a4862] border-[#7ec8e3] text-white font-medium'
                                : 'bg-white/5 border-white/15 text-white/75 hover:border-white/35'
                            }`}
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    </fieldset>
                  </div>

                  {/* Contact Inputs */}
                  <div className="space-y-5 pt-2 border-t border-white/10">
                    <p className="text-xs uppercase tracking-[0.22em] text-white/80 font-semibold">
                      04 · Your Details
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="name" className="block text-xs uppercase tracking-[0.16em] text-white/75 mb-2">
                          Full Name <span className="text-[#e89b72]">*</span>
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          required
                          placeholder="Aarav Mehta"
                          value={form.name}
                          onChange={(e) => handleFieldChange('name', e.target.value)}
                          aria-invalid={Boolean(errors.name)}
                          className={`w-full rounded-xl bg-white/[0.06] border px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-[#7ec8e3] ${
                            errors.name ? 'border-[#e89b72]' : 'border-white/20'
                          }`}
                        />
                        {errors.name && (
                          <p role="alert" className="mt-1.5 text-xs text-[#e89b72]">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-xs uppercase tracking-[0.16em] text-white/75 mb-2">
                          Work Email <span className="text-[#e89b72]">*</span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                          placeholder="you@brand.com"
                          value={form.email}
                          onChange={(e) => handleFieldChange('email', e.target.value)}
                          aria-invalid={Boolean(errors.email)}
                          className={`w-full rounded-xl bg-white/[0.06] border px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-[#7ec8e3] ${
                            errors.email ? 'border-[#e89b72]' : 'border-white/20'
                          }`}
                        />
                        {errors.email && (
                          <p role="alert" className="mt-1.5 text-xs text-[#e89b72]">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="phone" className="block text-xs uppercase tracking-[0.16em] text-white/75 mb-2">
                          Phone / WhatsApp
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          placeholder="+91 98XXX XXXXX"
                          value={form.phone}
                          onChange={(e) => handleFieldChange('phone', e.target.value)}
                          aria-invalid={Boolean(errors.phone)}
                          className={`w-full rounded-xl bg-white/[0.06] border px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-[#7ec8e3] ${
                            errors.phone ? 'border-[#e89b72]' : 'border-white/20'
                          }`}
                        />
                        {errors.phone && (
                          <p role="alert" className="mt-1.5 text-xs text-[#e89b72]">
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="brand" className="block text-xs uppercase tracking-[0.16em] text-white/75 mb-2">
                          Brand / Company
                        </label>
                        <input
                          id="brand"
                          name="brand"
                          type="text"
                          autoComplete="organization"
                          placeholder="Your brand or handle"
                          value={form.brand}
                          onChange={(e) => handleFieldChange('brand', e.target.value)}
                          className="w-full rounded-xl bg-white/[0.06] border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-[#7ec8e3]"
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label htmlFor="brief" className="block text-xs uppercase tracking-[0.16em] text-white/75">
                          Describe Your Project <span className="text-[#e89b72]">*</span>
                        </label>
                        <span className="text-[11px] text-white/45">
                          {form.brief.length} chars
                        </span>
                      </div>
                      <textarea
                        id="brief"
                        name="brief"
                        rows={5}
                        required
                        placeholder="Tell us about your brand, upcoming launch, target audience, or reference links..."
                        value={form.brief}
                        onChange={(e) => handleFieldChange('brief', e.target.value)}
                        aria-invalid={Boolean(errors.brief)}
                        className={`w-full rounded-xl bg-white/[0.06] border px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-[#7ec8e3] resize-y ${
                          errors.brief ? 'border-[#e89b72]' : 'border-white/20'
                        }`}
                      />
                      {errors.brief && (
                        <p role="alert" className="mt-1.5 text-xs text-[#e89b72]">
                          {errors.brief}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <p className="text-xs text-white/55">
                      No spam. Your brief stays confidential with our studio team.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#16293b] px-8 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] hover:bg-[#7ec8e3] transition-colors cursor-pointer shrink-0"
                    >
                      Submit Project Brief <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* RIGHT COLUMN: STUDIO INFO & FAQ */}
            <aside className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-white/15 bg-[#0e1c29]/75 p-7 space-y-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-[#7ec8e3]">Our Studio</p>
                  <h2 className="font-display text-2xl sm:text-3xl text-white mt-1">
                    Delhi, India
                  </h2>
                  <p className="text-sm text-white/70 mt-2 leading-relaxed">
                    Rooted in New Delhi and collaborating closely with founders, designers, and
                    cultural brands across India and globally.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10 text-sm">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-white/50">
                      Studio Hours
                    </p>
                    <p className="text-white/90 mt-1">Mon – Fri · 10 AM – 7 PM IST</p>
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-white/50">
                      Response SLA
                    </p>
                    <p className="text-white/90 mt-1">Within 24–48 hours</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 space-y-3">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-white/50">
                    Follow Our Stories
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {SOCIAL_LINKS.map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.16em] text-white/85 hover:bg-white hover:text-[#16293b] transition-colors"
                      >
                        {s.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* FAQ Accordion */}
              <div className="rounded-2xl border border-white/15 bg-[#0e1c29]/75 p-7 space-y-4">
                <p className="text-xs uppercase tracking-[0.24em] text-[#7ec8e3]">
                  Before You Write
                </p>
                <div className="divide-y divide-white/10">
                  {CONTACT_FAQS.map((item, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div key={item.q} className="py-3.5 first:pt-1 last:pb-1">
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                          aria-expanded={isOpen}
                          className="w-full flex items-center justify-between gap-4 text-left text-sm font-medium text-white hover:text-[#7ec8e3] transition-colors cursor-pointer"
                        >
                          <span>{item.q}</span>
                          <span className="text-lg leading-none text-white/50 shrink-0" aria-hidden="true">
                            {isOpen ? '−' : '+'}
                          </span>
                        </button>
                        {isOpen && (
                          <p className="mt-2.5 text-sm text-white/70 leading-relaxed">{item.a}</p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <Footer currentPage="contact" />
    </div>
  );
}
