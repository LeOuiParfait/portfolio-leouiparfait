import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Palette,
  Sparkles,
  Instagram,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import gsap from 'gsap';

import { RomanticBackground } from '../components/RomanticBackground';
import { Reveal } from '../components/Reveal';
import { FooterBanner } from '../components/FooterBanner';
import { FloatingPartnerMenu } from '../components/FloatingPartnerMenu';

const PARTNER = {
  name: 'Lisne & Fatou',
  subtitle: 'Makeup & Hair Artists',
  links: {
    instagram: 'https://www.instagram.com/sublimebylisne',
    instagramHandle: '@sublimebylisne',
  },
};

const IMG_DIR = '/images maquillages mariages';
const LF = `${IMG_DIR}/lisne-fatou`;

const HERO_IMAGES = {
  arch: `${LF}/i037.jpg`,
  polLeft: `${LF}/i003.jpg`,
  polRight: `${LF}/i028.jpg`,
};

const DUO = [
  {
    name: 'Lisne',
    role: 'Maquillage & coiffure',
    text: 'Une mise en beauté soignée, qui met en valeur vos traits et respecte votre style. Tout commence par l’écoute : ce que vous aimez, ce qui vous met à l’aise et comment vous voulez vous sentir le jour J.',
    chips: ['Mariages', 'Shootings', 'Événements'],
    image: `${LF}/i002.jpg`,
  },
  {
    name: 'Fatou',
    role: 'Coiffure · Maquillage · Conseil en image',
    text: 'Depuis plus de 10 ans, elle accompagne les futures mariées pour qu’elles se sentent belles, sereines et pleinement elles-mêmes : une coiffure et un maquillage en harmonie avec la robe, le style et l’ambiance.',
    chips: ['Coloration', 'Extensions', 'Formatrice'],
    image: `${LF}/i026.jpg`,
  },
];

const VALEURS = [
  {
    title: 'Écoute et attention',
    description:
      'Chaque mariée est unique : on prend le temps de comprendre vos envies, votre style et votre personnalité.',
  },
  {
    title: 'Personnalisation sur mesure',
    description:
      'Du plus naturel au plus sophistiqué, chaque détail s’harmonise avec votre robe, votre univers et votre morphologie.',
  },
  {
    title: 'Qualité et professionnalisme',
    description:
      'Préparation de la peau, choix des produits et des techniques pour un résultat soigné, durable et élégant.',
  },
  {
    title: 'Bienveillance et confiance',
    description:
      'Une préparation agréable et sereine, accompagnée avec douceur et bonne humeur.',
  },
];

const VALEURS_IMAGES = [`${LF}/i003.jpg`, `${LF}/i004.jpg`];

const METHOD_STEPS = [
  {
    title: 'Échange',
    description:
      'Nous discutons de vos envies, de votre style et du déroulement de la journée.',
  },
  {
    title: 'Essai',
    description:
      'Un essai maquillage et coiffure pour trouver le look parfait et faire les ajustements nécessaires.',
  },
  {
    title: 'Préparation',
    description:
      'Analyse de votre peau et conseils personnalisés pour une tenue optimale.',
  },
  {
    title: 'Le jour J',
    description:
      'On s’occupe de votre mise en beauté pour que vous soyez sereine et rayonnante du début à la fin.',
  },
];

const COIFFURES = [
  {
    name: 'Semi-lâchée',
    description: 'Ondulations, attache et perles',
    image: `${LF}/i005.jpg`,
  },
  {
    name: 'Chignon haut',
    description: 'Volume aérien et mèches souples',
    image: `${LF}/i006.jpg`,
  },
  {
    name: 'Chignon banane',
    description: 'Ligne classique et bijou de tête',
    image: `${LF}/i007.jpg`,
  },
  {
    name: 'Ondulations hollywoodiennes',
    description: 'Mouvement rétro souple et barrette',
    image: `${LF}/i008.jpg`,
  },
];

const MAKEUP_GALLERY = [
  `${LF}/i009.jpg`,
  `${LF}/i010.jpg`,
  `${LF}/i011.jpg`,
  `${LF}/i012.jpg`,
  `${LF}/i013.jpg`,
  `${LF}/i014.jpg`,
  `${LF}/i015.jpg`,
  `${LF}/i016.jpg`,
];

const INVITEES = [
  { name: 'Pêche', dot: '#e9a98a', image: `${LF}/i017.jpg` },
  { name: 'Champagne', dot: '#e6d2ae', image: `${LF}/i018.jpg` },
  { name: 'Bronze', dot: '#b57a4c', image: `${LF}/i019.jpg` },
  { name: 'Taupe & baie', dot: '#8a5a6a', image: `${LF}/i020.jpg` },
];

const MAKEUP_OFFERS = [
  {
    label: 'Natural Bridal',
    name: 'Éclat naturel',
    kicker: 'Frais et lumineux',
    image: `${LF}/i021.jpg`,
  },
  {
    label: 'Soft Glam Bridal',
    name: 'Élégance subtile',
    kicker: 'Douceur et sophistication',
    image: `${LF}/i022.jpg`,
  },
  {
    label: 'Full Glam Bridal',
    name: 'Glamour absolu',
    kicker: 'Rendu intense et structuré',
    image: `${LF}/i023.jpg`,
  },
];

const GLOSS_IMAGES = [
  { name: 'Rose satiné', image: `${LF}/i024.jpg` },
  { name: 'Champagne sculpté', image: `${LF}/i025.jpg` },
];

const FATOU_POINTS = [
  {
    title: 'Diplômée & conseillère en image',
    description:
      'Une coiffure et un maquillage en harmonie avec la robe, le style et l’ambiance du mariage.',
  },
  {
    title: 'Coloration & extensions',
    description:
      'Une chevelure lumineuse, du volume et de la longueur pour la coiffure dont vous rêvez.',
  },
  {
    title: 'Formatrice certifiée',
    description:
      'Je transmets mon savoir-faire à de futures professionnelles de la beauté.',
  },
];

const BOOK_TOP = [`${LF}/i027.jpg`, `${LF}/i028.jpg`, `${LF}/i029.jpg`];
const BOOK_ROW = [`${LF}/i030.jpg`, `${LF}/i031.jpg`, `${LF}/i032.jpg`, `${LF}/i033.jpg`];
const BOOK_IMAGES = [...BOOK_TOP, ...BOOK_ROW];

const BEFORE_AFTER = [
  {
    title: 'Longueurs & éclaircissement doux',
    before: `${LF}/b34.jpg`,
    after: `${LF}/a34.jpg`,
  },
  {
    title: 'Blond platine',
    before: `${LF}/b35.jpg`,
    after: `${LF}/a35.jpg`,
  },
  {
    title: 'Blond polaire',
    before: `${LF}/b36.jpg`,
    after: `${LF}/a36.jpg`,
  },
];

const MARQUEE_ITEMS = ['Mariages', 'Événements', 'Shootings'];

interface MaquillagePageProps {
  isDarkMode?: boolean;
  onOpenContact: () => void;
}

interface LightboxState {
  images: string[];
  index: number;
}

const BeforeAfterSlider: React.FC<{
  before: string;
  after: string;
  title: string;
}> = ({ before, after, title }) => {
  const [pos, setPos] = useState(50);
  return (
    <figure className="m-0">
      <div
        className="relative aspect-[3/4] rounded-2xl overflow-hidden select-none"
        style={{ touchAction: 'pan-y' }}
      >
        <img
          src={before}
          alt={`${title} — avant`}
          className="absolute inset-0 w-full h-full object-cover object-top"
          loading="lazy"
          referrerPolicy="no-referrer"
          draggable={false}
        />
        <img
          src={after}
          alt={`${title} — après`}
          className="absolute inset-0 w-full h-full object-cover object-top"
          style={{ clipPath: `inset(0 0 0 ${pos}%)` }}
          loading="lazy"
          referrerPolicy="no-referrer"
          draggable={false}
        />
        <span
          aria-hidden="true"
          className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.4)] z-[3]"
          style={{ left: `${pos}%` }}
        />
        <span
          aria-hidden="true"
          className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white text-[#2c2b29] grid place-items-center text-sm tracking-widest shadow-lg z-[3] pointer-events-none"
          style={{ left: `${pos}%` }}
        >
          ‹&thinsp;›
        </span>
        <span className="absolute top-3.5 left-3.5 z-[2] bg-white/90 text-[#2c2b29] text-[10px] font-semibold font-sans-clean tracking-[0.25em] px-3 py-1.5 rounded-full">
          AVANT
        </span>
        <span className="absolute top-3.5 right-3.5 z-[2] bg-white/90 text-[#2c2b29] text-[10px] font-semibold font-sans-clean tracking-[0.25em] px-3 py-1.5 rounded-full">
          APRÈS
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          aria-label={`Comparer avant et après — ${title}`}
          onChange={(e) => setPos(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 z-[4] cursor-ew-resize m-0"
        />
      </div>
      <figcaption className="mt-3.5 text-center font-serif-main italic text-xl sm:text-2xl text-current">
        {title}
      </figcaption>
    </figure>
  );
};

export const MaquillagePage: React.FC<MaquillagePageProps> = ({
  isDarkMode = true,
  onOpenContact,
}) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const closeLightbox = useCallback(() => setLightbox(null), []);
  const nextPhoto = useCallback(
    () =>
      setLightbox((p) =>
        p === null ? null : { ...p, index: (p.index + 1) % p.images.length }
      ),
    []
  );
  const prevPhoto = useCallback(
    () =>
      setLightbox((p) =>
        p === null
          ? null
          : {
              ...p,
              index: (p.index - 1 + p.images.length) % p.images.length,
            }
      ),
    []
  );

  useEffect(() => {
    if (lightbox === null) return;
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
  }, [lightbox, closeLightbox, nextPhoto, prevPhoto]);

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
          x: -60,
          y: 30,
          rotation: -12,
          opacity: 0,
          duration: 1.3,
          ease: 'power3.out',
          delay: 0.4,
        });
      }
      if (rightCardRef.current) {
        gsap.from(rightCardRef.current, {
          x: 60,
          y: -30,
          rotation: 10,
          opacity: 0,
          duration: 1.3,
          ease: 'power3.out',
          delay: 0.5,
        });
      }
    }, heroRef);
    return () => ctx.revert();
  }, []);

  const cardBg = isDarkMode
    ? 'bg-[#1c1a17] border-[#332f28]'
    : 'bg-white border-[#e8e4dc]';
  const mutedText = isDarkMode ? 'text-[#b5b0a5]' : 'text-[#5a5750]';
  const softText = isDarkMode ? 'text-[#807b71]' : 'text-[#8a8780]';
  const accentText = isDarkMode ? 'text-[#c8c0f5]' : 'text-[#78876e]';
  const accentLine = isDarkMode
    ? 'border-[#c8c0f5]/35'
    : 'border-[#78876e]/40';
  const headingText = isDarkMode ? 'text-[#c8c0f5]' : 'text-[#2c2b29]';
  const bodyText = isDarkMode ? 'text-[#e8e4dc]' : 'text-[#2c2b29]';
  const eyebrowCls = `text-[10px] sm:text-xs uppercase tracking-[0.25em] font-sans-clean ${softText}`;
  const altBg = isDarkMode ? 'bg-[#181714]' : 'bg-white/50';
  const darkBand = 'bg-[#2c2b29] text-[#faf8f5]';

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDarkMode
          ? 'bg-[#141311] text-[#e8e4dc]'
          : 'bg-[#faf8f5] text-[#2c2b29]'
      }`}
    >
      <style>{`@keyframes lf-marquee{to{transform:translateX(-50%)}}`}</style>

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
          <div className="flex items-center justify-between text-[11px] sm:text-xs font-sans-clean mb-8 sm:mb-12">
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
              <span className={mutedText}>
                Partenaires
                <br />
                <strong className={headingText}>{PARTNER.name}</strong>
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
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center relative z-10">
          {/* Texte */}
          <div className="text-center lg:text-left order-1">
            <p className={`${eyebrowCls} mb-3`}>
              Portfolio · Bridal Collection 2027
            </p>

            <h1
              ref={titleRef}
              className={`font-serif-main text-5xl sm:text-7xl lg:text-8xl leading-[1.02] font-normal tracking-tight break-words ${headingText}`}
            >
              Lisne
              <br />
              <span className="font-script text-4xl sm:text-6xl lg:text-7xl px-1 font-normal inline-block text-[#f4a8bf]">
                &
              </span>
              Fatou
            </h1>

            <p
              className={`mt-5 text-[11px] sm:text-xs uppercase tracking-[0.4em] font-sans-clean ${mutedText}`}
            >
              {PARTNER.subtitle}
            </p>

            <p
              className={`mt-6 font-serif-main italic text-lg sm:text-xl max-w-md mx-auto lg:mx-0 ${mutedText}`}
            >
              « Une beauté qui vous ressemble, pour un jour qui ne ressemble à
              aucun autre. »
            </p>

            {/* CTA */}
            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <a
                href="#offres"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-[11px] sm:text-xs uppercase tracking-[0.15em] font-sans-clean bg-[#f4a8bf] text-white hover:bg-[#ee93b0] transition-all active:scale-95 shadow-lg shadow-[#f4a8bf]/30"
              >
                <Sparkles className="w-4 h-4" />
                Découvrir les offres
              </a>
              <button
                type="button"
                onClick={onOpenContact}
                className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-[11px] sm:text-xs uppercase tracking-[0.15em] font-sans-clean border transition-all active:scale-95 ${
                  isDarkMode
                    ? 'border-[#e8e4dc]/40 text-[#e8e4dc] hover:border-[#f4a8bf] hover:text-[#f4a8bf]'
                    : 'border-[#2c2b29]/40 text-[#2c2b29] hover:border-[#f4a8bf] hover:text-[#f4a8bf]'
                }`}
              >
                Demander leur disponibilité
              </button>
            </div>
          </div>

          {/* Visuel : arche + polaroids + sceau */}
          <div className="relative max-w-[400px] sm:max-w-[460px] w-full mx-auto lg:mx-0 lg:justify-self-end order-2">
            <div
              className={`relative aspect-[3/4.3] rounded-t-full rounded-b-3xl overflow-hidden border-[6px] polaroid-shadow ${
                isDarkMode ? 'border-[#1c1a17] bg-[#282521]' : 'border-white bg-[#f6e9dd]'
              }`}
            >
              <img
                src={HERO_IMAGES.arch}
                alt="Mariée maquillée par Lisne"
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Polaroid gauche */}
            <div
              ref={leftCardRef}
              className={`absolute -left-6 sm:-left-14 bottom-[8%] w-[42%] p-2 pb-6 rounded-xs polaroid-shadow border -rotate-[8deg] hover:rotate-0 transition-transform duration-500 ${cardBg}`}
            >
              <div
                className={`relative aspect-[3/4] overflow-hidden ${
                  isDarkMode ? 'bg-[#282521]' : 'bg-[#e8e4dc]/40'
                }`}
              >
                <img
                  src={HERO_IMAGES.polLeft}
                  alt="Teint frais, regard lumineux"
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p
                className={`mt-2 text-center font-serif-main italic text-[11px] sm:text-xs ${
                  isDarkMode ? 'text-[#e8e4dc]' : 'text-[#5c6954]'
                }`}
              >
                Teint frais, regard lumineux
              </p>
            </div>

            {/* Polaroid droite */}
            <div
              ref={rightCardRef}
              className={`absolute -right-5 sm:-right-12 top-[6%] w-[42%] p-2 pb-6 rounded-xs polaroid-shadow border rotate-[7deg] hover:rotate-0 transition-transform duration-500 ${cardBg}`}
            >
              <div
                className={`relative aspect-[3/4] overflow-hidden ${
                  isDarkMode ? 'bg-[#282521]' : 'bg-[#e8e4dc]/40'
                }`}
              >
                <img
                  src={HERO_IMAGES.polRight}
                  alt="Sublimer, jamais masquer"
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p
                className={`mt-2 text-center font-serif-main italic text-[11px] sm:text-xs ${
                  isDarkMode ? 'text-[#e8e4dc]' : 'text-[#5c6954]'
                }`}
              >
                Sublimer, jamais masquer
              </p>
            </div>

            {/* Sceau */}
            <div className="absolute right-[4%] -bottom-4 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#f4a8bf] text-white grid place-items-center text-center -rotate-12 shadow-xl">
              <span className="text-[9px] sm:text-[10px] font-semibold font-sans-clean uppercase tracking-[0.25em] leading-relaxed">
                Bridal
                <b className="block font-serif-main text-2xl sm:text-3xl font-medium tracking-normal">
                  2027
                </b>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          BANDEAU DÉFILANT
      ====================================================== */}
      <div className={`${darkBand} overflow-hidden whitespace-nowrap py-4 relative z-10`}>
        <div
          className="inline-block font-serif-main italic text-2xl sm:text-3xl"
          style={{ animation: 'lf-marquee 28s linear infinite' }}
        >
          {[0, 1].map((dup) => (
            <span key={dup} aria-hidden={dup === 1}>
              {Array.from({ length: 4 }).flatMap((_, r) =>
                MARQUEE_ITEMS.map((item) => (
                  <span key={`${r}-${item}`} className="px-6">
                    {item}
                    <span className="text-[#f4a8bf] pl-12 text-sm align-middle">
                      ✦
                    </span>
                  </span>
                ))
              )}
            </span>
          ))}
        </div>
      </div>

      {/* =====================================================
          01 — LE DUO
      ====================================================== */}
      <section id="duo" className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 scroll-mt-8">
        <Reveal variant="fade" className="mb-12 sm:mb-16 text-center">
          <p className={`${eyebrowCls} mb-3`}>Maquillage & coiffure</p>
          <h2
            className={`font-serif-main text-2xl sm:text-3xl lg:text-4xl ${headingText}`}
          >
            Deux artistes,{' '}
            <span className="font-script text-3xl sm:text-4xl text-[#f4a8bf]">
              une signature
            </span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          {DUO.map((artist, i) => (
            <Reveal
              key={artist.name}
              variant="up"
              delay={i * 120}
            >
              <article className="text-center">
                <div
                  className={`relative aspect-[3/4] max-w-[380px] mx-auto mb-7 rounded-t-full rounded-b-2xl overflow-hidden group ${cardBg} border`}
                >
                  <img
                    src={artist.image}
                    alt={`${artist.name} — ${artist.role}`}
                    className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-1000"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3
                  className={`font-serif-main text-5xl sm:text-6xl lg:text-7xl ${headingText}`}
                >
                  {artist.name}
                </h3>
                <p
                  className={`mt-2 text-[10px] sm:text-[11px] uppercase tracking-[0.3em] font-sans-clean ${softText}`}
                >
                  {artist.role}
                </p>
                <p
                  className={`mt-4 text-sm sm:text-base font-sans-clean leading-relaxed max-w-[430px] mx-auto ${mutedText}`}
                >
                  {artist.text}
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                  {artist.chips.map((chip) => (
                    <span
                      key={chip}
                      className={`text-[10px] uppercase tracking-[0.14em] font-sans-clean px-3.5 py-1.5 rounded-full border ${
                        isDarkMode
                          ? 'bg-[#1c1a17] border-[#332f28] text-[#b5b0a5]'
                          : 'bg-white border-[#e8e4dc] text-[#5a5750]'
                      }`}
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Le plus beau compliment */}
        <Reveal variant="fade" delay={160}>
          <div
            className={`mt-16 sm:mt-20 max-w-3xl mx-auto text-center border-t border-b ${accentLine} py-8 sm:py-10 px-4`}
          >
            <p className={`${eyebrowCls} mb-2`}>Le plus beau compliment</p>
            <p
              className={`font-serif-main italic text-3xl sm:text-4xl lg:text-5xl leading-tight ${
                isDarkMode ? 'text-[#e8e4dc]' : 'text-[#2c2b29]'
              }`}
            >
              Vous entendre dire, dans le miroir :{' '}
              <em className="text-[#f4a8bf] not-italic italic">
                « C’est tout à fait moi. »
              </em>
            </p>
          </div>
        </Reveal>
      </section>

      {/* =====================================================
          02 — NOS VALEURS
      ====================================================== */}
      <section className={`relative z-10 py-16 sm:py-24 px-4 sm:px-6 ${altBg}`}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-20 items-center">
          {/* Liste */}
          <div>
            <Reveal variant="fade" className="mb-8">
              <p className={`${eyebrowCls} mb-3`}>
                Au cœur de chaque prestation
              </p>
              <h2
                className={`font-serif-main text-2xl sm:text-3xl lg:text-4xl ${headingText}`}
              >
                Nos{' '}
                <span className="font-script text-3xl sm:text-4xl text-[#f4a8bf]">
                  valeurs
                </span>
              </h2>
            </Reveal>

            <div className={`border-t ${accentLine}`}>
              {VALEURS.map((v, i) => (
                <Reveal key={v.title} variant="up" delay={i * 80}>
                  <div
                    className={`grid grid-cols-[54px_1fr] gap-3 py-5 sm:py-6 border-b ${accentLine}`}
                  >
                    <b
                      className={`font-serif-main font-medium text-3xl ${accentText}`}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </b>
                    <div>
                      <h3
                        className={`font-serif-main text-xl sm:text-2xl ${bodyText}`}
                      >
                        {v.title}
                      </h3>
                      <p
                        className={`mt-1 text-sm font-sans-clean leading-relaxed ${mutedText}`}
                      >
                        {v.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Images */}
          <Reveal variant="up" delay={120}>
            <div className="grid grid-cols-2 gap-3.5">
              <div
                className={`aspect-[3/4.4] rounded-t-full rounded-b-2xl overflow-hidden border ${cardBg}`}
              >
                <img
                  src={VALEURS_IMAGES[0]}
                  alt="Mariée avec voile"
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div
                className={`aspect-[3/4.4] rounded-b-full rounded-t-2xl overflow-hidden border mt-10 ${cardBg}`}
              >
                <img
                  src={VALEURS_IMAGES[1]}
                  alt="Ondulations blondes"
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================
          03 — NOTRE MÉTHODE
      ====================================================== */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <Reveal variant="fade" className="mb-10 sm:mb-14 text-center">
          <p className={`${eyebrowCls} mb-3`}>
            Une expérience beauté personnalisée
          </p>
          <h2
            className={`font-serif-main text-2xl sm:text-3xl lg:text-4xl ${headingText}`}
          >
            Notre{' '}
            <span className="font-script text-3xl sm:text-4xl text-[#f4a8bf]">
              méthode
            </span>
          </h2>
        </Reveal>

        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6">
          {/* Connecteur pointillé — desktop */}
          <span
            aria-hidden="true"
            className="hidden lg:block absolute top-[56px] left-[10%] right-[10%] border-t border-dashed border-[#f4a8bf]/50"
          />
          {METHOD_STEPS.map((step, i) => (
            <Reveal
              key={step.title}
              variant="up"
              delay={i * 100}
              className="relative text-center max-w-[260px] mx-auto w-full"
            >
              <span
                aria-hidden="true"
                className="block font-serif-main italic text-[92px] sm:text-[110px] leading-none text-transparent"
                style={{ WebkitTextStroke: '1px #f4a8bf' }}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3
                className={`-mt-5 text-xs sm:text-sm uppercase tracking-[0.28em] font-sans-clean font-semibold ${
                  isDarkMode ? 'text-[#e8e4dc]' : 'text-[#2c2b29]'
                }`}
              >
                {step.title}
              </h3>
              <p
                className={`mt-2.5 text-sm font-sans-clean leading-relaxed ${mutedText}`}
              >
                {step.description}
              </p>
            </Reveal>
          ))}
        </div>

        <Reveal variant="fade" delay={200}>
          <p className="mt-12 text-center font-script text-3xl sm:text-4xl text-[#f4a8bf]">
            Un accompagnement bienveillant à chaque étape
          </p>
        </Reveal>
      </section>

      {/* =====================================================
          04 — COIFFURES DE MARIÉE
      ====================================================== */}
      <section
        id="coiffure"
        className={`relative z-10 py-16 sm:py-24 px-4 sm:px-6 scroll-mt-8 ${altBg}`}
      >
        <div className="max-w-6xl mx-auto">
          <Reveal variant="fade" className="mb-10 sm:mb-14 text-center">
            <p className={`${eyebrowCls} mb-3`}>Coiffure</p>
            <h2
              className={`font-serif-main text-2xl sm:text-3xl lg:text-4xl ${headingText}`}
            >
              Coiffures de{' '}
              <span className="font-script text-3xl sm:text-4xl text-[#f4a8bf]">
                mariée
              </span>
            </h2>
            <p
              className={`mt-4 text-sm sm:text-base font-sans-clean max-w-2xl mx-auto ${mutedText}`}
            >
              Quatre lignes intemporelles, de la plus romantique à la plus
              structurée.
            </p>
          </Reveal>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {COIFFURES.map((c, i) => (
              <Reveal
                key={c.name}
                variant="up"
                delay={i * 70}
                className={i % 2 === 1 ? 'lg:mt-11' : ''}
              >
                <figure className="m-0 group">
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox({
                        images: COIFFURES.map((x) => x.image),
                        index: i,
                      })
                    }
                    className={`relative aspect-[3/5] rounded-2xl border overflow-hidden block w-full cursor-zoom-in transition-all duration-500 group-hover:-translate-y-2.5 group-hover:shadow-[0_30px_50px_-26px_rgba(60,35,25,0.55)] ${cardBg}`}
                  >
                    <img
                      src={c.image}
                      alt={`Coiffure ${c.name}`}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                  </button>
                  <figcaption>
                    <h3
                      className={`mt-4 text-xs sm:text-sm uppercase tracking-[0.18em] font-sans-clean font-semibold ${
                        isDarkMode ? 'text-[#e8e4dc]' : 'text-[#2c2b29]'
                      }`}
                    >
                      {c.name}
                    </h3>
                    <p
                      className={`mt-1 text-[13px] font-sans-clean ${mutedText}`}
                    >
                      {c.description}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          05 — GALERIE MAQUILLAGE
      ====================================================== */}
      <section
        id="makeup"
        className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 scroll-mt-8"
      >
        <Reveal variant="fade" className="mb-10 sm:mb-14 text-center">
          <p className={`${eyebrowCls} mb-3`}>Maquillage · Séries 1 & 2</p>
          <h2
            className={`font-serif-main text-2xl sm:text-3xl lg:text-4xl ${headingText}`}
          >
            Chaque visage,{' '}
            <span className="font-script text-3xl sm:text-4xl text-[#f4a8bf]">
              son éclat
            </span>
          </h2>
          <p
            className={`mt-4 text-sm sm:text-base font-sans-clean max-w-2xl mx-auto ${mutedText}`}
          >
            Une mise en beauté soignée, qui met en valeur vos traits et
            respecte votre style.
          </p>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:pb-8">
          {MAKEUP_GALLERY.map((src, i) => (
            <Reveal
              key={src}
              variant="up"
              delay={i * 50}
              className={i % 4 === 1 || i % 4 === 3 ? 'lg:translate-y-8' : ''}
            >
              <button
                type="button"
                onClick={() =>
                  setLightbox({ images: MAKEUP_GALLERY, index: i })
                }
                className={`relative aspect-[3/4] rounded-2xl border overflow-hidden group block w-full cursor-zoom-in ${cardBg}`}
              >
                <img
                  src={src}
                  alt={`Réalisation maquillage ${i + 1}`}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3 bottom-3 w-8 h-8 rounded-full bg-white text-[#2c2b29] grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  +
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* =====================================================
          06 — LES INVITÉES
      ====================================================== */}
      <section className={`relative z-10 py-16 sm:py-24 px-4 sm:px-6 ${altBg}`}>
        <div className="max-w-6xl mx-auto">
          <Reveal variant="fade" className="mb-10 sm:mb-14 text-center">
            <p className={`${eyebrowCls} mb-3`}>Maquillage</p>
            <h2
              className={`font-serif-main text-2xl sm:text-3xl lg:text-4xl ${headingText}`}
            >
              Les{' '}
              <span className="font-script text-3xl sm:text-4xl text-[#f4a8bf]">
                invitées
              </span>
            </h2>
            <p
              className={`mt-4 text-sm sm:text-base font-sans-clean max-w-2xl mx-auto ${mutedText}`}
            >
              Quatre palettes pensées pour s’accorder à la tenue et à la
              carnation.
            </p>
          </Reveal>

          <div className="grid grid-cols-2 gap-2.5 lg:flex lg:gap-3">
            {INVITEES.map((p, i) => (
              <Reveal
                key={p.name}
                variant="up"
                delay={i * 70}
                className="lg:flex-1 lg:hover:flex-[2.6] lg:focus-within:flex-[2.6] transition-all duration-700"
              >
                <div
                  tabIndex={0}
                  className="relative h-[300px] lg:h-[500px] rounded-2xl overflow-hidden text-white group"
                >
                  <img
                    src={p.image}
                    alt={`Palette ${p.name}`}
                    className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#2c2b29]/80 via-[#2c2b29]/10 to-transparent"
                  />
                  <div className="absolute left-4 bottom-4 z-[2]">
                    <small className="block text-[11px] tracking-[0.2em] font-sans-clean opacity-80">
                      {String(i + 1).padStart(2, '0')}
                    </small>
                    <h3 className="font-serif-main text-2xl sm:text-3xl">
                      {p.name}
                      <i
                        className="inline-block w-3 h-3 rounded-full ml-2 border border-white not-italic"
                        style={{ background: p.dot }}
                      />
                    </h3>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          07 — OFFRES MARIÉE
      ====================================================== */}
      <section
        id="offres"
        className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 scroll-mt-8"
      >
        <Reveal variant="fade" className="mb-10 sm:mb-14 text-center">
          <p className={`${eyebrowCls} mb-3`}>Mes offres mariée</p>
          <h2
            className={`font-serif-main text-2xl sm:text-3xl lg:text-4xl ${headingText}`}
          >
            Maquillage{' '}
            <span className="font-script text-3xl sm:text-4xl text-[#f4a8bf]">
              mariée
            </span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {MAKEUP_OFFERS.map((offer, i) => (
            <Reveal key={offer.label} variant="up" delay={i * 80}>
              <article
                className={`rounded-3xl border overflow-hidden h-full transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_50px_-30px_rgba(60,35,25,0.5)] ${cardBg}`}
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={offer.image}
                    alt={offer.label}
                    className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-6">
                  <small
                    className={`block text-[10px] uppercase tracking-[0.3em] font-sans-clean ${softText}`}
                  >
                    {offer.label}
                  </small>
                  <h3
                    className={`font-serif-main text-2xl sm:text-3xl mt-1 ${
                      isDarkMode ? 'text-[#e8e4dc]' : 'text-[#2c2b29]'
                    }`}
                  >
                    {offer.name}
                  </h3>
                  <span className="block font-script text-3xl text-[#f4a8bf] leading-tight mt-1">
                    {offer.kicker}
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Bridal gloss */}
        <Reveal variant="up" delay={120}>
          <div
            className={`mt-14 rounded-3xl px-6 sm:px-12 py-8 sm:py-12 grid grid-cols-1 md:grid-cols-[0.8fr_1.2fr] gap-8 items-center ${
              isDarkMode ? 'bg-[#24211d]' : 'bg-[#f6e9dd]'
            }`}
          >
            <div>
              <p className={`${eyebrowCls} mb-2`}>Inspirations</p>
              <h3
                className={`font-serif-main text-3xl sm:text-4xl ${
                  isDarkMode ? 'text-[#e8e4dc]' : 'text-[#2c2b29]'
                }`}
              >
                Bridal{' '}
                <span className="font-script text-4xl text-[#f4a8bf]">
                  gloss
                </span>
              </h3>
              <p
                className={`mt-3 mb-6 text-sm sm:text-base font-sans-clean ${mutedText}`}
              >
                Des finitions satinées et sculptées pour sublimer le regard et
                le teint.
              </p>
              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-[11px] sm:text-xs uppercase tracking-[0.15em] font-sans-clean bg-[#f4a8bf] text-white hover:bg-[#ee93b0] transition-all active:scale-95 shadow-lg shadow-[#f4a8bf]/30"
              >
                Demander leur disponibilité
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3.5">
              {GLOSS_IMAGES.map((g) => (
                <div key={g.name}>
                  <div
                    className={`aspect-[3/4.4] rounded-2xl overflow-hidden border ${cardBg}`}
                  >
                    <img
                      src={g.image}
                      alt={g.name}
                      className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <p
                    className={`mt-2 font-serif-main italic text-lg sm:text-xl ${accentText}`}
                  >
                    {g.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* =====================================================
          08 — FATOU (BANDE SOMBRE)
      ====================================================== */}
      <section id="fatou" className={`relative z-10 py-16 sm:py-24 px-4 sm:px-6 scroll-mt-8 ${darkBand}`}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-20 items-center">
          <div>
            <p className="text-[10px] sm:text-xs uppercase tracking-[0.3em] font-sans-clean text-[#f4a8bf] mb-4">
              Coiffure · Maquillage · Conseil en image
            </p>
            <h2 className="font-serif-main text-6xl sm:text-8xl lg:text-9xl leading-none">
              Fa<span className="font-script text-[#f4a8bf]">t</span>ou
            </h2>
            <p className="font-serif-main italic text-xl sm:text-2xl text-[#f4a8bf] mt-4 mb-6">
              Plus de 10 ans auprès des futures mariées
            </p>
            <p className="font-sans-clean text-sm sm:text-base leading-relaxed text-[#faf8f5]/80 max-w-xl">
              Depuis plus de 10 ans, j’accompagne les futures mariées pour
              qu’elles se sentent belles, sereines et pleinement elles-mêmes le
              jour de leur mariage.
            </p>

            <div className="mt-7 border-t border-[#f4a8bf]/30">
              {FATOU_POINTS.map((p) => (
                <Reveal key={p.title} variant="up">
                  <div className="py-4 sm:py-5 border-b border-[#f4a8bf]/20">
                    <h3 className="font-serif-main text-xl sm:text-2xl flex items-baseline gap-3">
                      <span className="text-[#f4a8bf] text-sm">✦</span>
                      {p.title}
                    </h3>
                    <p className="mt-1 ml-7 text-sm font-sans-clean text-[#faf8f5]/70">
                      {p.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal variant="up" delay={120}>
            <div className="relative aspect-[3/4] rounded-[28px] rounded-bl-[200px] overflow-hidden shadow-[0_40px_70px_-30px_rgba(0,0,0,0.8)]">
              <img
                src={DUO[1].image}
                alt="Fatou coiffe une mariée"
                className="absolute inset-0 w-full h-full object-cover"
                style={{ objectPosition: '78% center' }}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================
          09 — BOOK PHOTO
      ====================================================== */}
      <section
        id="book"
        className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 scroll-mt-8"
      >
        <Reveal variant="fade" className="mb-10 sm:mb-12">
          <p className={`${eyebrowCls} mb-3`}>
            Fatou · Book mariage & cérémonie
          </p>
          <h2
            className={`font-serif-main text-2xl sm:text-3xl lg:text-4xl ${headingText}`}
          >
            Mon{' '}
            <span className="font-script text-3xl sm:text-4xl text-[#f4a8bf]">
              book
            </span>{' '}
            photo
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr] gap-3 sm:gap-4">
          {BOOK_TOP.map((src, i) => (
            <Reveal
              key={src}
              variant="up"
              delay={i * 70}
              className={i === 0 ? 'col-span-2 lg:col-span-1' : ''}
            >
              <button
                type="button"
                onClick={() => setLightbox({ images: BOOK_IMAGES, index: i })}
                className={`relative w-full overflow-hidden rounded-2xl border cursor-zoom-in group ${cardBg} ${
                  i === 0 ? 'aspect-[16/10] lg:aspect-auto lg:h-[420px]' : 'aspect-[3/4] lg:h-[420px]'
                }`}
              >
                <img
                  src={src}
                  alt={`Book Fatou — photo ${i + 1}`}
                  className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </button>
            </Reveal>
          ))}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-3 sm:mt-4">
          {BOOK_ROW.map((src, i) => (
            <Reveal key={src} variant="up" delay={i * 60}>
              <button
                type="button"
                onClick={() =>
                  setLightbox({ images: BOOK_IMAGES, index: i + 3 })
                }
                className={`relative w-full aspect-[3/4.4] overflow-hidden rounded-2xl border cursor-zoom-in group ${cardBg}`}
              >
                <img
                  src={src}
                  alt={`Book Fatou — photo ${i + 4}`}
                  className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal variant="fade" delay={160}>
          <p
            className={`mt-12 text-center font-serif-main italic text-3xl sm:text-4xl lg:text-5xl leading-tight ${
              isDarkMode ? 'text-[#e8e4dc]' : 'text-[#2c2b29]'
            }`}
          >
            Belles, sereines et{' '}
            <em className="text-[#f4a8bf]">pleinement elles-mêmes</em>
          </p>
        </Reveal>
      </section>

      {/* =====================================================
          10 — COULEUR & MATIÈRE (AVANT / APRÈS)
      ====================================================== */}
      <section className={`relative z-10 py-16 sm:py-24 px-4 sm:px-6 ${altBg}`}>
        <div className="max-w-6xl mx-auto">
          <Reveal variant="fade" className="mb-10 sm:mb-14 text-center">
            <p className={`${eyebrowCls} mb-3`}>
              Fatou · Coloration & extensions
            </p>
            <h2
              className={`font-serif-main text-2xl sm:text-3xl lg:text-4xl ${headingText}`}
            >
              Couleur &{' '}
              <span className="font-script text-3xl sm:text-4xl text-[#f4a8bf]">
                matière
              </span>
            </h2>
            <p
              className={`mt-4 text-sm sm:text-base font-sans-clean max-w-2xl mx-auto ${mutedText}`}
            >
              Volume et longueur : trois transformations. Glissez pour
              comparer.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BEFORE_AFTER.map((ba, i) => (
              <Reveal key={ba.title} variant="up" delay={i * 90}>
                <BeforeAfterSlider
                  before={ba.before}
                  after={ba.after}
                  title={ba.title}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          11 — CONTACT (BANDE SOMBRE)
      ====================================================== */}
      <section
        id="contact"
        className={`relative z-10 py-16 sm:py-24 px-4 sm:px-6 scroll-mt-8 ${darkBand}`}
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-12 items-center">
          <div>
            <p className="text-[10px] sm:text-xs uppercase tracking-[0.3em] font-sans-clean text-[#f4a8bf] mb-4">
              Makeup & Hair Artists
            </p>
            <h2 className="font-serif-main text-5xl sm:text-7xl lg:text-8xl leading-none">
              Lisne <span className="font-script text-[#f4a8bf]">&</span> Fatou
            </h2>
            <p className="font-serif-main italic text-xl sm:text-2xl leading-snug text-[#faf8f5] max-w-lg mt-5 mb-3">
              Une beauté qui vous ressemble, pour un jour qui ne ressemble à
              aucun autre.
            </p>
            <small className="block text-[11px] uppercase tracking-[0.25em] font-sans-clean text-[#f4a8bf]">
              Mariages · événements · shootings
            </small>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-[11px] sm:text-xs uppercase tracking-[0.15em] font-sans-clean bg-[#f4a8bf] text-white hover:bg-[#ee93b0] transition-all active:scale-95 shadow-lg shadow-[#f4a8bf]/30"
              >
                <Sparkles className="w-4 h-4" />
                Demander leur disponibilité
              </button>
              <a
                href={PARTNER.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-[11px] sm:text-xs uppercase tracking-[0.15em] font-sans-clean border border-[#faf8f5]/40 text-[#faf8f5] hover:border-[#f4a8bf] hover:text-[#f4a8bf] transition-all active:scale-95"
              >
                <Instagram className="w-4 h-4" />
                {PARTNER.links.instagramHandle}
              </a>
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-[11px] sm:text-xs uppercase tracking-[0.15em] font-sans-clean border border-[#faf8f5]/40 text-[#faf8f5] hover:border-[#f4a8bf] hover:text-[#f4a8bf] transition-all active:scale-95"
              >
                Retour en haut
              </a>
            </div>
          </div>

          <Reveal variant="up" delay={120}>
            <div className="relative aspect-[3/4.3] rounded-t-full rounded-b-3xl overflow-hidden border-[6px] border-[#faf8f5]/20 max-w-[400px] w-full mx-auto">
              <img
                src={HERO_IMAGES.arch}
                alt="Mariée avec voile"
                className="w-full h-full object-cover object-center"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center animate-fade-in"
          onClick={closeLightbox}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prevPhoto();
            }}
            className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 text-[#e8e4dc] hover:bg-[#f4a8bf] hover:text-white flex items-center justify-center transition-colors z-10"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          <img
            src={lightbox.images[lightbox.index]}
            alt={`Réalisation ${PARTNER.name} ${lightbox.index + 1}`}
            className="max-h-[90vh] max-w-[90vw] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
            referrerPolicy="no-referrer"
          />

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              nextPhoto();
            }}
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
            {lightbox.index + 1} / {lightbox.images.length}
          </p>
        </div>
      )}

      <FooterBanner isDarkMode={isDarkMode} onOpenContact={onOpenContact} />
      <FloatingPartnerMenu isDarkMode={isDarkMode} />
    </div>
  );
};
