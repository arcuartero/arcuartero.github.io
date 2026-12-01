import { useEffect, useRef, useState } from "react";
import { Bookmark, ChevronRight, Heart, Home, MessageCircle, MoreHorizontal, Search, Send, Trees, Truck, Wrench } from "lucide-react";
import { useLanguage, type Language } from "@/contexts/LanguageContext";

// Illustrative ads for fictitious local businesses (decorative: hidden from screen readers).
interface Ad {
  query: string;
  business: string;
  domain: string;
  headline: string;
  description: string;
  cta: string;
}

const VISUALS = [
  { icon: Truck, photo: "/img/ads/mudanzas.webp", bg: "from-orange-400 to-amber-300", badge: "bg-orange-100 text-orange-700" },
  { icon: Home, photo: "/img/ads/tejados.webp", bg: "from-rose-600 to-orange-400", badge: "bg-rose-100 text-rose-700" },
  { icon: Wrench, photo: "/img/ads/fontaneria.webp", bg: "from-sky-500 to-cyan-300", badge: "bg-sky-100 text-sky-700" },
  { icon: Trees, photo: "/img/ads/jardin.webp", bg: "from-emerald-600 to-lime-400", badge: "bg-emerald-100 text-emerald-700" },
];

const ADS: Record<Language, { sponsored: string; ads: Ad[] }> = {
  fr: {
    sponsored: "Sponsorisé",
    ads: [
      { query: "déménageur luxembourg", business: "Lefort Déménagements", domain: "www.lefort-demenagements.lu", headline: "Déménagement clé en main", description: "Devis gratuit en 24 h. Emballage, transport et garde-meubles.", cta: "Demander un devis" },
      { query: "réparation toiture", business: "Martin Toitures", domain: "www.martin-toitures.lu", headline: "Toiture réparée sous 48 h", description: "Couvreur certifié : fuites, tuiles et zinguerie.", cta: "Être rappelé" },
      { query: "plombier urgence", business: "Plomberie Weber", domain: "www.plomberie-weber.lu", headline: "Plombier 7j/7", description: "Fuite, chauffe-eau, débouchage. Prix annoncé avant intervention.", cta: "Appeler maintenant" },
      { query: "paysagiste près de chez moi", business: "Jardins Schmit", domain: "www.jardins-schmit.lu", headline: "Votre jardin, sans effort", description: "Création et entretien d’espaces verts. Visite gratuite.", cta: "Réserver une visite" },
    ],
  },
  es: {
    sponsored: "Patrocinado",
    ads: [
      { query: "empresa de mudanzas", business: "Mudanzas Ortega", domain: "www.mudanzas-ortega.es", headline: "Mudanzas sin estrés", description: "Presupuesto gratis en 24 h. Embalaje, transporte y guardamuebles.", cta: "Pedir presupuesto" },
      { query: "reparación de tejados", business: "Tejados Martín", domain: "www.tejados-martin.es", headline: "Tu tejado reparado en 48 h", description: "Goteras, tejas y canalones. Técnicos certificados.", cta: "Que me llamen" },
      { query: "fontanero urgente", business: "Fontanería Ruiz", domain: "www.fontaneria-ruiz.es", headline: "Fontanero 24 h", description: "Fugas, termos y atascos. Precio cerrado antes de empezar.", cta: "Llamar ahora" },
      { query: "jardinero cerca de mí", business: "Jardines Molina", domain: "www.jardines-molina.es", headline: "Tu jardín, sin esfuerzo", description: "Diseño y mantenimiento de jardines. Visita gratuita.", cta: "Reservar visita" },
    ],
  },
  en: {
    sponsored: "Sponsored",
    ads: [
      { query: "removal company near me", business: "Swift Removals", domain: "www.swift-removals.co.uk", headline: "Stress-free home moves", description: "Free quote in 24 h. Packing, transport and storage.", cta: "Get a quote" },
      { query: "roof repair", business: "Martin Roofing", domain: "www.martin-roofing.co.uk", headline: "Roof fixed within 48 h", description: "Leaks, tiles and gutters. Certified roofers.", cta: "Request a call" },
      { query: "emergency plumber", business: "Weber Plumbing", domain: "www.weber-plumbing.co.uk", headline: "Plumber 7 days a week", description: "Leaks, boilers, blockages. Price agreed upfront.", cta: "Call now" },
      { query: "gardener near me", business: "Green Leaf Gardens", domain: "www.greenleaf-gardens.co.uk", headline: "Your garden, effortless", description: "Garden design and maintenance. Free visit.", cta: "Book a visit" },
    ],
  },
};

// Decorative local map behind the ads (deterministic so server and client render the same).
const MAP_BLOCKS = (() => {
  let seed = 7;
  const rand = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  return Array.from({ length: 70 }, () => ({
    x: 20 + rand() * 560,
    y: 20 + rand() * 460,
    w: 10 + rand() * 18,
    h: 7 + rand() * 12,
    r: -30 + rand() * 60,
  }));
})();

const ROADS = [
  "M-20 140 C 80 120, 140 200, 240 180 S 420 90, 620 130",
  "M-20 360 C 90 330, 170 420, 300 380 S 480 300, 620 340",
  "M120 -20 C 140 90, 90 180, 150 270 S 210 420, 170 520",
  "M430 -20 C 400 80, 470 160, 440 250 S 380 400, 450 520",
  "M260 -20 C 280 120, 330 200, 300 300 S 300 430, 330 520",
  "M-20 250 C 120 260, 220 230, 300 250 S 480 280, 620 230",
];

const MapPin = ({ x, y, delay }: { x: string; y: string; delay: string }) => (
  <svg className="absolute map-pin" style={{ left: x, top: y, animationDelay: delay }} width="26" height="34" viewBox="0 0 26 34">
    <path d="M13 33 C 13 33 2 20 2 12 A 11 11 0 0 1 24 12 C 24 20 13 33 13 33 Z" fill="hsl(var(--accent))" />
    <circle cx="13" cy="12" r="4.5" fill="hsl(var(--primary))" />
  </svg>
);

const LocalMap = () => (
  <>
    <div className="pointer-events-none absolute -inset-x-16 -inset-y-12 z-0 local-map">
      <svg className="h-full w-full" viewBox="0 0 600 500" preserveAspectRatio="xMidYMid slice">
        {MAP_BLOCKS.map((b, i) => (
          <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} rx="2" transform={`rotate(${b.r.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)})`} fill="hsl(240 85% 66% / 0.45)" />
        ))}
        {ROADS.map((d) => (
          <g key={d}>
            <path d={d} fill="none" stroke="hsl(240 90% 60% / 0.85)" strokeWidth="15" strokeLinecap="round" />
            <path d={d} fill="none" stroke="hsl(232 100% 78% / 0.8)" strokeWidth="3" strokeLinecap="round" />
          </g>
        ))}
        <circle cx="470" cy="300" r="22" fill="none" stroke="hsl(240 90% 60% / 0.9)" strokeWidth="13" />
        <circle cx="470" cy="300" r="22" fill="none" stroke="hsl(232 100% 78% / 0.85)" strokeWidth="3" />
      </svg>
    </div>
    <div className="pointer-events-none absolute -inset-x-16 -inset-y-12 z-0">
      <MapPin x="24%" y="80%" delay="0s" />
      <MapPin x="91%" y="64%" delay="0.8s" />
      <MapPin x="16%" y="14%" delay="1.6s" />
      <MapPin x="62%" y="88%" delay="1.2s" />
    </div>
  </>
);

const ROTATE_MS = 4200;
const TYPE_MS = 55;

const HeroAdsMockup = () => {
  const { language } = useLanguage();
  const { sponsored, ads } = ADS[language];
  const [index, setIndex] = useState(0);
  // Server render shows the full query; typing animation starts on the client.
  const [typed, setTyped] = useState(ads[0].query.length);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useRef(false);

  useEffect(() => {
    reducedMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Warm the cache so the next photos appear without a flash.
    VISUALS.slice(1).forEach(({ photo }) => {
      const img = new Image();
      img.src = photo;
    });
  }, []);

  // Rotate businesses (paused on hover and when the user prefers reduced motion).
  useEffect(() => {
    if (paused || reducedMotion.current) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % ads.length), ROTATE_MS);
    return () => window.clearInterval(timer);
  }, [paused, ads.length]);

  // Type the search query for the current business.
  useEffect(() => {
    if (reducedMotion.current) return;
    setTyped(0);
    const length = ads[index].query.length;
    let count = 0;
    const timer = window.setInterval(() => {
      count += 1;
      setTyped(count);
      if (count >= length) window.clearInterval(timer);
    }, TYPE_MS);
    return () => window.clearInterval(timer);
  }, [index, ads]);

  const ad = ads[index];
  const visual = VISUALS[index % VISUALS.length];
  const Icon = visual.icon;

  return (
    <div
      className="relative mx-auto h-[360px] w-full max-w-[520px] sm:h-[430px] select-none"
      aria-hidden="true"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <LocalMap />

      {/* Google search ad */}
      <div className="absolute left-0 top-12 sm:top-16 z-10 w-[68%] -rotate-[4deg] rounded-2xl bg-white p-3.5 sm:p-4 text-left shadow-2xl shadow-navy/40">
        <div className="flex items-center gap-2 rounded-full border border-slate-200 px-3 py-2 shadow-sm">
          <svg viewBox="0 0 24 24" className="h-4 w-4 flex-shrink-0">
            <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.7z" />
            <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24z" />
            <path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6h-4a12 12 0 0 0 0 10.8l4-3.1z" />
            <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9z" />
          </svg>
          <span className="flex-1 truncate text-[13px] text-slate-800">
            {ad.query.slice(0, typed)}
            <span className="ml-px inline-block h-3.5 w-px translate-y-0.5 animate-pulse bg-slate-700" />
          </span>
          <Search className="h-4 w-4 text-primary" />
        </div>
        <div key={`g-${language}-${index}`} className="ad-swap">
          <p className="mt-3 text-[11px] font-bold text-slate-900">{sponsored}</p>
          <div className="mt-2 flex items-center gap-2">
            <span className={`flex h-7 w-7 items-center justify-center rounded-full ${visual.badge}`}>
              <Icon className="h-4 w-4" />
            </span>
            <div className="leading-tight min-w-0">
              <p className="truncate text-[12px] text-slate-800">{ad.business}</p>
              <p className="truncate text-[10px] text-slate-500">{ad.domain}</p>
            </div>
          </div>
          <p className="mt-2 text-[17px] sm:text-[19px] leading-snug text-[#1a0dab]">{ad.headline}</p>
          <p className="mt-1 text-[11.5px] leading-snug text-slate-600">{ad.description}</p>
          <div className="mt-3 space-y-1.5">
            <div className="h-2 w-11/12 rounded-full bg-slate-100" />
            <div className="h-2 w-8/12 rounded-full bg-slate-100" />
          </div>
        </div>
      </div>

      {/* Instagram ad in a phone */}
      <div className="absolute right-0 top-0 z-20 w-[47%] max-w-[230px] rotate-[6deg] rounded-[2.1rem] border-[6px] border-navy bg-white shadow-2xl shadow-navy/50 hero-phone">
        <div className="relative px-3 pt-2.5 pb-3">
          <div className="flex items-center justify-between text-[9px] font-bold text-slate-900">
            <span>10:24</span>
            <span className="h-3.5 w-14 rounded-full bg-navy" />
            <span className="flex gap-0.5"><span className="h-2 w-2 rounded-sm bg-slate-900" /><span className="h-2 w-3 rounded-sm bg-slate-900" /></span>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <span className="font-[cursive] text-[15px] font-semibold italic text-slate-900">Instagram</span>
            <span className="flex gap-2 text-slate-900"><Heart className="h-3.5 w-3.5" /><Send className="h-3.5 w-3.5" /></span>
          </div>
          <div key={`i-${language}-${index}`} className="ad-swap">
            <div className="mt-2 flex items-center gap-1.5">
              <span className={`flex h-6 w-6 items-center justify-center rounded-full ${visual.badge}`}>
                <Icon className="h-3.5 w-3.5" />
              </span>
              <div className="min-w-0 leading-tight">
                <p className="truncate text-[9.5px] font-bold text-slate-900">{ad.business}</p>
                <p className="text-[8px] text-slate-500">{sponsored}</p>
              </div>
              <MoreHorizontal className="ml-auto h-3.5 w-3.5 text-slate-700" />
            </div>
            <div className={`relative mt-2 -mx-3 aspect-square bg-gradient-to-br ${visual.bg} overflow-hidden`}>
              <img src={visual.photo} alt="" width="480" height="480" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
              <p className="absolute bottom-2 left-2 right-2 rounded-lg bg-white/90 px-2 py-1 text-[10px] font-extrabold leading-tight text-slate-900">{ad.headline}</p>
            </div>
            <div className="-mx-3 flex items-center justify-between bg-primary px-3 py-2 text-[10px] font-bold text-white">
              {ad.cta}
              <ChevronRight className="h-3 w-3" />
            </div>
          </div>
          <div className="mt-2 flex items-center gap-2.5 text-slate-900">
            <Heart className="h-3.5 w-3.5" /><MessageCircle className="h-3.5 w-3.5" /><Send className="h-3.5 w-3.5" />
            <Bookmark className="ml-auto h-3.5 w-3.5" />
          </div>
        </div>
      </div>

      {/* Lime cursor clicking the call to action */}
      <div className="absolute z-30 right-[2%] top-[66%] sm:top-[64%] hero-cursor">
        <svg width="46" height="46" viewBox="0 0 46 46">
          <path d="M30 4 L35 9 M37 16 L43 15 M24 2 L24 8" stroke="hsl(var(--accent))" strokeWidth="3" strokeLinecap="round" />
          <path d="M8 6 L30 30 L19 30 L13 41 Z" fill="hsl(var(--accent))" stroke="hsl(var(--navy))" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
};

export default HeroAdsMockup;
