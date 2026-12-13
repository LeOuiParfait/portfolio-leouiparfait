import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Palette,
  Sparkles,
  Globe,
  Instagram,
  Heart,
  Gem,
  BadgeCheck,
  HeartHandshake,
  MapPin,
  Banknote,
  Percent,
  Phone,
  Mail,
  Check,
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
  artist: 'Lisne Diaz',
  subtitle: 'Maquillage & coiffure de mariage',
  links: {
    instagram: 'https://www.instagram.com/sublimebylisne',
    instagramHandle: '@sublimebylisne',
    mariagesNet:
      'https://www.mariages.net/esthetique-coiffure-mariage/sublime-by-lisne--e401507',
    email: 'sublimebylisne@gmail.com',
    phone: '07 67 73 41 59',
    phoneHref: 'tel:+33767734159',
  },
};

const IMG_DIR = '/images maquillages mariages';

const MAQUILLAGE_IMAGES = {
  heroLeft: `${IMG_DIR}/reallisation maquillage (2).png`,
  heroRight: `${IMG_DIR}/reallisation maquillage (5).png`,
  portrait: '/Portrait studio d’une maquilleuse professionnelle.png',
};

const MINI_IMAGES = [
  `${IMG_DIR}/realisation supplement (1).png`,
  `${IMG_DIR}/realisation supplement (2).png`,
  `${IMG_DIR}/realisation supplement (3).png`,
];

const LOOKS_IMAGES = [
  `${IMG_DIR}/reallisation maquillage (1).png`,
  `${IMG_DIR}/reallisation maquillage (2).png`,
  `${IMG_DIR}/reallisation maquillage (3).png`,
  `${IMG_DIR}/reallisation maquillage (4).png`,
  `${IMG_DIR}/reallisation maquillage (5).png`,
  `${IMG_DIR}/reallisation maquillage (6).png`,
  `${IMG_DIR}/reallisation maquillage (7).png`,
  `${IMG_DIR}/reallisation maquillage (8).png`,
];

const HERO_CHIPS = ['Mariages', 'Événements', 'Shootings'];

const FACTS = [
  { value: '3+', label: "ans d'expérience" },
  { value: '2', label: 'métiers : make-up & hair' },
  { value: 'IDF', label: 'déplacement inclus' },
];

const VALEURS = [
  {
    icon: Heart,
    title: 'Écoute & attention',
    description:
      'Chaque mariée est unique : elle prend le temps de comprendre vos envies, votre style et votre personnalité.',
  },
  {
    icon: Gem,
    title: 'Personnalisation sur mesure',
    description:
      'Du plus naturel au plus sophistiqué, chaque détail s’harmonise avec votre robe, votre univers et votre morphologie.',
  },
  {
    icon: BadgeCheck,
    title: 'Qualité & professionnalisme',
    description:
      'Préparation de la peau, choix des produits, techniques : un résultat soigné, durable et élégant.',
  },
  {
    icon: HeartHandshake,
    title: 'Bienveillance & confiance',
    description:
      'Une préparation agréable et sereine, avec douceur, professionnalisme et bonne humeur.',
  },
];

const METHOD_STEPS = [
  {
    title: 'Échange',
    description:
      'Elle discute de vos envies, de votre style et du déroulement de la journée.',
    image: `${IMG_DIR}/methode echange.png`,
  },
  {
    title: 'Essai',
    description:
      'Un essai maquillage et coiffure pour trouver le look parfait et ajuster.',
    image: `${IMG_DIR}/methode essai.png`,
  },
  {
    title: 'Préparation',
    description:
      'Analyse de votre peau et conseils personnalisés pour une tenue optimale.',
    image: `${IMG_DIR}/methode preparation.png`,
  },
  {
    title: 'Le jour J',
    description:
      'Elle s’occupe de tout pour que vous soyez sereine et rayonnante du début à la fin.',
    image: `${IMG_DIR}/methode jour j.png`,
  },
];

const COIFFURES = [
  {
    name: 'Semi-lâchée',
    description:
      'Ondulations délicates et attache élégante : un équilibre parfait entre naturel, volume et sophistication.',
    image: `${IMG_DIR}/coiffure semi-lachee.png`,
  },
  {
    name: 'Chignon haut',
    description:
      'Volume aérien et mèches subtilement placées : une coiffure glamour, romantique et intemporelle.',
    image: `${IMG_DIR}/coiffure chignon haut.png`,
  },
  {
    name: 'Chignon banane',
    description:
      'Un grand classique de douceur et d’élégance pour illuminer le grand jour.',
    image: `${IMG_DIR}/coiffure chignon banane.png`,
  },
  {
    name: 'Hollywood waves',
    description:
      'Des ondulations souples et élégantes, sublimées par de délicates perles.',
    image: `${IMG_DIR}/coiffure hollywood waves.png`,
  },
];

const MAKEUP_OFFERS = [
  {
    kicker: 'Éclat naturel',
    name: 'Natural Bridal',
    description:
      'Un maquillage frais et lumineux qui sublime vos traits avec naturel.',
    sansEssai: '130 €',
    avecEssai: '190 €',
    image: `${IMG_DIR}/offre natural bridal.png`,
  },
  {
    kicker: 'Élégance subtile',
    name: 'Soft Glam Bridal',
    description:
      'Un rendu harmonieux et raffiné, alliant douceur et sophistication.',
    sansEssai: '160 €',
    avecEssai: '230 €',
    image: `${IMG_DIR}/offre soft glam bridal.png`,
  },
  {
    kicker: 'Glamour absolu',
    name: 'Full Glam Bridal',
    description:
      'Une mise en beauté intense et structurée pour un look inoubliable.',
    sansEssai: '200 €',
    avecEssai: '280 €',
    image: `${IMG_DIR}/offre full glam bridal.png`,
  },
];

const PACKS = [
  {
    level: 'Signature',
    name: 'Natural Bridal',
    price: '390 €',
    highlight: false,
    features: [
      'Essai maquillage & coiffure',
      'Maquillage frais et lumineux',
      'Coiffure personnalisée',
      'Pose du voile et accessoires',
      'Kit de retouches inclus',
      'Faux cils non inclus',
    ],
  },
  {
    level: 'Prestige',
    name: 'Soft Glam Bridal',
    price: '450 €',
    highlight: true,
    features: [
      'Essai maquillage & coiffure',
      'Maquillage élégant et raffiné',
      'Faux cils inclus',
      'Coiffure personnalisée',
      'Pose des accessoires et du voile',
      'Kit de retouches inclus',
    ],
  },
  {
    level: 'Excellence',
    name: 'Full Glam Bridal',
    price: '520 €',
    highlight: false,
    features: [
      'Essai maquillage & coiffure',
      'Maquillage intense et sophistiqué',
      'Faux cils inclus',
      'Coiffure personnalisée',
      'Pose du voile et accessoires',
      'Accompagnement jusqu’à l’habillage',
      'Kit de retouches inclus',
    ],
  },
];

const A_LA_CARTE = [
  {
    title: 'Essai maquillage et coiffure',
    description:
      'Un rendez-vous dédié à la création et à l’ajustement de votre mise en beauté.',
    price: '390 €',
  },
  {
    title: 'Accompagnement jusqu’au vin d’honneur',
    description: '3 heures de présence pour retouches et suivi.',
    price: '390 €',
  },
  {
    title: 'Présence et retouches toute la journée',
    description: '8 heures d’accompagnement.',
    price: '390 €',
  },
  {
    title: 'Déplacement',
    description:
      'Tarif calculé selon le lieu de préparation et la distance.',
    price: 'sur devis',
  },
];

const INFOS_PRATIQUES = [
  {
    icon: Percent,
    title: 'Acompte de 50 %',
    description: 'à la réservation, déduit du montant total.',
  },
  {
    icon: Banknote,
    title: 'Paiement en espèces',
    description: 'le jour J.',
  },
  {
    icon: MapPin,
    title: 'Déplacements',
    description: 'Paris / Île-de-France, et au-delà sur devis.',
  },
];

interface MaquillagePageProps {
  isDarkMode?: boolean;
  onOpenContact: () => void;
}

interface LightboxState {
  images: string[];
  index: number;
}

export const MaquillagePage: React.FC<MaquillagePageProps> = ({
  isDarkMode = true,
  onOpenContact,
}) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const [activeTab, setActiveTab] = useState<'coiffure' | 'maquillage'>(
    'coiffure'
  );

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

  const cardBg = isDarkMode
    ? 'bg-[#1c1a17] border-[#332f28]'
    : 'bg-white border-[#e8e4dc]';
  const mutedText = isDarkMode ? 'text-[#b5b0a5]' : 'text-[#5a5750]';
  const softText = isDarkMode ? 'text-[#807b71]' : 'text-[#8a8780]';
  const accentText = isDarkMode ? 'text-[#c8c0f5]' : 'text-[#78876e]';
  const headingText = isDarkMode ? 'text-[#c8c0f5]' : 'text-[#2c2b29]';
  const eyebrowCls = `text-[10px] sm:text-xs uppercase tracking-[0.25em] font-sans-clean ${softText}`;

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
              <span className={mutedText}>
                Partenaire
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
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          {/* Image gauche */}
          <div className="lg:col-span-3 flex justify-center lg:justify-start order-2 lg:order-1">
            <div
              ref={leftCardRef}
              className={`relative p-3 sm:p-4 pb-8 sm:pb-12 rounded-xs polaroid-shadow border transform -rotate-6 hover:rotate-0 transition-transform duration-500 max-w-[260px] sm:max-w-[300px] w-full ${cardBg}`}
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
            <p className={`${eyebrowCls} mb-3`}>
              Bridal Collection 2027 · Le Oui Parfait
            </p>

            <h1
              ref={titleRef}
              className={`font-serif-main text-3xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.1] font-normal tracking-tight break-words ${headingText}`}
            >
              <span className="font-script text-4xl sm:text-6xl lg:text-7xl px-1 font-normal inline-block text-[#f4a8bf]">
                {PARTNER.name.split(' ')[0]}
              </span>{' '}
              {PARTNER.name.split(' ').slice(1).join(' ')}
            </h1>

            <p
              className={`mt-4 text-lg sm:text-2xl font-serif-main ${
                isDarkMode ? 'text-[#e8e4dc]' : 'text-[#2c2b29]'
              }`}
            >
              {PARTNER.subtitle}
            </p>

            <p
              className={`mt-5 font-serif-main italic text-base sm:text-lg max-w-md mx-auto ${mutedText}`}
            >
              « Une beauté qui vous ressemble, pour un jour qui ne ressemble à
              aucun autre. »
            </p>

            {/* Chips */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              {HERO_CHIPS.map((chip) => (
                <span
                  key={chip}
                  className={`text-[10px] sm:text-[11px] uppercase tracking-[0.15em] font-sans-clean px-4 py-2 rounded-full border ${
                    isDarkMode
                      ? 'bg-[#1c1a17] border-[#332f28] text-[#b5b0a5]'
                      : 'bg-white border-[#e8e4dc] text-[#5a5750]'
                  }`}
                >
                  {chip}
                </span>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#creations"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-[11px] sm:text-xs uppercase tracking-[0.15em] font-sans-clean bg-[#f4a8bf] text-white hover:bg-[#ee93b0] transition-all active:scale-95 shadow-lg shadow-[#f4a8bf]/30"
              >
                <Sparkles className="w-4 h-4" />
                Découvrir ses créations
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
                Demander sa disponibilité
              </button>
            </div>
          </div>

          {/* Image droite */}
          <div className="lg:col-span-3 flex justify-center lg:justify-end order-3">
            <div
              ref={rightCardRef}
              className={`relative p-3 sm:p-4 pb-8 sm:pb-12 rounded-xs polaroid-shadow border transform rotate-6 hover:rotate-0 transition-transform duration-500 max-w-[260px] sm:max-w-[300px] w-full ${cardBg}`}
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
          01 — QUI EST LISNE ?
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
              <p className={eyebrowCls}>Qui est Lisne ?</p>
              <h2
                className={`font-serif-main text-2xl sm:text-3xl lg:text-4xl ${headingText}`}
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
            {/* Facts */}
            <Reveal variant="up">
              <div className="grid grid-cols-3 gap-3">
                {FACTS.map((f) => (
                  <div
                    key={f.label}
                    className={`rounded-2xl border px-3 py-4 text-center ${cardBg}`}
                  >
                    <span
                      className={`block font-serif-main text-2xl sm:text-3xl ${accentText}`}
                    >
                      {f.value}
                    </span>
                    <span
                      className={`block text-[10px] sm:text-[11px] tracking-wide mt-1 font-sans-clean ${softText}`}
                    >
                      {f.label}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal variant="up" delay={80}>
              <p>
                <strong>{PARTNER.artist}</strong>, 29 ans, d'origine dominicaine.
                Passionnée par l'art de sublimer le naturel, elle exerce depuis
                plus de 3 ans dans l'univers de la beauté. Elle est spécialisée
                dans le maquillage et la coiffure professionnelle pour les
                mariages, shootings et événements.
              </p>
            </Reveal>
            <Reveal variant="up" delay={160}>
              <p>
                Son objectif est simple : que chaque cliente reparte rayonnante,
                confiante et fière d'elle-même — avec écoute, souci du détail et
                une mise en beauté qui met en valeur sa singularité.
              </p>
            </Reveal>
            <Reveal variant="up" delay={240}>
              <p
                className={`text-base sm:text-xl font-serif-main italic ${accentText}`}
              >
                La beauté ne s'invente pas, elle se révèle.
              </p>
            </Reveal>

            {/* Liens rapides — Mariages.net, Instagram */}
            <Reveal variant="up" delay={320}>
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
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
          <Reveal
            variant="up"
            delay={120}
            className="flex flex-col items-center"
          >
            <div
              className={`relative p-3 sm:p-4 pb-8 sm:pb-12 rounded-xs polaroid-shadow border transform rotate-3 hover:rotate-0 transition-transform duration-500 max-w-[320px] sm:max-w-[360px] w-full ${cardBg}`}
            >
              <div
                className={`relative aspect-[3/4] overflow-hidden ${
                  isDarkMode ? 'bg-[#282521]' : 'bg-[#e8e4dc]/40'
                }`}
              >
                <img
                  src={MAQUILLAGE_IMAGES.portrait}
                  alt={`${PARTNER.artist} — Maquilleuse et coiffeuse professionnelle`}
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

            {/* Mini galerie */}
            <div className="grid grid-cols-3 gap-2.5 mt-5 w-full max-w-[320px] sm:max-w-[360px]">
              {MINI_IMAGES.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() =>
                    setLightbox({ images: MINI_IMAGES, index: i })
                  }
                  className={`relative aspect-[3/4] rounded-xl border overflow-hidden group cursor-zoom-in ${cardBg}`}
                >
                  <img
                    src={src}
                    alt={`Réalisation ${PARTNER.name} — aperçu ${i + 1}`}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================
          02 — SES VALEURS
      ====================================================== */}
      <section
        className={`relative z-10 py-16 sm:py-24 px-4 sm:px-6 ${
          isDarkMode ? 'bg-[#181714]' : 'bg-white/50'
        }`}
      >
        <div className="max-w-6xl mx-auto">
          <Reveal variant="fade" className="mb-10 sm:mb-14 text-center">
            <p className={`${eyebrowCls} mb-3`}>
              Au cœur de chaque prestation
            </p>
            <h2
              className={`font-serif-main text-2xl sm:text-3xl lg:text-4xl ${headingText}`}
            >
              Ses{' '}
              <span className="font-script text-3xl sm:text-4xl text-[#f4a8bf]">
                valeurs
              </span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {VALEURS.map((v, i) => (
              <Reveal key={v.title} variant="up" delay={i * 80}>
                <div
                  className={`rounded-2xl border p-6 sm:p-7 h-full ${cardBg}`}
                >
                  <span
                    className={`w-11 h-11 rounded-full flex items-center justify-center mb-4 ${
                      isDarkMode
                        ? 'bg-[#282521] text-[#f4a8bf]'
                        : 'bg-[#f6e9dd] text-[#f4a8bf]'
                    }`}
                  >
                    <v.icon className="w-5 h-5" />
                  </span>
                  <h3
                    className={`font-serif-main text-xl mb-2 ${
                      isDarkMode ? 'text-[#e8e4dc]' : 'text-[#2c2b29]'
                    }`}
                  >
                    {v.title}
                  </h3>
                  <p
                    className={`text-sm font-sans-clean leading-relaxed ${mutedText}`}
                  >
                    {v.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          03 — SA MÉTHODE
      ====================================================== */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <Reveal variant="fade" className="mb-10 sm:mb-14 text-center">
          <p className={`${eyebrowCls} mb-3`}>
            Une expérience beauté personnalisée
          </p>
          <h2
            className={`font-serif-main text-2xl sm:text-3xl lg:text-4xl ${headingText}`}
          >
            Sa{' '}
            <span className="font-script text-3xl sm:text-4xl text-[#f4a8bf]">
              méthode
            </span>
          </h2>
        </Reveal>

        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6">
          {/* Connecteur pointillé — desktop */}
          <span
            aria-hidden="true"
            className="hidden lg:block absolute top-[66px] left-[12%] right-[12%] border-t border-dashed border-[#f4a8bf]/60"
          />
          {METHOD_STEPS.map((step, i) => (
            <Reveal
              key={step.title}
              variant="up"
              delay={i * 100}
              className="relative text-center max-w-[280px] mx-auto w-full"
            >
              <div
                className={`relative w-[132px] h-[132px] rounded-full overflow-hidden mx-auto mb-4 border-4 polaroid-shadow ${
                  isDarkMode
                    ? 'border-[#1c1a17] bg-[#282521]'
                    : 'border-white bg-[#f6e9dd]'
                }`}
              >
                <img
                  src={step.image}
                  alt={`${PARTNER.name} — ${step.title}`}
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="block font-serif-main text-4xl sm:text-5xl leading-none text-[#c8c0f5]">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3
                className={`mt-2 text-xs sm:text-sm uppercase tracking-[0.15em] font-sans-clean font-semibold ${
                  isDarkMode ? 'text-[#e8e4dc]' : 'text-[#2c2b29]'
                }`}
              >
                {step.title}
              </h3>
              <p
                className={`mt-2 text-sm font-sans-clean leading-relaxed ${mutedText}`}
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
          04 — SES CRÉATIONS
      ====================================================== */}
      <section
        id="creations"
        className={`relative z-10 py-16 sm:py-24 px-4 sm:px-6 scroll-mt-8 ${
          isDarkMode ? 'bg-[#181714]' : 'bg-white/50'
        }`}
      >
        <div className="max-w-6xl mx-auto">
          <Reveal variant="fade" className="mb-8 sm:mb-10 text-center">
            <p className={`${eyebrowCls} mb-3`}>Réalisations</p>
            <h2
              className={`font-serif-main text-2xl sm:text-3xl lg:text-4xl ${headingText}`}
            >
              Ses{' '}
              <span className="font-script text-3xl sm:text-4xl text-[#f4a8bf]">
                créations
              </span>
            </h2>
            <p
              className={`mt-4 text-sm sm:text-base font-sans-clean max-w-2xl mx-auto ${mutedText}`}
            >
              Des coiffures et des maquillages pensés pour sublimer chaque
              mariée.
            </p>
          </Reveal>

          {/* Onglets */}
          <Reveal variant="up" className="flex justify-center gap-2 sm:gap-3 mb-10">
            {(
              [
                { id: 'coiffure', label: 'Coiffure' },
                { id: 'maquillage', label: 'Maquillage' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 rounded-full text-[11px] sm:text-xs uppercase tracking-[0.15em] font-sans-clean border transition-all active:scale-95 ${
                  activeTab === tab.id
                    ? 'bg-[#f4a8bf] border-[#f4a8bf] text-white shadow-lg shadow-[#f4a8bf]/30'
                    : isDarkMode
                      ? 'bg-[#1c1a17] border-[#332f28] text-[#b5b0a5] hover:border-[#f4a8bf]/50'
                      : 'bg-white border-[#e8e4dc] text-[#5a5750] hover:border-[#f4a8bf]/50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </Reveal>

          {/* Panneau coiffure */}
          {activeTab === 'coiffure' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {COIFFURES.map((c, i) => (
                <Reveal key={c.name} variant="up" delay={i * 60}>
                  <figure className="m-0">
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox({
                          images: COIFFURES.map((x) => x.image),
                          index: i,
                        })
                      }
                      className={`relative aspect-[3/4] rounded-2xl border overflow-hidden group block w-full cursor-zoom-in ${cardBg}`}
                    >
                      <img
                        src={c.image}
                        alt={`${PARTNER.name} — coiffure ${c.name}`}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                    </button>
                    <figcaption>
                      <h3
                        className={`mt-3 text-xs sm:text-sm uppercase tracking-[0.15em] font-sans-clean font-semibold ${
                          isDarkMode ? 'text-[#e8e4dc]' : 'text-[#2c2b29]'
                        }`}
                      >
                        {c.name}
                      </h3>
                      <p
                        className={`mt-1 text-sm font-sans-clean leading-relaxed ${mutedText}`}
                      >
                        {c.description}
                      </p>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          )}

          {/* Panneau maquillage */}
          {activeTab === 'maquillage' && (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {LOOKS_IMAGES.map((src, i) => (
                <Reveal key={src} variant="up" delay={i * 40}>
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox({ images: LOOKS_IMAGES, index: i })
                    }
                    className={`relative aspect-square rounded-xl border overflow-hidden group block w-full cursor-zoom-in ${cardBg}`}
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
          )}
        </div>
      </section>

      {/* =====================================================
          05 — PRESTATIONS & TARIFS
      ====================================================== */}
      <section
        id="tarifs"
        className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 scroll-mt-8"
      >
        <Reveal variant="fade" className="mb-12 sm:mb-16 text-center">
          <p className={`${eyebrowCls} mb-3`}>Prestations & tarifs</p>
          <h2
            className={`font-serif-main text-2xl sm:text-3xl lg:text-4xl ${headingText}`}
          >
            Des offres{' '}
            <span className="font-script text-3xl sm:text-4xl text-[#f4a8bf]">
              pour chaque mariée
            </span>
          </h2>
        </Reveal>

        {/* ---- Maquillage mariée ---- */}
        <Reveal variant="fade" className="text-center mb-8">
          <h3
            className={`font-serif-main text-2xl sm:text-3xl ${
              isDarkMode ? 'text-[#e8e4dc]' : 'text-[#2c2b29]'
            }`}
          >
            Maquillage mariée
          </h3>
          <p
            className={`font-serif-main italic text-base sm:text-lg mt-1 ${softText}`}
          >
            Ses offres mariée
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16">
          {MAKEUP_OFFERS.map((offer, i) => (
            <Reveal key={offer.name} variant="up" delay={i * 80}>
              <article
                className={`rounded-3xl border overflow-hidden flex flex-col h-full ${cardBg}`}
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={offer.image}
                    alt={`${PARTNER.name} — ${offer.name}`}
                    className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-6 flex flex-col gap-1.5 flex-1">
                  <span className="font-script text-2xl text-[#f4a8bf] leading-none">
                    {offer.kicker}
                  </span>
                  <h4
                    className={`font-serif-main text-2xl ${
                      isDarkMode ? 'text-[#e8e4dc]' : 'text-[#2c2b29]'
                    }`}
                  >
                    {offer.name}
                  </h4>
                  <p
                    className={`text-sm font-sans-clean leading-relaxed flex-1 ${mutedText}`}
                  >
                    {offer.description}
                  </p>
                  <div className="grid grid-cols-2 gap-2 mt-4">
                    <div
                      className={`rounded-xl py-3 px-2 text-center ${
                        isDarkMode ? 'bg-[#24211d]' : 'bg-[#f6e9dd]'
                      }`}
                    >
                      <small
                        className={`block text-[10px] uppercase tracking-[0.1em] font-sans-clean ${softText}`}
                      >
                        Sans essai
                      </small>
                      <b
                        className={`font-serif-main text-2xl font-medium ${
                          isDarkMode ? 'text-[#e8e4dc]' : 'text-[#2c2b29]'
                        }`}
                      >
                        {offer.sansEssai}
                      </b>
                    </div>
                    <div
                      className={`rounded-xl py-3 px-2 text-center ${
                        isDarkMode ? 'bg-[#24211d]' : 'bg-[#f6e9dd]'
                      }`}
                    >
                      <small
                        className={`block text-[10px] uppercase tracking-[0.1em] font-sans-clean ${softText}`}
                      >
                        Avec essai
                      </small>
                      <b
                        className={`font-serif-main text-2xl font-medium ${
                          isDarkMode ? 'text-[#e8e4dc]' : 'text-[#2c2b29]'
                        }`}
                      >
                        {offer.avecEssai}
                      </b>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* ---- Expériences complètes ---- */}
        <Reveal variant="fade" className="text-center mb-8">
          <h3
            className={`font-serif-main text-2xl sm:text-3xl ${
              isDarkMode ? 'text-[#e8e4dc]' : 'text-[#2c2b29]'
            }`}
          >
            Expériences complètes
          </h3>
          <p
            className={`font-serif-main italic text-base sm:text-lg mt-1 ${softText}`}
          >
            Maquillage + coiffure
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
          {PACKS.map((pack, i) => (
            <Reveal key={pack.level} variant="up" delay={i * 80}>
              <article
                className={`rounded-3xl border p-6 sm:p-7 flex flex-col h-full ${
                  pack.highlight
                    ? isDarkMode
                      ? 'bg-[#1c1a17] border-[#f4a8bf] shadow-[0_20px_40px_-24px_rgba(244,168,191,0.5)]'
                      : 'bg-white border-[#f4a8bf] shadow-[0_20px_40px_-24px_rgba(244,168,191,0.8)]'
                    : cardBg
                }`}
              >
                <span
                  className={`text-[10px] uppercase tracking-[0.25em] font-sans-clean ${softText}`}
                >
                  {pack.level}
                </span>
                <h4
                  className={`font-serif-main text-2xl sm:text-3xl mt-1 ${
                    isDarkMode ? 'text-[#e8e4dc]' : 'text-[#2c2b29]'
                  }`}
                >
                  {pack.name}
                </h4>
                <ul className="mt-4 flex-1 space-y-0">
                  {pack.features.map((f) => (
                    <li
                      key={f}
                      className={`flex items-start gap-2.5 py-2 text-sm font-sans-clean border-b border-dashed last:border-b-0 ${
                        isDarkMode ? 'border-[#332f28]' : 'border-[#e8e4dc]'
                      } ${mutedText}`}
                    >
                      <Check className="w-3.5 h-3.5 mt-1 shrink-0 text-[#f4a8bf]" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div
                  className={`mt-5 text-right font-serif-main text-4xl leading-none ${
                    isDarkMode ? 'text-[#e8e4dc]' : 'text-[#2c2b29]'
                  }`}
                >
                  {pack.price}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal variant="up">
          <div
            className={`rounded-2xl px-5 sm:px-7 py-4 text-sm font-sans-clean mb-16 ${
              isDarkMode
                ? 'bg-[#24211d] text-[#b5b0a5]'
                : 'bg-[#f6e9dd] text-[#5a5750]'
            }`}
          >
            <b
              className={`uppercase tracking-[0.15em] text-[11px] ${
                isDarkMode ? 'text-[#e8e4dc]' : 'text-[#2c2b29]'
              }`}
            >
              Informations pratiques
            </b>{' '}
            — Déplacement inclus à Paris et petite couronne · Hors Paris :
            essais à Charenton-le-Pont · Autres déplacements sur devis.
          </div>
        </Reveal>

        {/* ---- À la carte ---- */}
        <Reveal variant="fade" className="text-center mb-8">
          <h3
            className={`font-serif-main text-2xl sm:text-3xl ${
              isDarkMode ? 'text-[#e8e4dc]' : 'text-[#2c2b29]'
            }`}
          >
            À la carte
          </h3>
          <p
            className={`font-serif-main italic text-base sm:text-lg mt-1 ${softText}`}
          >
            Des attentions supplémentaires pour un jour exceptionnel
          </p>
        </Reveal>

        <Reveal variant="up" className="max-w-3xl mx-auto">
          <div>
            {A_LA_CARTE.map((row) => (
              <div
                key={row.title}
                className="flex items-end sm:items-baseline gap-3 sm:gap-4 py-4"
              >
                <div className="flex-1 min-w-0">
                  <b
                    className={`block font-sans-clean font-semibold text-sm sm:text-base ${
                      isDarkMode ? 'text-[#e8e4dc]' : 'text-[#2c2b29]'
                    }`}
                  >
                    {row.title}
                  </b>
                  <small
                    className={`block text-xs sm:text-sm font-sans-clean mt-0.5 ${softText}`}
                  >
                    {row.description}
                  </small>
                </div>
                <span
                  aria-hidden="true"
                  className={`hidden sm:block flex-1 max-w-40 border-b border-dotted -translate-y-1.5 ${
                    isDarkMode ? 'border-[#807b71]' : 'border-[#8a8780]'
                  }`}
                />
                <span
                  className={`shrink-0 rounded-lg px-4 py-1.5 font-serif-main text-xl sm:text-2xl whitespace-nowrap ${
                    isDarkMode
                      ? 'bg-[#3a332b] text-[#e8e4dc]'
                      : 'bg-[#ecd5c0] text-[#2c2b29]'
                  }`}
                >
                  {row.price}
                </span>
              </div>
            ))}
            <p
              className={`mt-5 text-center font-serif-main italic text-sm sm:text-base ${softText}`}
            >
              Toutes les prestations peuvent être adaptées à vos besoins.
            </p>
          </div>
        </Reveal>
      </section>

      {/* =====================================================
          06 — INFOS & CONTACT
      ====================================================== */}
      <section
        className={`relative z-10 py-16 sm:py-24 px-4 sm:px-6 ${
          isDarkMode ? 'bg-[#181714]' : 'bg-white/50'
        }`}
      >
        <div className="max-w-6xl mx-auto">
          <Reveal variant="fade" className="mb-10 sm:mb-14 text-center">
            <p className={`${eyebrowCls} mb-3`}>Informations & contact</p>
            <h2
              className={`font-serif-main text-2xl sm:text-3xl lg:text-4xl ${headingText}`}
            >
              L'univers de{' '}
              <span className="font-script text-3xl sm:text-4xl text-[#f4a8bf]">
                Lisne
              </span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8 items-stretch">
            {/* Infos pratiques */}
            <div className="lg:col-span-3 flex flex-col gap-3">
              {INFOS_PRATIQUES.map((info, i) => (
                <Reveal key={info.title} variant="up" delay={i * 80}>
                  <div
                    className={`flex items-start gap-4 rounded-2xl border px-5 py-4 ${cardBg}`}
                  >
                    <span
                      className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                        isDarkMode
                          ? 'bg-[#282521] text-[#f4a8bf]'
                          : 'bg-[#f6e9dd] text-[#f4a8bf]'
                      }`}
                    >
                      <info.icon className="w-4.5 h-4.5" />
                    </span>
                    <p className={`text-sm font-sans-clean ${mutedText}`}>
                      <b
                        className={
                          isDarkMode ? 'text-[#e8e4dc]' : 'text-[#2c2b29]'
                        }
                      >
                        {info.title}
                      </b>
                      <br />
                      {info.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Carte contact */}
            <Reveal variant="up" delay={120} className="lg:col-span-2">
              <div
                className={`rounded-3xl border p-7 sm:p-8 text-center h-full flex flex-col justify-center ${cardBg}`}
              >
                <h3
                  className={`font-serif-main text-2xl sm:text-3xl mb-2 ${
                    isDarkMode ? 'text-[#e8e4dc]' : 'text-[#2c2b29]'
                  }`}
                >
                  Suivre son travail
                </h3>
                <p className={`text-sm font-sans-clean mb-6 ${mutedText}`}>
                  Ses réalisations et son univers, en direct.
                </p>
                <div className="flex flex-col gap-2.5">
                  <a
                    href={PARTNER.links.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-[11px] sm:text-xs uppercase tracking-[0.15em] font-sans-clean bg-[#f4a8bf] text-white hover:bg-[#ee93b0] transition-all active:scale-95"
                  >
                    <Instagram className="w-4 h-4" />
                    {PARTNER.links.instagramHandle}
                  </a>
                  <a
                    href={`mailto:${PARTNER.links.email}`}
                    className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-[11px] sm:text-xs tracking-[0.1em] font-sans-clean border transition-all ${
                      isDarkMode
                        ? 'border-[#332f28] text-[#e8e4dc] hover:border-[#f4a8bf]/60'
                        : 'border-[#e8e4dc] text-[#2c2b29] hover:border-[#f4a8bf]/60'
                    }`}
                  >
                    <Mail className="w-4 h-4 text-[#f4a8bf]" />
                    {PARTNER.links.email}
                  </a>
                  <a
                    href={PARTNER.links.phoneHref}
                    className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-[11px] sm:text-xs tracking-[0.1em] font-sans-clean border transition-all ${
                      isDarkMode
                        ? 'border-[#332f28] text-[#e8e4dc] hover:border-[#f4a8bf]/60'
                        : 'border-[#e8e4dc] text-[#2c2b29] hover:border-[#f4a8bf]/60'
                    }`}
                  >
                    <Phone className="w-4 h-4 text-[#f4a8bf]" />
                    {PARTNER.links.phone}
                  </a>
                  <button
                    type="button"
                    onClick={onOpenContact}
                    className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-[11px] sm:text-xs uppercase tracking-[0.15em] font-sans-clean border transition-all active:scale-95 mt-1 ${
                      isDarkMode
                        ? 'border-[#c8c0f5]/50 text-[#c8c0f5] hover:bg-[#c8c0f5] hover:text-[#141311]'
                        : 'border-[#78876e]/50 text-[#78876e] hover:bg-[#78876e] hover:text-white'
                    }`}
                  >
                    Demander sa disponibilité
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =====================================================
          OUTRO
      ====================================================== */}
      <section className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 py-16 sm:py-20 text-center">
        <Reveal variant="fade">
          <span className="font-script text-4xl sm:text-5xl text-[#f4a8bf] block mb-3">
            {PARTNER.name}
          </span>
          <p
            className={`font-serif-main italic text-lg sm:text-2xl max-w-xl mx-auto ${mutedText}`}
          >
            Au plaisir de sublimer votre beauté pour l'un des plus beaux jours
            de votre vie.
          </p>
          <button
            type="button"
            onClick={onOpenContact}
            className="mt-8 inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-[11px] sm:text-xs uppercase tracking-[0.15em] font-sans-clean bg-[#f4a8bf] text-white hover:bg-[#ee93b0] transition-all active:scale-95 shadow-lg shadow-[#f4a8bf]/30"
          >
            <Sparkles className="w-4 h-4" />
            Demander sa disponibilité
          </button>
        </Reveal>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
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
            src={lightbox.images[lightbox.index]}
            alt={`Réalisation ${PARTNER.name} ${lightbox.index + 1}`}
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
            {lightbox.index + 1} / {lightbox.images.length}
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
