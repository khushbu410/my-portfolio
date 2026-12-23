import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, Check, ArrowUpRight, Copy } from 'lucide-react';
import { contactData } from '../data/portfolioData';
import { PaperPlaneDoodle, EnvelopeDoodle } from '../components/Doodles';

const iconMap = {
  email: Mail,
  linkedin: Linkedin,
  github: Github,
};

export default function Contact() {
  const [notice, setNotice] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const emailLink = contactData.links.find((l) => l.id === 'email');

  const handleCopyEmail = async () => {
    if (!emailLink?.value) return;
    try {
      await navigator.clipboard.writeText(emailLink.value);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setNotice(`Email: ${emailLink.value}`);
    }
  };

  const normalizeHref = (href) => {
    if (!href || href === '#contact') return '';
    if (
      href.startsWith('http://') ||
      href.startsWith('https://') ||
      href.startsWith('mailto:') ||
      href.startsWith('/')
    ) {
      return href;
    }
    return `https://${href}`;
  };

  const handleLinkClick = (e, item) => {
    const resolved = normalizeHref(item.href);
    if (!resolved) {
      e.preventDefault();
      setNotice(
        `Update your ${item.label} link in src/data/portfolioData.js when ready!`
      );
      setTimeout(() => setNotice(''), 4000);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="relative rounded-4xl border-2 border-charcoal bg-lavender/45 p-8 sm:p-12 md:p-14 shadow-playful-lg text-center overflow-hidden"
        >
          <PaperPlaneDoodle
            className="w-11 h-11 absolute top-6 left-6 animate-float-slow -rotate-6"
            color="#FFE89A"
          />
          <EnvelopeDoodle
            className="w-10 h-10 absolute bottom-8 right-8 animate-float-medium rotate-6"
            color="#FFDCE5"
          />

          <span className="font-doodle text-2xl sm:text-3xl text-charcoal-soft">
            ~ {contactData.eyebrow} ~
          </span>

          <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal mt-2 leading-tight">
            {contactData.heading}
          </h2>

          <p className="mt-4 text-base sm:text-lg text-charcoal-soft max-w-xl mx-auto leading-relaxed">
            {contactData.supportingText}
          </p>

          {/* Contact Cards */}
          <div className="grid sm:grid-cols-3 gap-4 mt-10">
            {contactData.links.map((item) => {
              const Icon = iconMap[item.id] || Mail;
              const resolvedHref = normalizeHref(item.href) || '#contact';
              const isExternal = resolvedHref.startsWith('http');
              return (
                <a
                  key={item.id}
                  href={resolvedHref}
                  onClick={(e) => handleLinkClick(e, item)}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className="sticker-card rounded-2xl bg-white p-5 flex flex-col items-center text-center group"
                >
                  <div
                    className={`w-12 h-12 rounded-2xl border-2 border-charcoal ${item.color} flex items-center justify-center mb-3 group-hover:rotate-6 transition-transform`}
                  >
                    <Icon className="w-5 h-5 text-charcoal" />
                  </div>
                  <span className="font-bold text-charcoal flex items-center gap-1">
                    {item.label}
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                  </span>
                  <span className="text-xs text-charcoal-soft mt-1 break-all">
                    {item.value}
                  </span>
                </a>
              );
            })}
          </div>

          {/* Quick Copy Email */}
          <div className="mt-8 flex flex-col items-center">
            <div className="flex flex-wrap items-center justify-center gap-3">
              {emailLink && (
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="sticker-btn inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-yellow text-charcoal font-bold text-base"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-4 h-4 text-charcoal" />
                      Copied Email ✨
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copy Email
                    </>
                  )}
                </button>
              )}
            </div>

            {notice && (
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white border border-charcoal text-xs font-semibold text-charcoal"
              >
                <Check className="w-3.5 h-3.5" />
                {notice}
              </motion.p>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
