import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Palette,
  Sparkles,
  Globe,
  Instagram,
  Gem,
  Wand2,
  Users,
  RefreshCw,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import gsap from 'gsap';

import { RomanticBackground } from '../components/RomanticBackground';
import { BowDivider } from '../components/BowDivider';
import { Reveal } from '../components/Reveal';
import { FooterBanner } from '../components/FooterBanner';
import { FloatingPartnerMenu } from '../components/FloatingPartnerMenu';

const PARTNER = {
  name: 'Sublime by Lisne',
  artist: 'Lisne',
  subtitle: 'Maquillage de mariage & mise en beauté',
  links: {
    instagram: 'https://www.instagram.com/sublimebylisne',
    instagramHandle: '@sublimebylisne',
    mariagesNet:
      'https://www.mariages.net/esthetique-coiffure-mariage/sublime-by-lisne--e401507',
  },
};

const MAQUILLAGE_IMAGES = {
  heroLeft: '/images maquillages mariages/reallisation maquillage (2).png',
  heroRight: '/images maquillages mariages/reallisation maquillage (5).png',
  portrait: '/Portrait studio d’une maquilleuse professionnelle.png',
};

const LOOKS_IMAGES = [
  '/images maquillages mariages/reallisation maquillage (1).png',
  '/images maquillages mariages/reallisation maquillage (2).png',
  '/images maquillages mariages/reallisation maquillage (3).png',
  '/images maquillages mariages/reallisation maquillage (4).png',
  '/images maquillages mariages/reallisation maquillage (5).png',
  '/images maquillages mariages/reallisation maquillage (6).png',
  '/images maquillages mariages/reallisation maquillage (7).png',
  '/images maquillages mariages/reallisation maquillage (8).png',
];

const STYLES = [
  'Teint frais',
  'Nude lumineux',
  'Glow naturel',
  'Regard lumineux',
  'Smoky élégant',
  'Finitions raffinées',
  'Romantique',
  'Longue tenue',
];

const PRESTATIONS = [
  {
    icon: Gem,
    title: 'Maquillage mariée',
    description:
      "Un teint frais, un regard lumineux, des finitions raffinées. Lisne compose votre look selon votre peau, votre robe et votre lumière — pour un rendu élégant qui tient des préparatifs jusqu'au bout de la nuit.",
    image:
      'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=85',
  },
  {
    icon: Wand2,
    title: 'Essai avant le jour J',
    description:
      "Un rendez-vous en amont pour se rencontrer, tester les teintes et valider ensemble votre look. Le jour J, tout est déjà décidé : il ne reste qu'à profiter.",
    image:
      'https://images.unsplash.com/photo-1500840216050-6ffa99d75160?auto=format&fit=crop&w=800&q=85',
  },
  {
    icon: Users,
    title: 'Cortège & proches',
    description:
      "Demoiselles d'honneur, mamans, témoins : Lisne étend sa mise en beauté à celles qui comptent, dans la même harmonie de style.",
    image:
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=85',
  },
  {
    icon: RefreshCw,
    title: 'Retouches en journée',
    description:
      "Larmes d'émotion, embrassades, chaleur : une présence pour raviver le teint au bon moment et garder un rendu impeccable, en photo comme en vrai.",
    image:
      'https://images.unsplash.com/photo-1526045478516-99145907023c?auto=format&fit=crop&w=800&q=85',
  },
];

interface MaquillagePageProps {
  isDarkMode?: boolean;
  onOpenContact: () => void;
}

export const MaquillagePage: React.FC<MaquillagePageProps> = ({
  isDarkMode = true,
  onOpenContact,
}) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const nextPhoto = useCallback(
    () => setLightboxIndex((p) => (p === null ? null : (p + 1) % LOOKS_IMAGES.length)),
    []
  );
  const prevPhoto = useCallback(
    () => setLightboxIndex((p) => (p === null ? null : (p - 1 + LOOKS_IMAGES.length) % LOOKS_IMAGES.length)),
    []
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextPhoto();
      if (e.key === 'ArrowLeft') prevPhoto();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [lightboxIndex, closeLightbox, nextPhoto, prevPhoto]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (titleRef.current) {
        gsap.from(titleRef.current, {
          y: 40,
          opacity: 0,
          duration: 1.1,
          ease: 'power3.out',
          delay: 0.2,
        });
      }
      if (leftCardRef.current) {
        gsap.from(leftCardRef.current, {
          x: -80, y: 30, rotation: -12, opacity: 0,
          duration: 1.3, ease: 'power3.out', delay: 0.4,
        });
      }
      if (rightCardRef.current) {
        gsap.from(rightCardRef.current, {
          x: 80, y: 30, rotation: 12, opacity: 0,
          duration: 1.3, ease: 'power3.out', delay: 0.5,
        });
      }
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDarkMode
          ? 'bg-[#141311] text-[#e8e4dc]'
          : 'bg-[#faf8f5] text-[#2c2b29]'
      }`}
    >
      {/* =====================================================
          HERO
      ====================================================== */}
      <section
        ref={heroRef}
        className="relative pt-6 sm:pt-8 pb-16 sm:pb-20 px-4 sm:px-6 overflow-hidden transition-colors duration-300"
      >
        <RomanticBackground />

        <div
          className={`absolute inset-0 opacity-70 pointer-events-none ${
            isDarkMode
              ? 'bg-radial from-[#1e1c18] via-[#141311] to-[#0c0c0b]'
              : 'bg-radial from-white/80 via-[#faf8f5] to-[#c8c0f5]'
          }`}
        />

        {/* Navigation */}
        <Reveal
          variant="fade"
          className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10"
        >
          <div className="flex items-center justify-between text-[11px] sm:text-xs font-sans-clean mb-6 sm:mb-10">
            <Link
              to="/"
              className={`inline-flex items-center gap-2 transition-colors ${
                isDarkMode
                  ? 'text-[#b5b0a5] hover:text-[#c8c0f5]'
                  : 'text-[#5a5750] hover:text-[#78876e]'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              Retour à l&apos;accueil
            </Link>

            <span className="flex items-center gap-2 text-right">
              <span className={isDarkMode ? 'text-[#b5b0a5]' : 'text-[#5a5750]'}>
                Partenaire
                <br />
                <strong className={isDarkMode ? 'text-[#c8c0f5]' : 'text-[#2c2b29]'}>
                  {PARTNER.name}
                </strong>
              </span>
              <span
                className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full border flex items-center justify-center shrink-0 ${
                  isDarkMode
                    ? 'border-[#c8c0f5] text-[#c8c0f5]'
                    : 'border-[#8b9a82] text-[#78876e]'
                }`}
              >
                <Palette className="w-4 h-4" />
              </span>
            </span>
          </div>
        </Reveal>

        {/* Hero principal */}
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          {/* Image gauche */}
          <div className="lg:col-span-3 flex justify-center lg:justify-start order-2 lg:order-1">
            <div
              ref={leftCardRef}
              className={`relative p-3 sm:p-4 pb-8 sm:pb-12 rounded-xs polaroid-shadow border transform -rotate-6 hover:rotate-0 transition-transform duration-500 max-w-[260px] sm:max-w-[300px] w-full ${
                isDarkMode
                  ? 'bg-[#1c1a17] border-[#332f28]'
                  : 'bg-white border-[#e8e4dc]'
              }`}
            >
              <div
                className={`relative aspect-[3/4] overflow-hidden ${
                  isDarkMode ? 'bg-[#282521]' : 'bg-[#e8e4dc]/40'
                }`}
              >
                <img
                  src={MAQUILLAGE_IMAGES.heroLeft}
                  alt={`${PARTNER.name} — Maquillage mariée`}
                  className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p
                className={`mt-3 text-center font-serif-main text-xs sm:text-sm italic ${
                  isDarkMode ? 'text-[#e8e4dc]' : 'text-[#5c6954]'
                }`}
              >
                « Teint frais, regard lumineux »
              </p>
            </div>
          </div>

          {/* Centre */}
          <div className="lg:col-span-6 text-center order-1 lg:order-2 my-4 sm:my-0">
            <p
              className={`text-[10px] sm:text-xs uppercase tracking-[0.25em] font-sans-clean mb-3 ${
                isDarkMode ? 'text-[#807b71]' : 'text-[#8a8780]'
              }`}
            >
              Beauté d'exception · Le Oui Parfait
            </p>

            <h1
              ref={titleRef}
              className={`font-serif-main text-3xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.1] font-normal tracking-tight break-words ${
                isDarkMode ? 'text-[#c8c0f5]' : 'text-[#2c2b29]'
              }`}
            >
              <span
                className={`font-script text-4xl sm:text-6xl lg:text-7xl px-1 font-normal inline-block text-[#f4a8bf]`}
              >
                {PARTNER.name.split(' ')[0]}
              </span>{' '}
              {PARTNER.name.split(' ').slice(1).join(' ')}
            </h1>

            <p
              className={`mt-4 text-lg sm:text-xl font-serif-main ${
                isDarkMode ? 'text-[#e8e4dc]' : 'text-[#2c2b29]'
              }`}
            >
              {PARTNER.subtitle}
            </p>

            <div
              className={`mt-6 sm:mt-8 space-y-4 text-sm sm:text-base lg:text-lg font-sans-clean max-w-xl mx-auto leading-relaxed ${
                isDarkMode ? 'text-[#b5b0a5]' : 'text-[#5a5750]'
              }`}
            >
              <p>
                Frais, lumineux, juste. Lisne maquille les mariées sans
                jamais les transformer : votre visage, votre style, votre
                éclat — en mieux.
              </p>
              <p
                className={`text-xs sm:text-sm uppercase tracking-widest ${
                  isDarkMode ? 'text-[#807b71]' : 'text-[#8a8780]'
                }`}
              >
                Teint frais · Regard lumineux · Longue tenue
              </p>
            </div>
          </div>

          {/* Image droite */}
          <div className="lg:col-span-3 flex justify-center lg:justify-end order-3">
            <div
              ref={rightCardRef}
              className={`relative p-3 sm:p-4 pb-8 sm:pb-12 rounded-xs polaroid-shadow border transform rotate-6 hover:rotate-0 transition-transform duration-500 max-w-[260px] sm:max-w-[300px] w-full ${
                isDarkMode
                  ? 'bg-[#1c1a17] border-[#332f28]'
                  : 'bg-white border-[#e8e4dc]'
              }`}
            >
              <div
                className={`relative aspect-[3/4] overflow-hidden ${
                  isDarkMode ? 'bg-[#282521]' : 'bg-[#e8e4dc]/40'
                }`}
              >
                <img
                  src={MAQUILLAGE_IMAGES.heroRight}
                  alt={`${PARTNER.name} — Réalisation mariage`}
                  className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p
                className={`mt-3 text-center font-serif-main text-xs sm:text-sm italic ${
                  isDarkMode ? 'text-[#e8e4dc]' : 'text-[#5c6954]'
                }`}
              >
                « Sublimer, jamais masquer »
              </p>
            </div>
          </div>
        </div>

        <BowDivider
          isDarkMode={isDarkMode}
          className="mt-10 sm:mt-14 relative z-10"
        />
      </section>

      {/* =====================================================
          01 — QUI EST-ELLE ?
      ====================================================== */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <Reveal variant="fade" className="mb-6 sm:mb-8">
          <div className="flex items-center gap-4 mb-2">
            <span
              className={`font-serif-main text-5xl sm:text-6xl ${
                isDarkMode ? 'text-[#332f28]' : 'text-[#e8e4dc]'
              }`}
            >
              01
            </span>
            <div>
              <p
                className={`text-[10px] sm:text-xs uppercase tracking-[0.25em] font-sans-clean ${
                  isDarkMode ? 'text-[#807b71]' : 'text-[#8a8780]'
                }`}
              >
                Qui est Lisne ?
              </p>
              <h2
                className={`font-serif-main text-2xl sm:text-3xl lg:text-4xl ${
                  isDarkMode ? 'text-[#c8c0f5]' : 'text-[#2c2b29]'
                }`}
              >
                L'œil d'une{' '}
                <span className="font-script text-3xl sm:text-4xl text-[#f4a8bf]">
                  artiste
                </span>
              </h2>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Texte — gauche */}
          <div
            className={`space-y-5 text-sm sm:text-base lg:text-lg font-sans-clean leading-relaxed ${
              isDarkMode ? 'text-[#e8e4dc]/90' : 'text-[#2c2b29]'
            }`}
          >
            <Reveal variant="up">
              <p>
                Passionnée par l'art du maquillage, <strong>{PARTNER.artist}</strong>{' '}
                met son savoir-faire au service de la beauté naturelle de chaque
                mariée. Son approche tient en une idée simple : révéler l'éclat
                du visage, jamais le transformer.
              </p>
            </Reveal>
            <Reveal variant="up" delay={80}>
              <p>
                Esthéticienne et spécialiste du maquillage de mariage, elle
                affectionne les teints frais, les regards lumineux et les
                finitions raffinées. Entre modernité et romantisme, chaque look
                est construit avec vous — pour raconter votre histoire.
              </p>
            </Reveal>
            <Reveal variant="up" delay={160}>
              <p
                className={`text-base sm:text-lg font-serif-main italic ${
                  isDarkMode ? 'text-[#c8c0f5]' : 'text-[#78876e]'
                }`}
              >
                À l'écoute et bienveillante, elle met chaque cliente en confiance
                pour qu'elle se sente mise en valeur et rayonnante le grand
                jour venu. Sublimer, jamais masquer.
              </p>
            </Reveal>

            {/* Liens rapides — Mariages.net, Instagram */}
            <Reveal variant="up" delay={240}>
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-4">
                <a
                  href={PARTNER.links.mariagesNet}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full border text-xs sm:text-sm font-sans-clean transition-all ${
                    isDarkMode
                      ? 'bg-[#1c1a17] border-[#332f28] text-[#e8e4dc] hover:border-[#c8c0f5]/50'
                      : 'bg-[#faf8f5] border-[#e8e4dc] text-[#2c2b29] hover:border-[#8b9a82]/50'
                  }`}
                >
                  <Globe className="w-4 h-4 text-[#f4a8bf]" />
                  Mariages.net
                </a>
                <a
                  href={PARTNER.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full border text-xs sm:text-sm font-sans-clean transition-all ${
                    isDarkMode
                      ? 'bg-[#1c1a17] border-[#332f28] text-[#e8e4dc] hover:border-[#c8c0f5]/50'
                      : 'bg-[#faf8f5] border-[#e8e4dc] text-[#2c2b29] hover:border-[#8b9a82]/50'
                  }`}
                >
                  <Instagram className="w-4 h-4 text-[#f4a8bf]" />
                  {PARTNER.links.instagramHandle}
                </a>
              </div>
            </Reveal>
          </div>

          {/* Image — droite */}
          <Reveal variant="up" delay={120} className="flex justify-center">
            <div
              className={`relative p-3 sm:p-4 pb-8 sm:pb-12 rounded-xs polaroid-shadow border transform rotate-3 hover:rotate-0 transition-transform duration-500 max-w-[320px] sm:max-w-[380px] w-full ${
                isDarkMode
                  ? 'bg-[#1c1a17] border-[#332f28]'
                  : 'bg-white border-[#e8e4dc]'
              }`}
            >
              <div
                className={`relative aspect-[3/4] overflow-hidden ${
                  isDarkMode ? 'bg-[#282521]' : 'bg-[#e8e4dc]/40'
                }`}
              >
                <img
                  src={MAQUILLAGE_IMAGES.portrait}
                  alt={`${PARTNER.artist} — Maquilleuse professionnelle`}
                  className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p
                className={`mt-3 text-center font-serif-main text-xs sm:text-sm italic ${
                  isDarkMode ? 'text-[#e8e4dc]' : 'text-[#5c6954]'
                }`}
              >
                « Révéler votre éclat »
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================
          02 — LES PRESTATIONS
      ====================================================== */}
      <section
        className={`relative z-10 py-16 sm:py-24 px-4 sm:px-6 ${
          isDarkMode ? 'bg-[#181714]' : 'bg-white/50'
        }`}
      >
        <div className="max-w-6xl mx-auto">
          <Reveal variant="fade" className="mb-10 sm:mb-14 text-center">
            <p
              className={`text-[10px] sm:text-xs uppercase tracking-[0.25em] font-sans-clean mb-3 ${
                isDarkMode ? 'text-[#807b71]' : 'text-[#8a8780]'
              }`}
            >
              Les prestations
            </p>
            <h2
              className={`font-serif-main text-2xl sm:text-3xl lg:text-4xl ${
                isDarkMode ? 'text-[#c8c0f5]' : 'text-[#2c2b29]'
              }`}
            >
              Une mise en beauté{' '}
              <span className="font-script text-3xl sm:text-4xl text-[#f4a8bf]">
                sur-mesure
              </span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {PRESTATIONS.map((p, i) => (
              <Reveal key={i} variant="up" delay={i * 80}>
                <div
                  className={`group flex flex-col sm:flex-row rounded-2xl border overflow-hidden h-full ${
                    isDarkMode
                      ? 'bg-[#1c1a17] border-[#332f28]'
                      : 'bg-[#faf8f5] border-[#e8e4dc]'
                  }`}
                >
                  <div className="relative sm:w-2/5 shrink-0 aspect-[4/3] sm:aspect-auto overflow-hidden">
                    <img
                      src={p.image}
                      alt={`${PARTNER.name} — ${p.title}`}
                      className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                    <span
                      className={`absolute top-3 left-3 w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md ${
                        isDarkMode
                          ? 'bg-[#141311]/70 text-[#c8c0f5]'
                          : 'bg-white/80 text-[#78876e]'
                      }`}
                    >
                      <p.icon className="w-4 h-4" />
                    </span>
                  </div>
                  <div className="p-6 sm:p-7 flex flex-col justify-center">
                    <span
                      className={`text-[10px] uppercase tracking-[0.25em] font-sans-clean mb-2 ${
                        isDarkMode ? 'text-[#807b71]' : 'text-[#8a8780]'
                      }`}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3
                      className={`font-serif-main text-lg sm:text-xl mb-2 ${
                        isDarkMode ? 'text-[#c8c0f5]' : 'text-[#78876e]'
                      }`}
                    >
                      {p.title}
                    </h3>
                    <p
                      className={`text-sm sm:text-base font-sans-clean leading-relaxed ${
                        isDarkMode ? 'text-[#b5b0a5]' : 'text-[#5a5750]'
                      }`}
                    >
                      {p.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          03 — LES STYLES
      ====================================================== */}
      <section className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <Reveal variant="fade" className="mb-10 sm:mb-14 text-center">
          <p
            className={`text-[10px] sm:text-xs uppercase tracking-[0.25em] font-sans-clean mb-3 ${
              isDarkMode ? 'text-[#807b71]' : 'text-[#8a8780]'
            }`}
          >
            Les styles
          </p>
          <h2
            className={`font-serif-main text-2xl sm:text-3xl lg:text-4xl ${
              isDarkMode ? 'text-[#c8c0f5]' : 'text-[#2c2b29]'
            }`}
          >
            Un look{' '}
            <span className="font-script text-3xl sm:text-4xl text-[#f4a8bf]">
              qui vous ressemble
            </span>
          </h2>
          <p
            className={`mt-4 text-sm sm:text-base font-sans-clean max-w-2xl mx-auto ${
              isDarkMode ? 'text-[#b5b0a5]' : 'text-[#5a5750]'
            }`}
          >
            Du naturel lumineux au glamour assumé, chaque style est adapté à
            votre visage, votre tenue et l'ambiance de votre journée.
          </p>
        </Reveal>

        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {STYLES.map((style, i) => (
            <Reveal key={i} variant="up" delay={i * 30}>
              <span
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full border text-sm font-sans-clean transition-all ${
                  isDarkMode
                    ? 'bg-[#1c1a17] border-[#332f28] text-[#e8e4dc] hover:border-[#f4a8bf]/50'
                    : 'bg-[#faf8f5] border-[#e8e4dc] text-[#2c2b29] hover:border-[#f4a8bf]/50'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-[#f4a8bf]" />
                {style}
              </span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* =====================================================
          04 — RÉALISATIONS
      ====================================================== */}
      <section
        className={`relative z-10 py-16 sm:py-24 px-4 sm:px-6 ${
          isDarkMode ? 'bg-[#181714]' : 'bg-white/50'
        }`}
      >
        <div className="max-w-6xl mx-auto">
          <Reveal variant="fade" className="mb-10 sm:mb-14 text-center">
            <p
              className={`text-[10px] sm:text-xs uppercase tracking-[0.25em] font-sans-clean mb-3 ${
                isDarkMode ? 'text-[#807b71]' : 'text-[#8a8780]'
              }`}
            >
              Réalisations
            </p>
            <h2
              className={`font-serif-main text-2xl sm:text-3xl lg:text-4xl ${
                isDarkMode ? 'text-[#c8c0f5]' : 'text-[#2c2b29]'
              }`}
            >
              Ses{' '}
              <span className="font-script text-3xl sm:text-4xl text-[#f4a8bf]">
                plus beaux looks
              </span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {LOOKS_IMAGES.map((src, i) => (
              <Reveal key={i} variant="up" delay={i * 40}>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(i)}
                  className={`relative aspect-square rounded-xl border overflow-hidden group block w-full cursor-zoom-in ${
                    isDarkMode
                      ? 'bg-[#1c1a17] border-[#332f28]'
                      : 'bg-[#faf8f5] border-[#e8e4dc]'
                  }`}
                >
                  <img
                    src={src}
                    alt={`Réalisation ${PARTNER.name} ${i + 1}`}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center animate-fade-in"
          onClick={closeLightbox}
        >
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); prevPhoto(); }}
            className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 text-[#e8e4dc] hover:bg-[#f4a8bf] hover:text-white flex items-center justify-center transition-colors z-10"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          <img
            src={LOOKS_IMAGES[lightboxIndex]}
            alt={`Réalisation ${PARTNER.name} ${lightboxIndex + 1}`}
            className="max-h-[90vh] max-w-[90vw] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
            referrerPolicy="no-referrer"
          />

          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); nextPhoto(); }}
            className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 text-[#e8e4dc] hover:bg-[#f4a8bf] hover:text-white flex items-center justify-center transition-colors z-10"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          <button
            type="button"
            onClick={closeLightbox}
            className="absolute top-4 right-4 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 text-[#e8e4dc] hover:bg-[#f4a8bf] hover:text-white flex items-center justify-center transition-colors z-10"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          <p className="absolute bottom-4 left-0 right-0 text-center text-[#e8e4dc]/70 text-sm font-sans-clean z-10">
            {lightboxIndex + 1} / {LOOKS_IMAGES.length}
          </p>
        </div>
      )}

      <FooterBanner
        isDarkMode={isDarkMode}
        onOpenContact={onOpenContact}
      />
      <FloatingPartnerMenu isDarkMode={isDarkMode} />
    </div>
  );
};
