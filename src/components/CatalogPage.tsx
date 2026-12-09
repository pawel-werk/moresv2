import React, { useEffect, useState } from 'react';
import { XIcon } from './Icons';
import { Reveal } from './Reveal';
import { MaterialPanel, MaterialVariant } from './MaterialPanel';
import { scrollToSection } from '../utils/scrollToSection';

type CatalogItem = {
  title: string;
  desc: string;
  variant: MaterialVariant;
  profile: 'flat' | 'frame' | 'slatted' | 'grooved' | 'integrated-handle' | 'half-round' | 'integrated-handle-full' | 'integrated-handle-centered' | 'integrated-handle-hidden' | 'raised-panel' | 'micro-frame' | 'shaker' | 'complex-raised-panel' | 'double-stepped-panel' | 'vertical-stiles-raised' | 'flat-grooves' | 'concave-grooves' | 'mullion-frame' | 'glass-frame' | 'lattice-frame';
  longDesc: string;
  detailGraphic?: 'hidden-handle' | 'half-round' | 'top-handle';
  detailLabel?: string;
  // Zoom w kółku dla standardowych frontów (punkt na froncie trafia na środek kółka):
  zoomX?: number;     // 0-100: punkt poziomo (0 = lewa krawędź frontu, 100 = prawa)
  zoomY?: number;     // 0-100: punkt pionowo (0 = góra frontu, 100 = dół)
  zoomScale?: number; // siła powiększenia (domyślnie 2.8)
};

const colorOptions: { id: MaterialVariant; name: string; bgClass: string }[] = [
  { id: 'lithos', name: 'Jasny', bgClass: 'bg-[#D3CCC3]' },
  { id: 'azure', name: 'Błękitny', bgClass: 'bg-[#5c7a8c]' },
  { id: 'magma', name: 'Brązowy', bgClass: 'bg-[#5D4037]' },
  { id: 'bazalt', name: 'Grafitowy', bgClass: 'bg-[#212121]' }
];

const catalogFronts: CatalogItem[] = [
  {
    title: "Sora",
    desc: "Płaski / Uchwyt pełny",
    variant: "lithos",
    profile: "integrated-handle-full",
    longDesc: "W Japonii słowo sora oznacza niebo i niczym nieograniczoną przestrzeń. Tak właśnie działa ten front - nieprzerwana linia frezowanego uchwytu biegnie przez całą jego szerokość, wnosząc do zabudowy spokój i wizualny oddech.",
    detailGraphic: 'top-handle',
    detailLabel: 'DETAL: POCHWYT'
  },
  {
    title: "Lado",
    desc: "Płaski / Uchwyt asymetryczny",
    variant: "lithos",
    profile: "integrated-handle",
    longDesc: "Hiszpanie słowem lado określają bok i kierunek, co trafnie oddaje charakter tego wzoru. Przesunięty na jedną stronę uchwyt świadomie przełamuje przewidywalność gładkiej tafli, zamieniając prostą szafkę w dyskretny akcent architektoniczny.",
    zoomX: 85,
    zoomY: 8,
    zoomScale: 2.6
  },
  {
    title: "Alto",
    desc: "Płaski / Uchwyt symetryczny",
    variant: "lithos",
    profile: "integrated-handle-centered",
    longDesc: "We Włoszech alto kojarzy się z tym, co wznosi się ku górze i przyciąga spojrzenie. Centralnie osadzony uchwyt na górnej krawędzi docenią miłośnicy symetrii, którzy w minimalizmie szukają czytelnego, wygodnego w dotyku detalu.",
    zoomX: 85,
    zoomY: 8,
    zoomScale: 2.6
  },
  {
    title: "Ombra",
    desc: "Płaski / Uchwyt ukryty",
    variant: "lithos",
    profile: "integrated-handle-hidden",
    longDesc: "Włoscy projektanci od dekad traktują cień - ombrę - jak pełnoprawny materiał budulcowy. W tym froncie ukryty uchwyt całkowicie znika z pola widzenia, pozostawiając jedynie miękką, elegancką linię cienia dzielącą płaszczyzny mebla.",
    detailGraphic: 'hidden-handle',
    detailLabel: 'Detal: ukryty uchwyt'
  },
  {
    title: "Pura",
    desc: "Płaski / Gładki",
    variant: "lithos",
    profile: "flat",
    longDesc: "Gdy forma nie potrzebuje żadnych ozdobników, na południu Europy określa się ją słowem pura - czysta i esencjonalna. Idealnie gładka tafla tworzy spokojne tło, które oddaje pierwszeństwo szlachetnemu kolorowi, światłu i proporcjom wnętrza.",
    zoomX: 90,
    zoomY: 8,
    zoomScale: 2.6
  },
  {
    title: "Alba",
    desc: "Ramowy / Wypukła płycina",
    variant: "lithos",
    profile: "raised-panel",
    longDesc: "Pierwszy moment świtu, zanim słońce wyostrzy kontury, Włosi nazywają albą. Wypukła płycina pracuje podobnie - łagodnie załamuje poranne światło, nadając klasycznej ramie świeżość i rzeźbiarską głębię.",
    zoomX: 80,
    zoomY: 17,
    zoomScale: 2.6
  },
  {
    title: "Filo",
    desc: "Płaski / Mikroramka",
    variant: "lithos",
    profile: "micro-frame",
    longDesc: "Włoscy rzemieślnicy mówią filo, opisując cienką nić i jubilerską precyzję linii. Ultradelikatna mikroramka subtelnie obrysowuje gładką powierzchnię, tworząc pomost między współczesnym minimalizmem a ponadczasową elegancją.",
    zoomX: 90,
    zoomY: 8,
    zoomScale: 2.8
  },
  {
    title: "Vero",
    desc: "Ramowy / Shaker",
    variant: "lithos",
    profile: "shaker",
    longDesc: "Prawdziwość i brak zbędnych masek - dokładnie to we Włoszech kryje się pod słowem vero. Front jest hołdem dla proporcji stylu Shaker, w którym liczy się szczere stolarstwo i forma odporna na chwilowe mody.",
    zoomX: 80,
    zoomY: 17,
    zoomScale: 2.6
  },
  {
    title: "Reale",
    desc: "Ramowy / Klasyczny z frezem",
    variant: "lithos",
    profile: "complex-raised-panel",
    longDesc: "W języku włoskim jedno słowo - reale - łączy królewską dostojność z autentycznością. To najbardziej rozbudowany, wielowymiarowy frez w kolekcji, stworzony dla reprezentacyjnych wnętrz, w których bogactwo detalu idzie w parze z wyważoną proporcją.",
    zoomX: 75,
    zoomY: 23,
    zoomScale: 2.6
  },
  {
    title: "Scala",
    desc: "Ramowy / Podwójny schodek",
    variant: "lithos",
    profile: "double-stepped-panel",
    longDesc: "W architekturze scala oznacza zarówno stopień, jak i właściwą miarę całości. Podwójny, schodkowy profil ramy rysuje na powierzchni szlachetną grę światłocienia, bezbłędnie wpisując się w estetykę modern classic.",
    zoomX: 75,
    zoomY: 23,
    zoomScale: 2.6
  },
  {
    title: "Talia",
    desc: "Ramowy / Pionowe ramiaki",
    variant: "lithos",
    profile: "vertical-stiles-raised",
    longDesc: "W mitologii to symbol wdzięku i rozkwitu, a w projektowaniu - skojarzenie ze smukłą, uporządkowaną sylwetką. Wyraźne pionowe ramiaki optycznie wysmuklają bryłę mebla, podkreślając kunszt tradycyjnej stolarki.",
    zoomX: 75,
    zoomY: 23,
    zoomScale: 2.6
  },
  {
    title: "Tono",
    desc: "Ryflowany / Płaskie frezy",
    variant: "lithos",
    profile: "flat-grooves",
    longDesc: "Włosi mówią o właściwym tono, gdy we wnętrzu wszystko współgra i nic nie krzyczy o uwagę. Szerokie, płaskie frezy wprowadzają właśnie taki spokojny, uporządkowany rytm, który pięknie dyscyplinuje większe powierzchnie zabudowy.",
    zoomX: 90,
    zoomY: 8,
    zoomScale: 2.8
  },
  {
    title: "Aura",
    desc: "Płaski / Frez obwiedniowy",
    variant: "lithos",
    profile: "grooved",
    longDesc: "Starożytni Grecy nazywali aurą delikatny powiew i subtelną poświatę wokół kształtu. Cienki frez obwiedniowy działa w ten sam sposób - miękko zarysowuje krawędź gładkiego frontu, dodając mu głębi bez wizualnego ciężaru.",
    zoomX: 90,
    zoomY: 8,
    zoomScale: 2.8
  },
  {
    title: "Marea",
    desc: "Ryflowany / Wklęsłe frezy",
    variant: "lithos",
    profile: "concave-grooves",
    longDesc: "Na wybrzeżach południa marea oznacza przypływ i miarowy oddech morza. Płynne, wklęsłe żłobienia miękko prowadzą światło po froncie, wprowadzając do nowoczesnych zabudów organiczną głębię i rzeźbiarski spokój.",
    zoomX: 90,
    zoomY: 8,
    zoomScale: 2.8
  },
  {
    title: "Vela",
    desc: "Ryflowany / Półwałek",
    variant: "lithos",
    profile: "half-round",
    longDesc: "Lekkość żagla miękko pracującego na wietrze - taki właśnie obraz przywołuje włoskie słowo vela. Drobny, gęsty półwałek tworzy niemal tekstylny efekt, który łagodzi geometrię mebli i naturalnie odnajduje się w estetyce Japandi oraz soft luxury. Każdy półwałek ma 10 mm szerokości, a między nimi pozostaje 1 mm przerwy.",
    detailGraphic: 'half-round',
    detailLabel: 'Detal: półwałek 10 mm'
  },
  {
    title: "Atrio",
    desc: "Witryna / Szprosy krzyżowe",
    variant: "lithos",
    profile: "mullion-frame",
    longDesc: "W klasycznej architekturze atrium było jasnym sercem domu, wpuszczającym światło w głąb pomieszczeń. Krzyżowe szprosy dzielą szklaną taflę na eleganckie kwatery, wnosząc do zabudowy oddech i ponadczasowy, salonowy szyk.",
    zoomX: 50,
    zoomY: 50,
    zoomScale: 2.8
  },
  {
    title: "Claro",
    desc: "Witryna / Szklana tafla",
    variant: "lithos",
    profile: "glass-frame",
    longDesc: "W krajach hiszpańskojęzycznych claro oznacza coś jasnego, przejrzystego i oczywistego. Duża, niczym niepodzielona tafla szkła w smukłej ramie eksponuje zawartość witryny i odejmuje ciężar wysokim zabudowom.",
    zoomX: 80,
    zoomY: 17,
    zoomScale: 2.6
  },
  {
    title: "Lino",
    desc: "Ramowy / Kratka",
    variant: "lithos",
    profile: "lattice-frame",
    longDesc: "Śródziemnomorski len - lino - od wieków kojarzy się z naturalnym, oddychającym splotem. Ażurowa kratka w klasycznej ramie ociepla bryłę mebla i sprawdza się wszędzie tam, gdzie spiżarnia, kuchnia lub garderoba potrzebują swobodnej cyrkulacji powietrza.",
    zoomX: 75,
    zoomY: 23,
    zoomScale: 2.6
  }
];

const mix = (hex: string, target: string, t: number): string => {
  const parse = (h: string) => {
    const c = h.replace('#', '');
    return [0, 2, 4].map((i) => parseInt(c.slice(i, i + 2), 16));
  };
  const a = parse(hex);
  const b = parse(target);
  const out = a.map((v, i) => Math.round(v + (b[i] - v) * t));
  return '#' + out.map((v) => v.toString(16).padStart(2, '0')).join('');
};

/**
 * Detal uchwytu (Pochwyt frontu Sora) - z asymetrią ścianek.
 */
const TopHandleDetail: React.FC<{ variant: MaterialVariant }> = ({ variant }) => {
  const baseColors: Record<MaterialVariant, string> = {
    lithos: '#D3CCC3',
    azure: '#5c7a8c',
    magma: '#5D4037',
    bazalt: '#212121',
    tundra: '#8E918F',
    lumina: '#EAE6E1'
  };
  const base = baseColors[variant] ?? baseColors.lithos;
  const isDark = variant === 'bazalt' || variant === 'magma';

  // --- Kolory ---
  const frontTop = isDark ? mix(base, '#ffffff', 0.12) : mix(base, '#ffffff', 0.10);
  const frontBottom = isDark ? mix(base, '#ffffff', 0.04) : mix(base, '#000000', 0.05);
  const ledge = isDark ? mix(base, '#ffffff', 0.26) : mix(base, '#ffffff', 0.30);
  const sideTop = isDark ? mix(base, '#ffffff', 0.04) : mix(base, '#000000', 0.22);
  const sideBottom = isDark ? mix(base, '#000000', 0.15) : mix(base, '#000000', 0.34);
  const innerBack = isDark ? mix(base, '#000000', 0.25) : mix(base, '#000000', 0.40);
  const innerFront = isDark ? mix(base, '#ffffff', 0.08) : mix(base, '#000000', 0.10);
  const bgCenter = isDark ? '#443c35' : '#3a332e';
  const bgEdge = isDark ? '#1f1b18' : '#171310';

  // ============ WYMIARY DO STROJENIA ============
  const THICK = 100;      // grubość frontu
  const LEN = 1100;        // długość frontu w głąb kadru
  const BOT = 1250;       // wysokość frontu
  const NOTCH_RATIO = 0.68; // szerokość wycięcia / grubość frontu
  const ANGLE_DEG = 38.7; // kąt perspektywy
  const SCALE = 0.25;      // powiększenie całego detalu w kadrze
  const TOP_SCREEN = 140; // pozycja górnej krawędzi na ekranie
  const ROUND = 1.2;      // zaokrąglenie narożników
  
  const NOTCH_DEPTH = 1.14;  // głębokość łuku
  const NOTCH_LIFT = 0.67;   // prosty odcinek przed łukiem

  // ===== RÓŻNICA WYSOKOŚCI ŚCIANEK =====
  const TOP_L = 100; // Lewa ścianka WYŻSZA (mniejsza wartość Y)
  const TOP_R = 240; // Prawa ścianka NIŻSZA (większa wartość Y)
  // =====================================

  const L = 40;
  const WALL = (THICK * (1 - NOTCH_RATIO)) / 2.7;
  const R = L + THICK;
  const CL = L + WALL;
  const CR = R - WALL;
  
  const RX = (CR - CL) / 2;
  const RY = RX * NOTCH_DEPTH;
  const S = RX * NOTCH_LIFT;
  const CX = (CL + CR) / 2;
  const CY = 195 + S; 

  const ang = (ANGLE_DEG * Math.PI) / 180;
  const DX = LEN * Math.cos(ang);
  const DY = -LEN * Math.sin(ang);

  const tx = 200 - ((L + R + DX) / 2) * SCALE;
  const ty = TOP_SCREEN - (195 + DY) * SCALE;

  const a = -DX / RX;
  const b = -DY / RY;
  const phi0 = Math.max(0, Math.atan2(b, a) - Math.PI / 2);
  const p0x = CX + RX * Math.cos(phi0);
  const p0y = CY + RY * Math.sin(phi0);

  const innerPath =
    `M ${CL} ${TOP_L} L ${CL} ${CY} A ${RX} ${RY} 0 0 0 ${p0x} ${p0y} L ${p0x + DX} ${p0y + DY} A ${RX} ${RY} 0 0 1 ${CL + DX} ${CY + DY} L ${CL + DX} ${TOP_L + DY} Z`;
  const sideWallPath = `M ${R} ${TOP_R} L ${R + DX} ${TOP_R + DY} L ${R + DX} ${BOT + DY} L ${R} ${BOT} Z`;
  const leftLedgePath = `M ${L} ${TOP_L} L ${CL} ${TOP_L} L ${CL + DX} ${TOP_L + DY} L ${L + DX} ${TOP_L + DY} Z`;
  const rightLedgePath = `M ${CR} ${TOP_R} L ${R} ${TOP_R} L ${R + DX} ${TOP_R + DY} L ${CR + DX} ${TOP_R + DY} Z`;
  const frontPath =
    `M ${L} ${BOT} L ${L} ${TOP_L} L ${CL} ${TOP_L} L ${CL} ${CY} A ${RX} ${RY} 0 0 0 ${CR} ${CY} L ${CR} ${TOP_R} L ${R} ${TOP_R} L ${R} ${BOT} Z`;

  const idBg = `th-bg-${variant}`;
  const idFront = `th-front-${variant}`;
  const idInner = `th-inner-${variant}`;
  const idSide = `th-side-${variant}`;
  const idRound = `th-round-${variant}`;
  const idArc = `th-arc-${variant}`;

  const seam = { strokeWidth: 1, strokeLinejoin: 'round' as const };

  return (
    <svg viewBox="0 0 400 400" className="w-full h-full animate-in fade-in duration-300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Pochwyt frontu Sora, widok pod kątem z góry">
      <defs>
        <radialGradient id={idBg} cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor={bgCenter} />
          <stop offset="100%" stopColor={bgEdge} />
        </radialGradient>
        <linearGradient id={idFront} gradientUnits="userSpaceOnUse" x1="0" y1={TOP_L} x2="0" y2={CY + RY + 140}>
          <stop offset="0%" stopColor={frontTop} />
          <stop offset="100%" stopColor={frontBottom} />
        </linearGradient>
        <linearGradient id={idInner} gradientUnits="userSpaceOnUse" x1="0" y1={TOP_L + DY} x2="0" y2={CY + RY}>
          <stop offset="0%" stopColor={innerBack} />
          <stop offset="100%" stopColor={innerFront} />
        </linearGradient>
        <linearGradient id={idSide} gradientUnits="userSpaceOnUse" x1="0" y1={TOP_R + DY} x2="0" y2={BOT - 100}>
          <stop offset="0%" stopColor={sideTop} />
          <stop offset="100%" stopColor={sideBottom} />
        </linearGradient>
        <filter id={idRound} filterUnits="userSpaceOnUse" x="-40" y="-40" width="480" height="480" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceAlpha" stdDeviation={ROUND} result="blurA" />
          <feColorMatrix in="blurA" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 12 -5.5" result="shape" />
          <feComposite in="SourceGraphic" in2="shape" operator="in" />
        </filter>
        <clipPath id={idArc} clipPathUnits="userSpaceOnUse">
          <rect x={CL - 4} y={Math.min(TOP_L, TOP_R) - 10} width={CR - CL + 8} height={CY + RY - Math.min(TOP_L, TOP_R) + 50} />
        </clipPath>
      </defs>

      <rect width="400" height="400" fill={`url(#${idBg})`} />

      <g filter={`url(#${idRound})`}>
        <g transform={`translate(${tx} ${ty}) scale(${SCALE})`}>
          <path d={innerPath} fill={`url(#${idInner})`} stroke={`url(#${idInner})`} {...seam} />
          <path d={sideWallPath} fill={`url(#${idSide})`} stroke={`url(#${idSide})`} {...seam} />
          <path d={leftLedgePath} fill={ledge} stroke={ledge} {...seam} />
          <path d={rightLedgePath} fill={ledge} stroke={ledge} {...seam} />
          <path d={frontPath} fill={`url(#${idFront})`} stroke={`url(#${idFront})`} {...seam} />
        </g>
      </g>
      <g transform={`translate(${tx} ${ty}) scale(${SCALE})`}>
        <path d={frontPath} fill={`url(#${idFront})`} clipPath={`url(#${idArc})`} />
      </g>
    </svg>
  );
};


/**
 * Detal ukrytego uchwytu Ombra.
 */
const HiddenHandleDetail: React.FC<{ variant: MaterialVariant }> = ({ variant }) => {
  const baseColors: Record<MaterialVariant, string> = {
    lithos: '#D3CCC3',
    azure: '#5c7a8c',
    magma: '#5D4037',
    bazalt: '#212121',
    tundra: '#8E918F',
    lumina: '#EAE6E1'
  };
  const base = baseColors[variant] ?? baseColors.lithos;
  const isDark = variant === 'bazalt' || variant === 'magma';

  const frontTop = isDark ? mix(base, '#ffffff', 0.12) : mix(base, '#ffffff', 0.10);
  const frontBottom = isDark ? mix(base, '#ffffff', 0.04) : mix(base, '#000000', 0.05);
  const ledge = isDark ? mix(base, '#ffffff', 0.26) : mix(base, '#ffffff', 0.30);
  const sideTop = isDark ? mix(base, '#ffffff', 0.04) : mix(base, '#000000', 0.22);
  const sideBottom = isDark ? mix(base, '#000000', 0.15) : mix(base, '#000000', 0.34);
  const innerBack = isDark ? mix(base, '#000000', 0.25) : mix(base, '#000000', 0.40);
  const innerFront = isDark ? mix(base, '#ffffff', 0.08) : mix(base, '#000000', 0.10);
  const bgCenter = isDark ? '#443c35' : '#3a332e';
  const bgEdge = isDark ? '#1f1b18' : '#171310';

  const THICK = 130;
  const LEN = 900;
  const BOT = 1250;
  const NOTCH_RATIO = 0.68;
  const ANGLE_DEG = 38.7;
  const SCALE = 0.25;
  const TOP_SCREEN = 140;
  const ROUND = 1.2;
  const NOTCH_DEPTH = 1.14;
  const NOTCH_LIFT = 0.67;

  const L = 40;
  const WALL = (THICK * (1 - NOTCH_RATIO)) / 2.7;
  const R = L + THICK;
  const CL = L + WALL;
  const CR = R - WALL;
  const TOP = 195;
  const RX = (CR - CL) / 2;
  const RY = RX * NOTCH_DEPTH;
  const S = RX * NOTCH_LIFT;
  const CX = (CL + CR) / 2;
  const CY = TOP + S;

  const ang = (ANGLE_DEG * Math.PI) / 180;
  const DX = LEN * Math.cos(ang);
  const DY = -LEN * Math.sin(ang);

  const tx = 200 - ((L + R + DX) / 2) * SCALE;
  const ty = TOP_SCREEN - (TOP + DY) * SCALE;

  const a = -DX / RX;
  const b = -DY / RY;
  const phi0 = Math.max(0, Math.atan2(b, a) - Math.PI / 2);
  const p0x = CX + RX * Math.cos(phi0);
  const p0y = CY + RY * Math.sin(phi0);

  const innerPath =
    `M ${CL} ${TOP} L ${CL} ${CY} A ${RX} ${RY} 0 0 0 ${p0x} ${p0y} L ${p0x + DX} ${p0y + DY} A ${RX} ${RY} 0 0 1 ${CL + DX} ${CY + DY} L ${CL + DX} ${TOP + DY} Z`;
  const sideWallPath = `M ${R} ${TOP} L ${R + DX} ${TOP + DY} L ${R + DX} ${BOT + DY} L ${R} ${BOT} Z`;
  const leftLedgePath = `M ${L} ${TOP} L ${CL} ${TOP} L ${CL + DX} ${TOP + DY} L ${L + DX} ${TOP + DY} Z`;
  const rightLedgePath = `M ${CR} ${TOP} L ${R} ${TOP} L ${R + DX} ${TOP + DY} L ${CR + DX} ${TOP + DY} Z`;
  const frontPath =
    `M ${L} ${BOT} L ${L} ${TOP} L ${CL} ${TOP} L ${CL} ${CY} A ${RX} ${RY} 0 0 0 ${CR} ${CY} L ${CR} ${TOP} L ${R} ${TOP} L ${R} ${BOT} Z`;

  const idBg = `hh-bg-${variant}`;
  const idFront = `hh-front-${variant}`;
  const idInner = `hh-inner-${variant}`;
  const idSide = `hh-side-${variant}`;
  const idRound = `hh-round-${variant}`;
  const idArc = `hh-arc-${variant}`;

  const seam = { strokeWidth: 1, strokeLinejoin: 'round' as const };

  return (
    <svg viewBox="0 0 400 400" className="w-full h-full animate-in fade-in duration-300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ukryty uchwyt frontu Ombra, widok pod kątem z góry">
      <defs>
        <radialGradient id={idBg} cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor={bgCenter} />
          <stop offset="100%" stopColor={bgEdge} />
        </radialGradient>
        <linearGradient id={idFront} gradientUnits="userSpaceOnUse" x1="0" y1={TOP} x2="0" y2={CY + RY + 140}>
          <stop offset="0%" stopColor={frontTop} />
          <stop offset="100%" stopColor={frontBottom} />
        </linearGradient>
        <linearGradient id={idInner} gradientUnits="userSpaceOnUse" x1="0" y1={TOP + DY} x2="0" y2={CY + RY}>
          <stop offset="0%" stopColor={innerBack} />
          <stop offset="100%" stopColor={innerFront} />
        </linearGradient>
        <linearGradient id={idSide} gradientUnits="userSpaceOnUse" x1="0" y1={TOP + DY} x2="0" y2={BOT - 100}>
          <stop offset="0%" stopColor={sideTop} />
          <stop offset="100%" stopColor={sideBottom} />
        </linearGradient>
        <filter id={idRound} filterUnits="userSpaceOnUse" x="-40" y="-40" width="480" height="480" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceAlpha" stdDeviation={ROUND} result="blurA" />
          <feColorMatrix in="blurA" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 12 -5.5" result="shape" />
          <feComposite in="SourceGraphic" in2="shape" operator="in" />
        </filter>
        <clipPath id={idArc} clipPathUnits="userSpaceOnUse">
          <rect x={CL - 4} y={TOP} width={CR - CL + 8} height={S + RY + 40} />
        </clipPath>
      </defs>

      <rect width="400" height="400" fill={`url(#${idBg})`} />

      <g filter={`url(#${idRound})`}>
        <g transform={`translate(${tx} ${ty}) scale(${SCALE})`}>
          <path d={innerPath} fill={`url(#${idInner})`} stroke={`url(#${idInner})`} {...seam} />
          <path d={sideWallPath} fill={`url(#${idSide})`} stroke={`url(#${idSide})`} {...seam} />
          <path d={leftLedgePath} fill={ledge} stroke={ledge} {...seam} />
          <path d={rightLedgePath} fill={ledge} stroke={ledge} {...seam} />
          <path d={frontPath} fill={`url(#${idFront})`} stroke={`url(#${idFront})`} {...seam} />
        </g>
      </g>
      <g transform={`translate(${tx} ${ty}) scale(${SCALE})`}>
        <path d={frontPath} fill={`url(#${idFront})`} clipPath={`url(#${idArc})`} />
      </g>
    </svg>
  );
};

/**
 * Detal ryflowania Vela (półwałek)
 * Półwałki biegną po DŁUGIM boku (wyciągnięte pionowo, a płyta schodzi na prawo).
 */
const HalfRoundDetail: React.FC<{ variant: MaterialVariant }> = ({ variant }) => {
  const baseColors: Record<MaterialVariant, string> = {
    lithos: '#D3CCC3',
    azure: '#5c7a8c',
    magma: '#5D4037',
    bazalt: '#212121',
    tundra: '#8E918F',
    lumina: '#EAE6E1'
  };
  const base = baseColors[variant] ?? baseColors.lithos;
  const isDark = variant === 'bazalt' || variant === 'magma';

  // --- Kolory ---
  const frontTop = isDark ? mix(base, '#ffffff', 0.12) : mix(base, '#ffffff', 0.10);
  const frontBottom = isDark ? mix(base, '#ffffff', 0.04) : mix(base, '#000000', 0.05);
  const ledge = isDark ? mix(base, '#ffffff', 0.38) : mix(base, '#ffffff', 0.45);
  const wallMid = isDark ? mix(base, '#000000', 0.45) : mix(base, '#000000', 0.34);

  const bgCenter = isDark ? '#443c35' : '#3a332e';
  const bgEdge = isDark ? '#1f1b18' : '#171310';

  // --- Siła cieniowania półwałków (do strojenia) ---
  const HILITE = isDark ? 0.34 : 0.55;   // połysk
  const SHADOW = isDark ? 0.60 : 0.42;   // cień po stronie odwróconej od światła
  const EDGE_AO = isDark ? 0.30 : 0.22;  // zaciemnienie przy szczelinie

  // --- Parametry do strojenia ---
  const THICK = 15;    // grubość płyty
  const COUNT = 19;    // liczba półwałków
  const FLUTE = 11;    // szerokość półwałka
  const GAP = 1;       // szczelina
  const RAD = FLUTE / 2;
  const HEIGHT = 320;  // wysokość frontu (i tak ucinana przez kadr)

  // Pozycja w kadrze (viewBox 400x400)
  const AX = 105;
  const AY = 262;

  // --- Perspektywa: głębia = wektor (600, -480) ---
  const DX = 600;
  const DY = -480;
  const dirLen = Math.hypot(DX, DY);
  const ux = DX / dirLen;
  const uy = DY / dirLen;

  // Front zaczyna i kończy się pełnym półwałkiem
  const LEN = COUNT * FLUTE + (COUNT - 1) * GAP;

  // Płaszczyzna ściany z ryflami
  const WX = AX + THICK;

  // Punkt na ścianie: s = odległość wzdłuż frontu, b = wypukłość półwałka
  const P = (s: number, b: number): [number, number] => [WX + s * ux + b, AY + s * uy];

  const fmt = (n: number) => n.toFixed(2);
  const poly = (pts: [number, number][]) =>
    'M ' + pts.map((p) => `${fmt(p[0])} ${fmt(p[1])}`).join(' L ');

  // Półwałek widać tylko do krawędzi sylwetki
  const thetaVis = Math.PI - Math.atan(1 / ux);
  const STEPS = 18;

  const curve = (i: number, t0: number, t1: number): [number, number][] => {
    const sc = i * (FLUTE + GAP) + RAD;
    return Array.from({ length: STEPS + 1 }, (_, k) => {
      const th = t0 + ((t1 - t0) * k) / STEPS;
      return P(sc - RAD * Math.cos(th), RAD * Math.sin(th));
    });
  };

  const flutes = Array.from({ length: COUNT }, (_, i) => {
    const vis = curve(i, 0, thetaVis);
    const first = vis[0];
    const last = vis[vis.length - 1];
    return {
      d:
        poly(vis) +
        ` L ${fmt(last[0])} ${fmt(last[1] + HEIGHT)}` +
        ` L ${fmt(first[0])} ${fmt(first[1] + HEIGHT)} Z`,
      x1: first[0],
      x2: last[0]
    };
  });

  // --- Płaszczyzna szczelin (tło pod półwałkami) ---
  const wallPath =
    `M ${WX} ${AY} L ${fmt(WX + LEN * ux)} ${fmt(AY + LEN * uy)} ` +
    `L ${fmt(WX + LEN * ux)} ${fmt(AY + LEN * uy + HEIGHT)} L ${WX} ${AY + HEIGHT} Z`;

  // --- Górna powierzchnia: JEDEN kształt z profilem półwałków ---
  const profileReverse: [number, number][] = [];
  for (let i = COUNT - 1; i >= 0; i--) {
    profileReverse.push(...curve(i, Math.PI, 0));
  }
  const ledgePath =
    `M ${AX} ${AY} L ${fmt(AX + LEN * ux)} ${fmt(AY + LEN * uy)} ` +
    profileReverse.map((p) => `L ${fmt(p[0])} ${fmt(p[1])}`).join(' ') +
    ' Z';

  // --- Przekrój czołowy (lewa ściana) ---
  const endFacePath = `M ${AX} ${AY} L ${WX} ${AY} L ${WX} ${AY + HEIGHT} L ${AX} ${AY + HEIGHT} Z`;

  const idBg = `hr-bg-${variant}`;
  const idFront = `hr-front-${variant}`;
  const idShade = (i: number) => `hr-shade-${variant}-${i}`;

  return (
    <svg
      viewBox="0 0 400 400"
      className="w-full h-full animate-in fade-in duration-300"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Detal frontu Vela: półwałki 10 mm ze szczeliną 1 mm, widok pod kątem z góry"
    >
      <defs>
        <radialGradient id={idBg} cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor={bgCenter} />
          <stop offset="100%" stopColor={bgEdge} />
        </radialGradient>

        {/* Pionowy gradient bazowy (ten sam dla przekroju i półwałków) */}
        <linearGradient id={idFront} gradientUnits="userSpaceOnUse" x1="0" y1={AY} x2="0" y2="400">
          <stop offset="0%" stopColor={frontTop} />
          <stop offset="100%" stopColor={frontBottom} />
        </linearGradient>

        {/* Osobny gradient walcowy dla KAŻDEGO półwałka, liczony po jego szerokości */}
        {flutes.map((fl, i) => (
          <linearGradient
            key={i}
            id={idShade(i)}
            gradientUnits="userSpaceOnUse"
            x1={fl.x1}
            y1="0"
            x2={fl.x2}
            y2="0"
          >
            <stop offset="0%" stopColor="#000000" stopOpacity={EDGE_AO} />
            <stop offset="14%" stopColor="#ffffff" stopOpacity={HILITE * 0.35} />
            <stop offset="30%" stopColor="#ffffff" stopOpacity={HILITE} />
            <stop offset="50%" stopColor="#ffffff" stopOpacity={HILITE * 0.15} />
            <stop offset="68%" stopColor="#000000" stopOpacity={SHADOW * 0.35} />
            <stop offset="100%" stopColor="#000000" stopOpacity={SHADOW} />
          </linearGradient>
        ))}
      </defs>

      <rect width="400" height="400" fill={`url(#${idBg})`} />

      {/* Tło szczelin */}
      <path d={wallPath} fill={wallMid} />

      {/* Półwałki: od najdalszego do najbliższego */}
      {[...flutes]
        .map((fl, i) => ({ fl, i }))
        .reverse()
        .map(({ fl, i }) => (
          <g key={i}>
            <path d={fl.d} fill={`url(#${idFront})`} />
            <path d={fl.d} fill={`url(#${idShade(i)})`} />
          </g>
        ))}

      {/* Górna płaszczyzna z profilem półwałków - jeden kształt */}
      <path d={ledgePath} fill={ledge} stroke={ledge} strokeWidth={1} strokeLinejoin="round" />

      {/* Przekrój czołowy - na wierzchu */}
      <path d={endFacePath} fill={`url(#${idFront})`} stroke={`url(#${idFront})`} strokeWidth={1} strokeLinejoin="round" />
    </svg>
  );
};

const FrontBacking: React.FC<{ profile: string; className?: string; children: React.ReactNode }> = ({ profile, className = '', children }) => {
  const isGlass = profile === 'glass-frame' || profile === 'mullion-frame';
  const isLattice = profile === 'lattice-frame';

  if (isLattice) {
    return (
      <div className={`w-full h-full rounded-sm overflow-hidden relative bg-[#2A2522] ${className}`}>
        <div className="absolute inset-0 shadow-[inset_0_2px_8px_rgba(0,0,0,0.8)] pointer-events-none z-0" />
        <div className="relative z-10 w-full h-full">
          {children}
        </div>
      </div>
    );
  }

  const background = isGlass ? 'linear-gradient(135deg, #DCEBF7, #BFD8EC)' : '#F7F4EF';

  return (
    <div className={`w-full h-full rounded-sm overflow-hidden ${className}`} style={{ background }}>
      {children}
    </div>
  );
};

export const CatalogPage: React.FC = () => {
  const [selectedFront, setSelectedFront] = useState<CatalogItem | null>(null);
  const [activeVariant, setActiveVariant] = useState<MaterialVariant>('lithos');

  useEffect(() => {
    document.title = "Katalog PDF | mores";
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (selectedFront) {
      setActiveVariant(selectedFront.variant);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [selectedFront]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedFront) setSelectedFront(null);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedFront]);

  const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setSelectedFront(null);
    setTimeout(() => {
      scrollToSection('#kontakt');
    }, 150);
  };

  return (
    <div className="pt-16 md:pt-24 pb-24 md:pb-32 bg-night min-h-screen">

      {/* {/* --- MODAL DETALU FRONTU --- */}
      {selectedFront && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-night/90 backdrop-blur-sm transition-opacity duration-300"
          onClick={() => setSelectedFront(null)}
        >
          <div className="min-h-full flex items-center justify-center p-3 sm:p-6 md:p-8">
            <div
              className="relative w-full max-w-6xl bg-surface rounded-sm shadow-2xl flex flex-col md:flex-row overflow-hidden animate-in fade-in zoom-in-95 duration-300 border border-line-dark"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedFront(null)}
                className="absolute top-3 right-3 md:top-6 md:right-6 p-2 text-ivory hover:text-copper transition-colors z-50 bg-surface-2 backdrop-blur-md rounded-full border border-line-dark outline-none focus-visible:ring-2 focus-visible:ring-copper shadow-sm cursor-pointer"
                aria-label="Zamknij podgląd"
              >
                <XIcon className="w-6 h-6 md:w-7 md:h-7" aria-hidden="true" />
              </button>

              {/* LEWA STRONA: Grafika i Swatche */}
              <div className="w-full md:w-1/2 bg-night px-6 pt-14 pb-8 md:px-10 md:py-12 lg:px-14 lg:py-14 relative flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-line-dark">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(184,107,62,0.12),transparent_70%)] pointer-events-none" />

                {/* Kontener frontu z zapasem na lupę, żeby nic się nie ucinało */}
                <div className="relative w-full max-w-[260px] sm:max-w-[300px] md:max-w-[340px] lg:max-w-[380px] pt-10 pr-10 sm:pt-12 sm:pr-12 md:pt-14 md:pr-14 flex items-center justify-center">
                  <div className="relative w-full max-w-[170px] sm:max-w-[200px] md:max-w-[220px] lg:max-w-[260px] aspect-[3/4] rounded-sm shadow-[0_20px_40px_rgba(0,0,0,0.8)]">
                    <FrontBacking profile={selectedFront.profile}>
                      <MaterialPanel variant={activeVariant} profile={selectedFront.profile} className="w-full h-full rounded-sm transition-all duration-300" />
                    </FrontBacking>

                    {/* Lupa powiększająca osadzona w bezpiecznym obszarze */}
                    <div className="absolute -top-10 -right-10 sm:-top-12 sm:-right-12 md:-top-14 md:-right-14 w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44 lg:w-52 lg:h-52 z-20 pointer-events-none">
                      <div className="w-full h-full rounded-full border-[4px] md:border-[6px] border-line-dark shadow-2xl overflow-hidden bg-surface flex items-center justify-center relative">
                        {selectedFront.detailGraphic ? (
                          <>
                            {selectedFront.detailGraphic === 'half-round' && (
                              <HalfRoundDetail key={activeVariant} variant={activeVariant} />
                            )}
                            {selectedFront.detailGraphic === 'hidden-handle' && (
                              <HiddenHandleDetail key={activeVariant} variant={activeVariant} />
                            )}
                            {selectedFront.detailGraphic === 'top-handle' && (
                              <TopHandleDetail key={activeVariant} variant={activeVariant} />
                            )}
                          </>
                        ) : (
                          <div className="absolute inset-0">
                            <div
                              className="absolute left-1/2 top-1/2 w-[170px] sm:w-[200px] md:w-[220px] lg:w-[260px] aspect-[3/4] rounded-sm"
                              style={{
                                transformOrigin: `${selectedFront.zoomX ?? 125}% ${selectedFront.zoomY ?? -25}%`,
                                transform: `translate(${-(selectedFront.zoomX ?? 125)}%, ${-(selectedFront.zoomY ?? -25)}%) scale(${selectedFront.zoomScale ?? 2.8})`
                              }}
                            >
                              <FrontBacking profile={selectedFront.profile}>
                                <MaterialPanel
                                  variant={activeVariant}
                                  profile={selectedFront.profile}
                                  className="w-full h-full"
                                />
                              </FrontBacking>
                            </div>
                          </div>
                        )}
                      </div>

                      {selectedFront.detailGraphic && selectedFront.detailLabel && (
                        <div className="absolute left-1/2 -translate-x-1/2 -top-2.5 sm:-top-3 bg-night/90 border border-line-dark backdrop-blur-sm rounded-full px-2.5 md:px-3 py-0.5 z-30 shadow-md">
                          <span className="text-[7px] sm:text-[8px] md:text-[9px] uppercase tracking-wider font-semibold text-ivory whitespace-nowrap block">
                            {selectedFront.detailLabel}
                          </span>
                        </div>
                      )}
                    </div>
                        </>
                      ) : (
                        <div className="absolute inset-0">
                          <div
                            className="absolute left-1/2 top-1/2 w-[170px] sm:w-[200px] md:w-[220px] lg:w-[260px] aspect-[3/4] rounded-sm"
                            style={{
                              transformOrigin: `${selectedFront.zoomX ?? 125}% ${selectedFront.zoomY ?? -25}%`,
                              transform: `translate(${-(selectedFront.zoomX ?? 125)}%, ${-(selectedFront.zoomY ?? -25)}%) scale(${selectedFront.zoomScale ?? 2.8})`
                            }}
                          >
                            <FrontBacking profile={selectedFront.profile}>
                              <MaterialPanel
                                variant={activeVariant}
                                profile={selectedFront.profile}
                                className="w-full h-full"
                              />
                            </FrontBacking>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* SEKCJA Z WARIANTAMI KOLORYSTYCZNYMI */}
                <div className="relative z-10 mt-8 md:mt-10 flex gap-4 md:gap-5 items-center justify-center w-full">
                  {colorOptions.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setActiveVariant(opt.id)}
                      className="group relative flex flex-col items-center gap-2 outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2 focus-visible:ring-offset-night rounded-sm cursor-pointer"
                      title={opt.name}
                      aria-label={`Wybierz kolor ${opt.name}`}
                    >
                      <span
                        className={`w-10 h-10 md:w-12 md:h-12 rounded-sm border-[2px] transition-all duration-300 flex items-center justify-center ${opt.bgClass} ${
                          activeVariant === opt.id
                            ? 'border-copper scale-115 shadow-[0_0_20px_rgba(184,107,62,0.5)] z-10'
                            : 'border-line-dark/50 hover:border-gold/50'
                        }`}
                      >
                        <span className="w-full h-full block rounded-[2px] shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)]" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* PRAWA STRONA: Teksty */}
              <div className="w-full md:w-1/2 p-6 sm:p-8 md:p-12 lg:p-16 flex flex-col justify-center text-center md:text-left">
                <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-ivory mb-2 md:mb-3">
                  {selectedFront.title}
                </h2>
                <p className="text-[10px] md:text-[11px] uppercase tracking-widest font-semibold text-gold mb-5 md:mb-8">
                  {selectedFront.desc}
                </p>

                <p className="text-ivory/70 font-light leading-relaxed mb-8 md:mb-10 text-sm sm:text-base lg:text-lg text-left">
                  {selectedFront.longDesc}
                </p>

                <a
                  href="#kontakt"
                  onClick={handleContactClick}
                  className="bg-[linear-gradient(135deg,var(--color-copper),var(--color-gold))] text-night px-7 py-3.5 md:px-10 md:py-4 text-[14px] md:text-[15px] font-medium hover:brightness-110 transition-all rounded-sm inline-block w-max mx-auto md:mx-0 shadow-[0_0_20px_rgba(184,107,62,0.15)] hover:shadow-[0_0_30px_rgba(184,107,62,0.25)] outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                >
                  Zapytaj o ten front
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- GŁÓWNY WIDOK KATALOGU --- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <header className="mb-16 md:mb-20 flex flex-col lg:flex-row lg:justify-between lg:items-end gap-10">
          <Reveal className="lg:w-1/2">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-8 h-[1px] bg-copper" />
              <span className="text-[11px] uppercase tracking-widest font-semibold text-gold">
                Wzory i wykończenia
              </span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl text-ivory mb-6">Katalog frontów</h1>
            <p className="text-ivory/70 text-lg font-light leading-relaxed">
              Poznaj nasze propozycje frezowań i wykończeń dla Twoich projektów.
            </p>
          </Reveal>
          <Reveal delay={100} className="flex flex-col sm:flex-row gap-6">
            <a
              href="/katalog.pdf"
              download="Mores_Katalog_Frontow_2026.pdf"
              className="flex items-center justify-center gap-2 px-6 py-4 border border-line-dark text-ivory/70 hover:text-copper hover:border-copper/50 transition-colors bg-transparent rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-copper"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
              </svg>
              Pobierz katalog
            </a>
          </Reveal>
        </header>

        <section className="mb-24">
          <Reveal>
            <div className="flex justify-between items-end mb-10 hairline-dark-b pb-6">
              <div>
                <h2 className="font-serif text-3xl md:text-4xl text-ivory">Baza wykończeń</h2>
                <p className="text-ivory/60 font-light mt-4">Poglądowe zestawienie frezowań, fornirów i powłok lakierniczych.</p>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-4 gap-y-10 lg:gap-x-6 lg:gap-y-12">
            {catalogFronts.map((item, idx) => (
              <Reveal key={idx} delay={(idx % 6) * 50} variant="slide-up">
                <button
                  className="group cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-4 focus-visible:ring-offset-night rounded-sm text-left w-full block"
                  onClick={() => setSelectedFront(item)}
                >
                  <div className="w-full aspect-[3/4] rounded-sm transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2 relative flex items-center justify-center bg-surface-2/30 shadow-[0_10px_20px_rgba(0,0,0,0.4)] group-hover:shadow-[0_15px_30px_rgba(0,0,0,0.6)]">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(184,107,62,0.08),transparent_70%)] pointer-events-none scale-150" />

                    <FrontBacking profile={item.profile} className="relative z-10">
                      <MaterialPanel
                        variant={item.variant}
                        profile={item.profile}
                        className="w-full h-full rounded-sm"
                      />
                    </FrontBacking>
                  </div>
                  <div className="mt-4 hairline-dark-t pt-3 flex flex-col gap-1">
                    <h3 className="font-serif text-lg text-ivory transition-colors duration-300 group-hover:text-copper">
                      {item.title}
                    </h3>
                    <p className="text-[10px] uppercase tracking-widest font-bold text-muted-dark mt-1">
                      {item.desc}
                    </p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="grid lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-6 hairline-dark-t">
            <Reveal>
              <h2 className="font-serif text-3xl text-ivory mb-10 pt-8">Jak złożyć zamówienie?</h2>
            </Reveal>
            <div className="space-y-0">
              {[
                { title: "Wybierz wzór", desc: "Zwróć uwagę na głębokość frezu oraz opcje uchwytów wpuszczanych." },
                { title: "Wybierz wykończenie", desc: "Oferujemy mat, półmat oraz wysoki połysk. Każdy front może być przygotowany również w surowym MDF." },
                { title: "Wyślij zapytanie", desc: "Podaj nazwę frontu i zestawienie formatek do szybkiej wyceny." }
              ].map((step, idx) => (
                <Reveal key={idx} delay={idx * 100}>
                  <div className="group relative flex gap-8 py-8 hairline-dark-b hover:bg-surface-2 transition-colors duration-500 px-4 -mx-4">
                    <div className="absolute top-[-1px] left-0 right-0 h-[1px] bg-copper scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)]" />
                    <span className="flex-shrink-0 font-serif text-3xl text-ivory/10 transition-colors duration-500 group-hover:text-copper mt-[-4px]">
                      0{idx + 1}
                    </span>
                    <div>
                      <h3 className="font-serif text-xl text-ivory mb-2 transition-colors duration-500 group-hover:text-copper">{step.title}</h3>
                      <p className="text-ivory/70 font-light leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={200}>
              <div className="bg-surface p-12 md:p-16 relative overflow-hidden flex flex-col justify-center rounded-sm border border-line-dark shadow-2xl">
                <div className="absolute inset-0 bg-rings text-ivory opacity-5 pointer-events-none" aria-hidden="true" />
                <div className="absolute inset-0 bg-grain mix-blend-overlay opacity-10 pointer-events-none" aria-hidden="true" />

                <div className="relative z-10">
                  <h3 className="font-serif text-3xl text-ivory mb-6">Potrzebujesz wyceny konkretnych wzorów?</h3>
                  <p className="mb-10 text-ivory/70 font-light leading-relaxed">
                    Skopiuj nazwy wzorów z katalogu, dodaj wymiary i prześlij zapytanie do naszego zespołu za pomocą formularza.
                  </p>
                  <a
                    href="#kontakt"
                    onClick={handleContactClick}
                    className="inline-block bg-[linear-gradient(135deg,var(--color-copper),var(--color-gold))] text-night px-8 py-4 text-[15px] font-medium hover:brightness-110 transition-all rounded-sm shadow-[0_0_20px_rgba(184,107,62,0.15)] hover:shadow-[0_0_30px_rgba(184,107,62,0.25)] outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                  >
                    Przejdź do formularza
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

      </div>
    </div>
  );
};