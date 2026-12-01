import { useState, useEffect } from "react";
import "./App.css";
import HeroCanvas from "./components/HeroCanvas";
import TypingRole from "./components/TypingRole";
import TypewriterText from "./components/TypewriterText";
import AnimatedCounter from "./components/AnimatedCounter";
import TiltCard from "./components/TiltCard";
import ScrollProgress from "./components/ScrollProgress";
import CursorSparkles from "./components/CursorSparkles";
import RotatingBadge from "./components/RotatingBadge";
import LiveActivityToast from "./components/LiveActivityToast";
import {
  Globe,
  Video,
  GraduationCap,
  Zap,
  Sparkles,
  MessageSquare,
  Check,
  ExternalLink,
  Cpu,
  Layers,
  TrendingUp,
  UserCheck,
  Film,
  ShoppingBag,
  Building2,
  Briefcase,
  Download,
  Mail,
  MapPin,
  Server,
  ShieldCheck,
  Award,
  Wrench,
} from "lucide-react";

const PROFILE_EMAIL = "hacinasawadogo@gmail.com";
const PROFILE_CITY = "Ouagadougou, Burkina Faso";
const CV_PDF_PATH = "/CV_SAWADOGO_Hacina_Djamilatou.pdf";
const CV_PDF_FILENAME = "CV_SAWADOGO_Hacina_Djamilatou.pdf";
const LINKEDIN_URL =
  "https://www.linkedin.com/in/hacina-sawadogo-908692338?utm_source=share_via&utm_content=profile&utm_medium=member_android";

// ==========================================
// CONFIGURATION : MES ENTREPRISES & PLATEFORMES
// ==========================================
const SOCIAL_PLATFORMS = [
  {
    name: "Facebook",
    url: "https://www.facebook.com/share/1JNKNcD5sC/",
    ariaLabel: "Page Facebook officielle de SAWADOGO Hacina Djamilatou",
    brandColor: "#1877F2",
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
    ),
  },
  {
    name: "TikTok",
    url: "https://www.tiktok.com/@hacina.sawadogo?_r=1&_t=ZN-9BqGsEAd47i",
    ariaLabel: "Compte TikTok officiel de SAWADOGO Hacina Djamilatou",
    brandColor: "#010101",
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.02 1.63 4.19 1.13 1.25 2.72 1.95 4.4 2.05v3.82c-1.31-.05-2.61-.53-3.65-1.35-.91-.71-1.57-1.74-1.87-2.83-.1-.08-.12-.07-.12.06-.06 2.37-.03 4.75-.05 7.12-.02 1.13-.19 2.27-.61 3.32-.93 2.3-3.08 3.98-5.54 4.19-2.22.18-4.52-.72-5.74-2.58-1.22-1.8-1.23-4.27-.03-6.07 1.04-1.61 2.82-2.63 4.74-2.67.24-.01.48-.01.72.02v3.74c-1.04.14-1.99.78-2.45 1.72-.51 1.01-.39 2.3.31 3.19.78.96 2.11 1.28 3.23.77 1.01-.45 1.67-1.51 1.71-2.61.04-2.31.02-4.63.03-6.94.01-3.23.01-6.46.01-9.69-.36-.02-.73-.02-1.09-.01z"/>
      </svg>
    ),
  },
  {
    name: "YouTube",
    url: "https://youtube.com/@hacinasawadogo?si=OQ3bxCC0VNNcuQCx",
    ariaLabel: "Chaîne YouTube officielle de SAWADOGO Hacina Djamilatou",
    brandColor: "#FF0000",
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
        <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.871.508 9.388.508 9.388.508s7.517 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    url: LINKEDIN_URL,
    ariaLabel: "Profil LinkedIn officiel de SAWADOGO Hacina Djamilatou",
    brandColor: "#0A66C2",
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
      </svg>
    ),
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/hacinadjamilatousawadogo?avpt=Y3RwcXN1NjJwajh2",
    ariaLabel: "Compte Instagram officiel de SAWADOGO Hacina Djamilatou",
    brandColor: "#E1306C",
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
      </svg>
    ),
  },
];

const DIGITAL_VENTURES = [
  {
    id: "hacina-market",
    title: "Hacina Market",
    tagline: "Ma boutique en ligne officielle",
    badge: "Boutique en ligne",
    description: "Plateforme e-commerce moderne offrant une sélection soignée d'articles tendance et de qualité avec commande rapide et service personnalisé.",
    url: "https://hacinamarket.netlify.app",
    ctaText: "Visiter Hacina Market",
    icon: ShoppingBag,
    accent: "market",
  },
  {
    id: "ds-digitaltech",
    title: "DS DigitalTech",
    tagline: "Mon entreprise technologique & digitale",
    badge: "Entreprise digitale",
    description: "Entreprise spécialisée dans le développement web sur-mesure, les intégrations IA et la transformation numérique pour les marques.",
    url: "https://ds-digitaltech.netlify.app",
    ctaText: "Découvrir DS DigitalTech",
    icon: Building2,
    accent: "tech",
  },
];

const services = [
  {
    icon: Globe,
    title: "Développement web & Portfolios",
    text: "Création de portfolios personnalisés, de sites vitrines et de solutions web modernes, responsives et adaptés aux besoins de votre activité.",
    destination: "Web",
    tag: "Portfolios & Web Moderne",
  },
  {
    icon: Video,
    title: "Vidéos publicitaires avec l'IA",
    text: "Création de vidéos publicitaires percutantes grâce aux outils d'intelligence artificielle pour mettre en valeur vos produits et votre marque.",
    destination: "Vidéos publicitaires",
    tag: "Percutant & Créatif",
  },
  {
    icon: GraduationCap,
    title: "Formation en IA",
    text: "Formations pratiques et personnalisées pour apprendre à utiliser l'intelligence artificielle dans différents domaines.",
    destination: "Formations",
    tag: "Accompagnement Pro",
  },
];

const projects = [
  // Web & Portfolios
  {
    category: "Web",
    title: "Hacina Market — Boutique en ligne",
    description: "Boutique en ligne officielle moderne et responsive offrant une sélection d'articles de qualité, une expérience d'achat intuitive et sécurisée.",
    image: "/images/mockup.jpeg",
    badge: "Boutique en ligne",
    link: "https://hacinamarket.netlify.app",
    linkText: "Visiter Hacina Market",
    isExternal: true,
  },
  {
    category: "Web",
    title: "DS DigitalTech — Entreprise digitale",
    description: "Entreprise technologique dédiée au développement web sur-mesure, aux solutions d'intelligence artificielle et à l'innovation numérique.",
    image: "/images/ordi.jpeg",
    badge: "Entreprise Digitale",
    link: "https://ds-digitaltech.netlify.app",
    linkText: "Découvrir DS DigitalTech",
    isExternal: true,
  },
  {
    category: "Web",
    title: "Portfolio interactif & moderne",
    description: "Conception d'un portfolio sur-mesure avec animations fluides, typographie soignée et responsive design pour valoriser votre profil et vos projets.",
    image: "/images/voile.jpeg",
    badge: "Portfolio & Web",
  },
  {
    category: "Web",
    title: "Plateforme digitale & Vitrine sur-mesure",
    description: "Architecture logicielle soignée, navigation intuitive et design professionnel pour valoriser votre marque et vos services.",
    image: "/images/ordi.jpeg",
    badge: "Solution Web",
  },

  // Vidéos publicitaires
  {
    category: "Vidéos publicitaires",
    title: "Spot publicitaire de marque IA",
    description: "Création publicitaire captivante et moderne réalisée avec les meilleurs modèles d'IA générative vidéo pour maximiser votre impact.",
    video: "/videos/videos publicitaires/3.mp4",
    badge: "Publicité IA",
  },
  {
    category: "Vidéos publicitaires",
    title: "Vidéo promotionnelle commerciale",
    description: "Réalisation audiovisuelle dynamique mettant en valeur vos offres avec un rythme soigné, des transitions et un montage percutant.",
    video: "/videos/videos publicitaires/4.mp4",
    badge: "Spot Commercial",
  },
  {
    category: "Vidéos publicitaires",
    title: "Format court réseaux sociaux",
    description: "Production vidéo percutante adaptée aux formats verticaux (TikTok, Reels, Shorts) pour capter l'attention et générer de l'engagement.",
    video: "/videos/videos publicitaires/5.mp4",
    badge: "Réseaux Sociaux",
  },

  // Vidéos avatar
  {
    category: "Vidéos avatar",
    title: "Avatar IA — Présentateur virtuel",
    description: "Porte-parole digital réaliste généré par IA, synchronisation labiale précise et voix naturelle pour vos présentations d'entreprise.",
    video: "/videos/videos avatar/6.mp4",
    badge: "Avatar Virtuel",
  },
  {
    category: "Vidéos avatar",
    title: "Avatar marketing & communication",
    description: "Incarnation virtuelle de marque pour dynamiser vos messages promotionnels, humaniser votre communication et automatiser vos vidéos.",
    video: "/videos/videos avatar/7.mp4",
    badge: "Communication IA",
  },
  {
    category: "Vidéos avatar",
    title: "Capsule explicative interactive",
    description: "Démonstrations et vulgarisation avec personnage virtuel animé par intelligence artificielle pour former, guider et convaincre.",
    video: "/videos/videos avatar/8.mp4",
    badge: "Capsule Démo",
  },

  // Séries IA
  {
    category: "Séries IA",
    title: "Série fictionnelle IA — Épisode 1",
    description: "Création narrative complète générée par IA : ambiance cinématographique, personnages cohérents et univers immersif captivant.",
    video: "/videos/series IA/1.mp4",
    link: "https://www.facebook.com/share/1JNKNcD5sC/",
    linkText: "Regarder sur Facebook",
    isExternal: true,
    badge: "Série IA",
  },
  {
    category: "Séries IA",
    title: "Série fictionnelle IA — Épisode 2",
    description: "Suite de la saga visuelle originale : mise en scène soignée, narration rythmée, sound design et direction artistique propulsée par l'IA.",
    video: "/videos/series IA/2.mp4",
    link: "https://www.facebook.com/share/1JNKNcD5sC/",
    linkText: "Regarder sur Facebook",
    isExternal: true,
    badge: "Série IA",
  },
];

const networkSkills = [
  "Câblage réseau",
  "Configuration d'un firewall Fortigate",
  "Windows Server",
  "Administration Linux",
  "Sécurité des réseaux et systèmes",
  "Adressage IPv4",
  "Formation FIPA sur l'IPv6",
  "Téléphonie PBX",
  "Réseaux mobiles",
];

const networkExperiences = [
  {
    period: "Juin – Juillet 2026",
    role: "Stage en Réseaux et Systèmes Informatiques",
    company: "Telecel Faso",
  },
  {
    period: "Août – Septembre 2025",
    role: "Stage en Télécommunication",
    company: "Sky Net",
  },
  {
    period: "Août – Septembre 2024",
    role: "Stage en Réseaux et maintenance informatique",
    company: "BEGOTECH",
  },
];

const networkRealisations = [
  "Câblage d'un réseau dans un hôpital",
  "Configuration d'un firewall Fortigate",
  "Installation de caméras de surveillance à domicile",
];

const tools = [
  "React",
  "TypeScript",
  "JavaScript (ES6+)",
  "HTML5 / CSS3",
  "Tailwind CSS",
  "Node.js",
  "Zustand",
  "TanStack Query",
  "PHP",
  "SQL",
  "Vite",
  "Photoshop",
  "Illustrator",
  "Canva",
  "CapCut",
  "ChatGPT",
  "Claude AI",
  "Outils IA Vidéo",
];

const stats = [
  { end: 3, suffix: "", label: "Stages en réseaux et télécoms", desc: "Telecel Faso, Sky Net et BEGOTECH" },
  { end: 15, suffix: "+", label: "Vidéos réalisées", desc: "Vidéos publicitaires, avatars et séries IA" },
  { end: 9, suffix: "h", label: "Formation intensive", desc: "3 jours x 3h pour maîtriser l'IA de A à Z" },
  { end: 100, suffix: "%", label: "Créativité & Innovation", desc: "Le meilleur de l'informatique et de l'IA" },
];

const faqs = [
  {
    question: "Quels types de projets réalisez-vous ?",
    answer:
      "Je réalise des sites et applications web, des vidéos publicitaires créées avec l'intelligence artificielle, et je propose des formations en IA pour les particuliers et les entreprises.",
  },
  {
    question: "Travaillez-vous avec les entreprises ?",
    answer:
      "Oui. J'accompagne les entreprises, marques, entrepreneurs et créateurs dans leurs projets web, leur publicité vidéo et la formation de leurs équipes à l'intelligence artificielle.",
  },
  {
    question: "Proposez-vous des formations en intelligence artificielle ?",
    answer:
      "Oui. Je suis formatrice en IA et je propose des formations pratiques et personnalisées pour apprendre à utiliser l'intelligence artificielle dans plusieurs domaines : productivité, création de contenus, communication, publicité, création d'images, animation, vidéo, TikTok, YouTube et monétisation.",
  },
  {
    question: "La formation porte-t-elle uniquement sur la création de vidéos ?",
    answer:
      "Non. La formation ne se limite pas à la création de vidéos. Elle couvre également l'automatisation, le motion design, la création de sites web, les vidéos virales et publicitaires, les vidéos avatars, les séries IA, les vidéos fruits, la productivité et la monétisation.",
  },
  {
    question: "La formation est-elle individuelle ?",
    answer:
      "Oui ! Je propose des formations individuelles et personnalisées, avec des exercices pratiques et un accompagnement adapté au niveau et aux objectifs du participant.",
  },
  {
    question: "Pouvez-vous former une équipe ou plusieurs personnes ?",
    answer:
      "Oui ! Si vous avez une équipe et que vous souhaitez que je vienne vous former directement dans vos bureaux, c'est également possible. Le contenu de la formation peut être adapté aux besoins de votre équipe.",
  },
  {
    question: "La formation peut-elle être adaptée à mes besoins ?",
    answer:
      "Oui. Le contenu peut être adapté à vos besoins, à votre niveau et à vos objectifs afin de vous permettre de travailler directement sur des cas pratiques qui vous concernent.",
  },
  {
    question: "Combien de temps dure la formation ?",
    answer:
      "La formation personnalisée est organisée sur 3 jours, à raison de 3 heures par jour, soit 9 heures au total. L'organisation peut être adaptée selon les besoins de la formation.",
  },
  {
    question: "Comment se déroule la formation ?",
    answer:
      "La formation repose sur des démonstrations, des exercices pratiques et un accompagnement personnalisé afin de permettre une mise en pratique directe des notions apprises.",
  },
  {
    question: "Quels outils d'intelligence artificielle sont utilisés ?",
    answer:
      "Les outils sont choisis en fonction des objectifs de la formation. La formation peut notamment inclure l'utilisation d'assistants IA comme ChatGPT et Claude, ainsi que différents outils de création d'images, d'animation et de vidéos.",
  },
  {
    question: "Pouvez-vous vous déplacer pour une formation en entreprise ?",
    answer:
      "Oui. Je peux me déplacer dans vos locaux pour former votre équipe. Les modalités de la formation et les éventuels frais de déplacement sont à définir selon le lieu et les besoins.",
  },
  {
    question: "Comment demander un devis ?",
    answer:
      "Vous pouvez me contacter directement afin de présenter votre besoin. Je pourrai ensuite vous proposer une solution adaptée : site web, vidéo publicitaire avec l'IA ou formation selon votre profil, vos objectifs ou les besoins de votre équipe.",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("accueil");
  const [projectType, setProjectType] = useState("");
  const [openFaq, setOpenFaq] = useState(null);
  const [activeCategory, setActiveCategory] = useState("Tous");
  const [clientName, setClientName] = useState("");
  const [clientNeed, setClientNeed] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [mouseParallax, setMouseParallax] = useState({ x: 0, y: 0 });

  // Scroll spy & navbar background blur
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Section observer for active navbar link
  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        threshold: 0.35,
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Ensure all sections and elements are immediately visible
  useEffect(() => {
    const revealElements = document.querySelectorAll(".reveal-on-scroll");
    revealElements.forEach((el) => el.classList.add("is-revealed"));
  }, [activeCategory]);

  // Amplified mouse move parallax for Hero section
  const handleHeroMouseMove = (e) => {
    if (window.innerWidth < 768) return;
    const { clientX, clientY } = e;
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    const offsetX = (clientX - centerX) / centerX;
    const offsetY = (clientY - centerY) / centerY;

    setMouseParallax({
      x: offsetX * 28,
      y: offsetY * 28,
    });
  };

  const handleServiceClick = (service) => {
    if (service.destination === "Formations") {
      document.querySelector("#formations")?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    setActiveCategory(service.destination);
    setTimeout(() => {
      document.querySelector("#realisations")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const categories = [
    "Tous",
    "Web",
    "Vidéos publicitaires",
    "Vidéos avatar",
    "Séries IA",
  ];

  const filteredProjects =
    activeCategory === "Tous"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <div className="site">
      {/* Interactive Cursor Follower & Sparkle Trails */}
      <CursorSparkles />

      {/* Live Activity Toast */}
      <LiveActivityToast />

      {/* ================= NAVBAR ================= */}
      <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <a
          href="#accueil"
          className="logo"
          aria-label="Accueil — SAWADOGO Hacina Djamilatou"
        >
          H<span>.</span>
        </a>

        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          <a
            href="#accueil"
            className={activeSection === "accueil" ? "active" : ""}
            onClick={() => setMenuOpen(false)}
          >
            Accueil
          </a>

          <a
            href="#apropos"
            className={activeSection === "apropos" ? "active" : ""}
            onClick={() => setMenuOpen(false)}
          >
            À propos
          </a>

          <a
            href="#services"
            className={activeSection === "services" ? "active" : ""}
            onClick={() => setMenuOpen(false)}
          >
            Services
          </a>

          <a
            href="#realisations"
            className={activeSection === "realisations" ? "active" : ""}
            onClick={() => setMenuOpen(false)}
          >
            Réalisations
          </a>

          <a
            href="#processus"
            className={activeSection === "processus" ? "active" : ""}
            onClick={() => setMenuOpen(false)}
          >
            Processus
          </a>

          <a
            href="#formations"
            className={activeSection === "formations" ? "active" : ""}
            onClick={() => setMenuOpen(false)}
          >
            Formations
          </a>

          <a
            href="#faq"
            className={activeSection === "faq" ? "active" : ""}
            onClick={() => setMenuOpen(false)}
          >
            FAQ
          </a>

          <button
            type="button"
            className="mobile-recrutement-btn"
            onClick={() => {
              document.getElementById("recrutement")?.scrollIntoView({
                behavior: "smooth",
              });
              setMenuOpen(false);
            }}
          >
            <Briefcase size={16} aria-hidden="true" /> Mon CV pour les recruteurs
          </button>

          <button
            type="button"
            className="mobile-contact-btn"
            onClick={() => {
              document.getElementById("contact")?.scrollIntoView({
                behavior: "smooth",
              });
              setMenuOpen(false);
            }}
          >
            <MessageSquare size={16} aria-hidden="true" /> Me contacter
          </button>
        </nav>

        <div className="nav-cta-group">
          <button
            type="button"
            className="nav-recrutement"
            onClick={() => {
              document.getElementById("recrutement")?.scrollIntoView({
                behavior: "smooth",
              });
              setMenuOpen(false);
            }}
          >
            <Briefcase size={14} aria-hidden="true" />
            <span>Mon CV pour les recruteurs</span>
          </button>

          <button
            type="button"
            className="nav-contact"
            onClick={() => {
              document.getElementById("contact")?.scrollIntoView({
                behavior: "smooth",
              });
              setMenuOpen(false);
            }}
          >
            Me contacter ✦
          </button>
        </div>

        {/* Animated Hamburger Button */}
        <button
          className={`menu-button ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={menuOpen}
        >
          <span className="hamburger-bar top"></span>
          <span className="hamburger-bar middle"></span>
          <span className="hamburger-bar bottom"></span>
        </button>
      </header>

      {/* Mobile Menu Backdrop */}
      {menuOpen && (
        <div
          className="menu-backdrop"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* ================= HERO ================= */}
      <main>
        <section
          id="accueil"
          className="hero"
          onMouseMove={handleHeroMouseMove}
        >
          {/* Interactive Particle Canvas */}
          <HeroCanvas />

          <div
            className="hero-decoration decoration-one anim-pulse-glow"
            style={{
              transform: `translate(${mouseParallax.x * -0.5}px, ${
                mouseParallax.y * -0.5
              }px)`,
            }}
          ></div>
          <div
            className="hero-decoration decoration-two anim-pulse-glow-alt"
            style={{
              transform: `translate(${mouseParallax.x * 0.7}px, ${
                mouseParallax.y * 0.7
              }px)`,
            }}
          ></div>

          {/* Left Column (split into intro and actions for mobile reordering) */}
          <div className="hero-left hero-enter-left">
            <div className="hero-intro-block">
              <div className="hero-badge-wrap">
                <span className="hero-sparkle-pill">
                  <span className="sparkle-icon">✦</span>
                  COUCOU ET BIENVENUE, JE SUIS
                </span>
              </div>

              <h1 className="hero-main-title">
                <span className="gradient-name">SAWADOGO</span> Hacina
                <span className="hero-third-name"> Djamilatou</span>
              </h1>

              {/* Titres professionnels demandés */}
              <div className="hero-professional-titles" aria-label="Titres professionnels">
                <span className="pro-title">
                  Ingénieure des travaux en Réseaux et Systèmes Informatiques
                </span>
                <span className="pro-title-sep" aria-hidden="true">|</span>
                <span className="pro-title">Développeuse web</span>
                <span className="pro-title-sep" aria-hidden="true">|</span>
                <span className="pro-title">Créatrice de vidéos IA</span>
                <span className="pro-title-sep" aria-hidden="true">|</span>
                <span className="pro-title">Formatrice</span>
              </div>

              <div className="hero-dynamic-subtitle">
                <TypingRole />
              </div>
            </div>

            <div className="hero-actions-block">
              <p className="hero-description">
                J'aide les marques, entreprises et entrepreneurs à décupler leur
                visibilité grâce au <strong>développement web sur-mesure</strong>,
                aux <strong>vidéos publicitaires propulsées par l'IA</strong> et à la
                <strong> formation pratique en intelligence artificielle</strong>.
              </p>

              <div className="hero-actions">
                <a href="#realisations" className="button primary button-shimmer">
                  <span>Voir mes réalisations</span>
                  <span className="btn-arrow">→</span>
                </a>

                <a href="#contact" className="button outline">
                  Discutons de votre projet
                </a>
              </div>

              {/* Social Networks & Digital Ventures quick row */}
              <div className="hero-socials-wrapper">
                <div className="hero-socials-group">
                  <span className="hero-socials-label">Suivez-moi :</span>
                  <div className="hero-socials-list">
                    {SOCIAL_PLATFORMS.map((platform) => (
                      <a
                        key={platform.name}
                        href={platform.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-icon-btn hero-social-btn"
                        aria-label={platform.ariaLabel}
                        title={platform.name}
                      >
                        {platform.icon}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="hero-ventures-group">
                  <span className="hero-ventures-label">Mes entreprises :</span>
                  <div className="hero-ventures-list">
                    <a
                      href="https://hacinamarket.netlify.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hero-venture-tag market-tag"
                      title="Hacina Market — Ma boutique en ligne"
                    >
                      <ShoppingBag size={14} />
                      <span>Hacina Market</span>
                      <ExternalLink size={12} className="tag-arrow" />
                    </a>
                    <a
                      href="https://ds-digitaltech.netlify.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hero-venture-tag tech-tag"
                      title="DS DigitalTech — Mon entreprise digitale"
                    >
                      <Building2 size={14} />
                      <span>DS DigitalTech</span>
                      <ExternalLink size={12} className="tag-arrow" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Quick highlight tags */}
              <div className="hero-feature-tags">
                <span className="feature-tag">
                  <Zap size={14} className="feature-icon" /> Rapide & Responsive
                </span>
                <span className="feature-tag">
                  <Video size={14} className="feature-icon" /> Vidéos IA Haute Qualité
                </span>
                <span className="feature-tag">
                  <GraduationCap size={14} className="feature-icon" /> Formations 100% Pratiques
                </span>
              </div>
            </div>
          </div>

          {/* Center Column: Interactive Parallax Portrait with 3 Harmonized Badges */}
          <div
            className="hero-center hero-enter-center"
            style={{
              transform: `translate3d(${mouseParallax.x * 0.7}px, ${
                mouseParallax.y * 0.7
              }px, 0) rotateY(${mouseParallax.x * 0.35}deg) rotateX(${
                -mouseParallax.y * 0.35
              }deg)`,
            }}
          >
            <div className="hero-glow anim-pulse-soft"></div>
            <div className="hero-circle anim-rotate-slow"></div>
            <div className="hero-circle-secondary anim-pulse-ring"></div>

            <div className="photo-frame">
              <img
                src="/images/hacina.jpeg"
                alt="SAWADOGO Hacina Djamilatou - Ingénieure des travaux en Réseaux et Systèmes Informatiques & Formatrice IA"
                className="hero-photo-img"
              />
              <div className="photo-shine-sweep"></div>
            </div>

            {/* Rotating Circular Stamp Badge */}
            <RotatingBadge />

            {/* 3 Floating Badges harmonized in size, typography and proportions */}
            <div
              className="floating-card card-top anim-float-1"
              style={{
                transform: `translate3d(${mouseParallax.x * -1.3}px, ${
                  mouseParallax.y * -1.3
                }px, 0)`,
              }}
            >
              <div className="card-badge-icon">
                <GraduationCap size={18} />
              </div>
              <div className="floating-card-body">
                <strong>Formatrice en IA</strong>
                <small>Coaching & Ateliers</small>
              </div>
            </div>

            <div
              className="floating-card card-accent anim-float-3"
              style={{
                transform: `translate3d(${mouseParallax.x * -1.0}px, ${
                  mouseParallax.y * 1.4
                }px, 0)`,
              }}
            >
              <div className="card-badge-icon">
                <Globe size={18} />
              </div>
              <div className="floating-card-body">
                <strong>Web & Digital</strong>
                <small>Sites & Portfolios</small>
              </div>
            </div>

            <div
              className="floating-card card-bottom anim-float-2"
              style={{
                transform: `translate3d(${mouseParallax.x * 1.5}px, ${
                  mouseParallax.y * 1.5
                }px, 0)`,
              }}
            >
              <div className="card-badge-icon">
                <Video size={18} />
              </div>
              <div className="floating-card-body">
                <strong>Vidéos avec l'IA</strong>
                <small>Publicités & Avatars</small>
              </div>
            </div>
          </div>

          {/* Right Column: Glass Card */}
          <div className="hero-right hero-enter-right">
            <span className="small-label">01 — À PROPOS</span>

            <h3>
              Créative.
              <br />
              <span className="typing-highlight">
                <TypewriterText
                  words={[
                    "Technologique.",
                    "Innovante.",
                    "Visionnaire.",
                    "Passionnée.",
                  ]}
                  delay={400}
                />
              </span>
            </h3>

            <p>
              Ingénieure des travaux en <strong>Réseaux et Systèmes Informatiques</strong>,
              je mets la puissance des technologies et de l'intelligence artificielle
              au service de vos projets les plus ambitieux.
            </p>

            <p>
              De la conception de sites web ultra fluides à la génération de vidéos
              publicitaires virales, je vous accompagne pas à pas pour propulser
              votre activité.
            </p>

            <a href="#apropos" className="text-link hover-slide">
              Découvrir mon parcours <span className="link-arrow">→</span>
            </a>

            <div className="hero-status-pill">
              <span className="status-dot"></span>
              <span>Disponible pour nouveaux projets & formations</span>
            </div>
          </div>
        </section>

        {/* ================= MARQUEUR ================= */}
        <div className="scroll-indicator">
          <div className="scroll-mouse-icon">
            <span className="scroll-mouse-wheel"></span>
          </div>
          <span>Faites défiler pour explorer</span>
        </div>

        {/* ================= STATS STRIP ================= */}
        <section className="stats-section reveal-on-scroll">
          <div className="stats-container">
            {stats.map((st, idx) => (
              <div key={idx} className="stat-card">
                <div className="stat-number-wrap">
                  <AnimatedCounter end={st.end} suffix={st.suffix} />
                </div>
                <h4 className="stat-label">{st.label}</h4>
                <p className="stat-desc">{st.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ================= ABOUT ================= */}
        <section id="apropos" className="section about-section">
          <div className="section-heading reveal-on-scroll">
            <span>02 — MON PARCOURS</span>
            <h2>
              Derrière les projets,
              <br />
              <em>
                <TypewriterText
                  words={[
                    "il y a une passion & une expertise.",
                    "il y a la puissance de l'IA.",
                    "il y a la rigueur du code.",
                    "il y a un résultat d'exception.",
                  ]}
                  delay={600}
                />
              </em>
            </h2>
          </div>

          <div className="about-grid">
            <div className="about-image reveal-on-scroll">
              <div className="about-image-glow anim-pulse-soft"></div>

              <div className="about-photo-wrapper">
                <img
                  src="/images/hacina.jpeg"
                  alt="SAWADOGO Hacina Djamilatou"
                  className="about-photo"
                />
              </div>

              <div className="experience-badge anim-float-2">
                <strong>IA & Web</strong>
                <span>L'alliance de la rigueur et de la créativité</span>
              </div>
            </div>

            <div className="about-content reveal-on-scroll">
              <p className="large-text">
                Je suis <strong>SAWADOGO Hacina Djamilatou</strong>, ingénieure des
                travaux en Réseaux et Systèmes Informatiques, développeuse web et
                formatrice en IA freelance.
              </p>

              <p>
                Mon univers se trouve à la rencontre précise de la rigueur
                technique et de l'imagination visuelle. J'aime transformer une idée,
                même embryonnaire, en un projet concret, esthétique, performant et
                utile.
              </p>

              <p>
                Le développement web moderne, la création de vidéos publicitaires
                avec l'IA et la formation pratique me permettent d'accompagner
                chacun de mes clients vers un résultat d'exception qui captive
                son audience.
              </p>

              <div className="about-highlights">
                <div className="highlight-box">
                  <strong>01</strong>
                  <span>Développement web moderne</span>
                </div>

                <div className="highlight-box">
                  <strong>02</strong>
                  <span>Vidéos publicitaires avec l'IA</span>
                </div>

                <div className="highlight-box">
                  <strong>03</strong>
                  <span>Formations & Coaching IA</span>
                </div>
              </div>

              <div className="about-cta-row">
                <a href="#services" className="button primary">
                  Découvrir mes services →
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SERVICES ================= */}
        <section id="services" className="section services-section">
          <div className="section-heading center reveal-on-scroll">
            <span>03 — MES SERVICES</span>
            <h2>
              Ce que je peux
              <br />
              <em>
                <TypewriterText
                  words={[
                    "réaliser pour vous.",
                    "développer pour votre marque.",
                    "automatiser grâce à l'IA.",
                    "concevoir sur-mesure.",
                  ]}
                  delay={500}
                />
              </em>
            </h2>

            <p>
              Des solutions numériques, audiovisuelles et pédagogiques haut de
              gamme, taillées pour faire grandir votre visibilité et vos compétences.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service, index) => {
              const ServiceIcon = service.icon;
              return (
                <TiltCard key={index} className="service-card-tilt reveal-on-scroll">
                  <article className="service-card">
                    <div className="service-top-row">
                      <div className="service-icon-box">
                        <ServiceIcon size={26} strokeWidth={1.9} />
                      </div>
                      <span className="service-number">0{index + 1}</span>
                    </div>

                    <span className="service-tag-pill">{service.tag}</span>

                    <h3>{service.title}</h3>

                    <p>{service.text}</p>

                    <button
                      type="button"
                      className="service-btn"
                      onClick={() => handleServiceClick(service)}
                    >
                      <span>En savoir plus</span>
                      <span className="btn-arrow">→</span>
                    </button>
                  </article>
                </TiltCard>
              );
            })}
          </div>
        </section>

        {/* ================= RÉSEAUX & SYSTÈMES ================= */}
        <section id="reseaux-systemes" className="section network-section">
          <div className="section-heading center reveal-on-scroll">
            <span>04 — RÉSEAUX & SYSTÈMES</span>
            <h2>
              Ingénierie Réseaux
              <br />
              <em>
                <TypewriterText
                  words={[
                    "& Systèmes Informatiques.",
                    "& Sécurité des infrastructures.",
                    "& Télécommunications.",
                  ]}
                  delay={500}
                />
              </em>
            </h2>
            <p>
              Ingénieure des travaux en Réseaux et Systèmes Informatiques — Diplôme
              obtenu le <strong>13/08/2026</strong> à l'Institut Supérieur de
              Technologie (<strong>IST Ouaga 2000</strong>), {PROFILE_CITY}.
            </p>
          </div>

          <div className="network-diploma-banner reveal-on-scroll">
            <div className="network-diploma-icon" aria-hidden="true">
              <Award size={26} strokeWidth={2} />
            </div>
            <div className="network-diploma-text">
              <h3>
                Diplôme d'Ingénieure des travaux en Réseaux et Systèmes
                Informatiques
              </h3>
              <p>
                Obtenu le <strong>13/08/2026</strong> à l'<strong>IST Ouaga 2000</strong>{" "}
                • Certifiée par la formation <strong>FIPA (FASO IP Academy)</strong> sur
                l'IPv6 : déploiement, dépannage et administration des réseaux IPv6.
              </p>
            </div>
          </div>

          <div className="network-grid">
            <TiltCard className="network-card-tilt reveal-on-scroll">
              <article className="network-card">
                <div className="network-card-header">
                  <div className="service-icon-box" aria-hidden="true">
                    <Server size={24} strokeWidth={1.9} />
                  </div>
                  <span className="service-tag-pill">Savoir-faire technique</span>
                </div>
                <h3>Compétences Réseaux &amp; Systèmes</h3>
                <ul className="network-skills-list">
                  {networkSkills.map((skill) => (
                    <li key={skill} className="network-skill-pill">
                      <Check size={14} aria-hidden="true" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </TiltCard>

            <TiltCard className="network-card-tilt reveal-on-scroll">
              <article className="network-card">
                <div className="network-card-header">
                  <div className="service-icon-box" aria-hidden="true">
                    <Briefcase size={24} strokeWidth={1.9} />
                  </div>
                  <span className="service-tag-pill">3 stages effectués</span>
                </div>
                <h3>Expériences en entreprise</h3>
                <ul className="network-timeline-list">
                  {networkExperiences.map((exp) => (
                    <li key={exp.company + exp.period} className="network-timeline-item">
                      <span className="network-period">{exp.period}</span>
                      <strong className="network-role">{exp.role}</strong>
                      <span className="network-company">{exp.company}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </TiltCard>

            <TiltCard className="network-card-tilt reveal-on-scroll">
              <article className="network-card">
                <div className="network-card-header">
                  <div className="service-icon-box" aria-hidden="true">
                    <ShieldCheck size={24} strokeWidth={1.9} />
                  </div>
                  <span className="service-tag-pill">Interventions terrain</span>
                </div>
                <h3>Réalisations Réseaux &amp; Sécurité</h3>
                <ul className="network-realisations-list">
                  {networkRealisations.map((item) => (
                    <li key={item} className="network-realisation-item">
                      <Wrench size={16} className="network-real-icon" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </TiltCard>
          </div>
        </section>

        {/* ================= REALISATIONS ================= */}
        <section id="realisations" className="section projects-section">
          <div className="section-heading reveal-on-scroll">
            <span>05 — MES RÉALISATIONS</span>
            <h2>
              Quelques réalisations
              <br />
              <em>
                <TypewriterText
                  words={[
                    "qui prennent vie sous vos yeux.",
                    "pensées pour captiver votre audience.",
                    "propulsées par l'IA et le web.",
                    "qui valorisent votre activité.",
                  ]}
                  delay={700}
                />
              </em>
            </h2>
            <p>
              Explorez mes récents travaux : solutions web & portfolios, vidéos publicitaires, avatars animés et séries fictionnelles IA.
            </p>
          </div>

          <div className="filters reveal-on-scroll">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={
                  activeCategory === category ? "filter active" : "filter"
                }
                onClick={() => setActiveCategory(category)}
              >
                {category}
                {category === "Tous" && ` (${projects.length})`}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {filteredProjects.map((project, index) => (
              <TiltCard key={project.title + index} className="project-card-tilt reveal-on-scroll">
                <article className="project-card">
                  <div className={`project-visual ${project.video ? "video-visual" : ""}`}>
                    {project.video ? (
                      <video
                        src={project.video}
                        controls
                        playsInline
                        preload="metadata"
                        className="project-video-el"
                      />
                    ) : (
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        className="project-img"
                      />
                    )}

                    <span className="project-category-badge">
                      {project.badge || project.category}
                    </span>
                  </div>

                  <div className="project-info">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    {project.isExternal && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-detail-link external"
                      >
                        <span>{project.linkText || (project.category === "Séries IA" ? "Regarder sur Facebook" : "Visiter le lien")}</span>
                        <ExternalLink size={15} />
                      </a>
                    )}
                  </div>
                </article>
              </TiltCard>
            ))}
          </div>

          {/* Facebook Séries IA CTA Banner */}
          {(activeCategory === "Séries IA" || activeCategory === "Tous") && (
            <div className="series-ia-banner reveal-on-scroll">
              <div className="series-ia-banner-left">
                <div className="series-ia-banner-icon">
                  <Film size={26} strokeWidth={2} />
                </div>
                <div className="series-ia-banner-text">
                  <h4>Envie de découvrir plus d'épisodes de mes Séries IA ?</h4>
                  <p>
                    Suivez mes histoires, sagas narratives et nouvelles créations de séries
                    générées par IA directement sur ma page Facebook officielle.
                  </p>
                </div>
              </div>
              <a
                href="https://www.facebook.com/share/1JNKNcD5sC/"
                target="_blank"
                rel="noopener noreferrer"
                className="button primary button-shimmer series-ia-btn"
              >
                <span>Regarder plus sur Facebook</span>
                <ExternalLink size={16} />
              </a>
            </div>
          )}
        </section>

        {/* ================= SKILLS ================= */}
        <section className="section skills-section">
          <div className="skills-layout">
            <div className="section-heading reveal-on-scroll">
              <span>06 — COMPÉTENCES &amp; OUTILS</span>
              <h2>
                Mon écosystème
                <br />
                <em>
                  <TypewriterText
                    words={[
                      "technique & créatif.",
                      "axé sur l'innovation.",
                      "alliant code & IA générative.",
                      "performant et moderne.",
                    ]}
                  />
                </em>
              </h2>

              <p>
                Une combinaison experte de langages de programmation, de frameworks
                web et des meilleurs modèles d'IA générative pour délivrer des
                résultats innovants.
              </p>
            </div>

            <div className="tools-container reveal-on-scroll">
              {tools.map((tool, index) => (
                <div className="tool-pill" key={index}>
                  <span className="tool-icon">✦</span>
                  <span className="tool-text">{tool}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= WHY ME ================= */}
        <section className="section why-section">
          <div className="section-heading center reveal-on-scroll">
            <span>07 — POURQUOI ME FAIRE CONFIANCE ?</span>
            <h2>
              Une démarche
              <br />
              <em>
                <TypewriterText
                  words={[
                    "créative, rigoureuse et humaine.",
                    "pensée pour votre réussite.",
                    "à l'écoute de vos ambitions.",
                    "orientée vers l'excellence.",
                  ]}
                />
              </em>
            </h2>
          </div>

          <div className="why-grid">
            {[
              {
                num: "01",
                title: "Créativité percutante",
                text: "Des visuels et interfaces conçus pour capter l'attention dès les premières secondes et marquer les esprits.",
              },
              {
                num: "02",
                title: "Expertise IA & Code",
                text: "Une double compétence rare : la rigueur d'ingénieure des travaux en Réseaux et Systèmes Informatiques alliée aux dernières avancées de l'IA générative.",
              },
              {
                num: "03",
                title: "Accompagnement sur-mesure",
                text: "Chaque marque et chaque projet a son identité propre. Tout est pensé sur-mesure selon vos objectifs.",
              },
              {
                num: "04",
                title: "Communication fluide & réactive",
                text: "Un suivi transparent du brief initial jusqu'à la livraison finale avec disponibilité directe sur WhatsApp.",
              },
            ].map((item, idx) => (
              <TiltCard key={idx} className="why-card-tilt reveal-on-scroll">
                <div className="why-card">
                  <span className="why-num">{item.num}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </TiltCard>
            ))}
          </div>
        </section>

        {/* ================= PROCESS ================= */}
        <section id="processus" className="section process-section">
          <div className="section-heading center reveal-on-scroll">
            <span>08 — LE PROCESSUS DE COLLABORATION</span>
            <h2>
              De l'idée initiale
              <br />
              <em>
                <TypewriterText
                  words={[
                    "à la réalisation concrète.",
                    "vers un résultat d'exception.",
                    "avec un accompagnement pas à pas.",
                    "jusqu'à votre entière satisfaction.",
                  ]}
                />
              </em>
            </h2>
          </div>

          <div className="process-grid">
            {[
              {
                step: "01",
                title: "Échange & Cadrage",
                desc: "Nous échangeons sur vos objectifs, votre cible et vos inspirations pour poser des bases claires.",
              },
              {
                step: "02",
                title: "Conception & Stratégie",
                desc: "Création du script, des maquettes interactives ou du plan de formation personnalisé.",
              },
              {
                step: "03",
                title: "Création & Développement",
                desc: "Génération IA, montage, code et tests poussés avec itérations jusqu'à satisfaction.",
              },
              {
                step: "04",
                title: "Livraison & Suivi",
                desc: "Remise des livrables finaux prêts à l'emploi et accompagnement dans leur prise en main.",
              },
            ].map((proc, i) => (
              <TiltCard key={i} className="process-card-tilt reveal-on-scroll">
                <div className="process-item">
                  <span className="process-step">{proc.step}</span>
                  <h3>{proc.title}</h3>
                  <p>{proc.desc}</p>
                </div>
              </TiltCard>
            ))}
          </div>
        </section>

        {/* ================= PROJECT CTA ================= */}
        <section className="project-cta section reveal-on-scroll">
          <div className="cta-glow anim-pulse-glow"></div>

          <div className="section-heading center">
            <span>09 — CONFIGUREZ VOTRE PROJET</span>
            <h2>
              Donnez vie
              <br />
              <em>
                <TypewriterText
                  words={[
                    "à votre prochain projet.",
                    "à vos idées les plus créatives.",
                    "à votre présence digitale.",
                    "à votre visibilité en ligne.",
                  ]}
                />
              </em>
            </h2>
            <p>
              Sélectionnez le type de projet qui vous intéresse et discutons
              directement de sa concrétisation.
            </p>
          </div>

          <div className="project-options">
            {[
              { icon: Globe, title: "Développement web & Portfolios" },
              { icon: Video, title: "Vidéo publicitaire avec l'IA" },
              { icon: GraduationCap, title: "Formation en IA" },
              { icon: Sparkles, title: "Autre projet sur-mesure" },
            ].map(({ icon: OptIcon, title }) => (
              <button
                key={title}
                type="button"
                className={`project-option ${
                  projectType === title ? "selected" : ""
                }`}
                onClick={() => setProjectType(title)}
              >
                <span className="opt-icon">
                  <OptIcon size={22} strokeWidth={1.8} />
                </span>
                <span className="opt-title">{title}</span>
                {projectType === title && (
                  <span className="opt-check">
                    <Check size={16} strokeWidth={2.5} />
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Formulaire dynamique */}
          {projectType && (
            <div className="selected-project anim-fade-in">
              <p className="selection-notice">
                Projet sélectionné : <strong>{projectType}</strong>
              </p>

              <div className="project-form">
                <div className="form-group">
                  <label htmlFor="clientName">Votre Nom et Prénom</label>
                  <input
                    id="clientName"
                    type="text"
                    placeholder="Ex : Aïcha Traoré"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="clientNeed">Parlez-moi de votre besoin</label>
                  <textarea
                    id="clientNeed"
                    rows="4"
                    placeholder="Expliquez-moi votre projet, vos objectifs, votre calendrier ou toute information utile..."
                    value={clientNeed}
                    onChange={(e) => setClientNeed(e.target.value)}
                  />
                </div>

                <a
                  className="button primary button-shimmer"
                  href={
                    clientName.trim() && clientNeed.trim()
                      ? `https://wa.me/22665433591?text=${encodeURIComponent(
                          `Bonjour Hacina,\n\nJe m'appelle ${clientName}.\nJe suis intéressé(e) par votre service : ${projectType}.\n\nVoici mon besoin :\n${clientNeed}\n\nJe souhaite avoir plus d'informations concernant ce projet.\nMerci !`
                        )}`
                      : "#"
                  }
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => {
                    if (!clientName.trim() || !clientNeed.trim()) {
                      e.preventDefault();
                      alert(
                        "Veuillez renseigner votre nom et prénom ainsi que votre besoin avant de continuer."
                      );
                    }
                  }}
                >
                  <span>Envoyer ma demande sur WhatsApp</span>
                  <span className="btn-arrow">→</span>
                </a>
              </div>
            </div>
          )}
        </section>

        {/* ================= FORMATIONS ================= */}
        <section id="formations" className="section formation-section">
          <div className="formation-card reveal-on-scroll">
            <div className="formation-decoration anim-float-slow">✦</div>

            <div className="formation-inner">
              <span className="small-label">10 — FORMATIONS PRATIQUES</span>

              <h2>
                Apprenez à créer
                <br />
                <em>
                  <TypewriterText
                    words={[
                      "avec l'intelligence artificielle.",
                      "des contenus captivants & viraux.",
                      "des vidéos publicitaires percutantes.",
                      "en maîtrisant les meilleurs outils IA.",
                    ]}
                  />
                </em>
              </h2>

              <p>
                Vous souhaitez maîtriser l'IA pour générer du contenu percutant,
                créer des vidéos publicitaires captivantes ou automatiser vos tâches ?
                Je propose un programme complet de <strong>9h réparties sur 3 jours</strong>,
                100% axé sur la pratique et les résultats concrets.
              </p>

              <div className="formation-features-row">
                <span className="form-feat">
                  <Cpu size={15} /> Automatisation
                </span>
                <span className="form-feat">
                  <Sparkles size={15} /> Motion design
                </span>
                <span className="form-feat">
                  <Globe size={15} /> Création de site web
                </span>
                <span className="form-feat">
                  <TrendingUp size={15} /> Vidéos virales & publicitaires
                </span>
                <span className="form-feat">
                  <UserCheck size={15} /> Vidéo avatar
                </span>
                <span className="form-feat">
                  <Film size={15} /> Séries IA
                </span>
                <span className="form-feat">
                  <Layers size={15} /> Vidéos créatives & fruits
                </span>
              </div>

              <div className="formation-btn-row">
                <a
                  href="https://hacina-ia-digital.mymaketou.shop/fr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button white button-shimmer"
                >
                  <span>Découvrir le programme complet</span>
                  <ExternalLink size={16} />
                </a>

                <a href="#contact" className="button outline-white">
                  Poser une question
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ================= FAQ ================= */}
        <section id="faq" className="section faq-section">
          <div className="section-heading center reveal-on-scroll">
            <span>11 — FOIRE AUX QUESTIONS</span>
            <h2>
              Questions
              <br />
              <em>
                <TypewriterText
                  words={[
                    "fréquentes.",
                    "sur mes services & formations.",
                    "sur le déroulement des projets.",
                    "et réponses transparentes.",
                  ]}
                />
              </em>
            </h2>
            <p>
              Retrouvez ici les réponses aux questions les plus posées sur mes
              services, mes modalités de formation et mes réalisations.
            </p>
          </div>

          <div className="faq-container reveal-on-scroll">
            {faqs.map((faq, index) => (
              <div
                className={`faq-item ${openFaq === index ? "open" : ""}`}
                key={index}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  aria-expanded={openFaq === index}
                >
                  <span>{faq.question}</span>
                  <span className="faq-icon" aria-hidden="true">
                    {openFaq === index ? "−" : "+"}
                  </span>
                </button>

                {openFaq === index && (
                  <div className="faq-answer anim-accordion-open">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ================= RECRUTEMENT ================= */}
        <section id="recrutement" className="section recrutement-section">
          <div className="recrutement-card reveal-on-scroll">
            <div className="recrutement-header">
              <span className="section-label">12 — RECRUTEMENT &amp; OPPORTUNITÉS</span>
              <h2>Disponible pour un emploi ou un stage rémunéré</h2>
              <p className="recrutement-lead">
                Je recherche un poste ou un stage rémunéré en développement
                web/mobile ou en réseaux et systèmes informatiques, et je reste
                disponible pour des missions freelance.
              </p>
              <div className="recrutement-meta-strip">
                <span className="recrutement-meta-item">
                  <MapPin size={15} aria-hidden="true" />
                  <span>{PROFILE_CITY}</span>
                </span>
                <a
                  href={`mailto:${PROFILE_EMAIL}`}
                  className="recrutement-meta-item recrutement-meta-link"
                >
                  <Mail size={15} aria-hidden="true" />
                  <span>{PROFILE_EMAIL}</span>
                </a>
              </div>
            </div>

            <div className="recrutement-actions">
              <a
                href={CV_PDF_PATH}
                download={CV_PDF_FILENAME}
                className="button primary button-shimmer"
              >
                <Download size={17} aria-hidden="true" />
                <span>Télécharger mon CV (PDF)</span>
              </a>

              <a
                href={`mailto:${PROFILE_EMAIL}?subject=${encodeURIComponent(
                  "Candidature : SAWADOGO Hacina Djamilatou"
                )}`}
                className="button outline"
              >
                <Mail size={17} aria-hidden="true" />
                <span>M'écrire par e-mail</span>
              </a>

              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="button recrutement-linkedin-btn"
                aria-label="Profil LinkedIn officiel de SAWADOGO Hacina Djamilatou"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="17"
                  height="17"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
                <span>Profil LinkedIn</span>
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* ================= CONTACT ================= */}
        <section id="contact" className="contact-section">
          <div className="contact-container reveal-on-scroll">
            <div className="contact-intro">
              <span className="section-label">CONTACT DIRECT & RÉSEAUX</span>
              <h2>
                Vous avez un{" "}
                <em>
                  <TypewriterText
                    words={[
                      "projet à concrétiser ?",
                      "besoin en vidéo IA ?",
                      "site web à développer ?",
                      "projet de formation ?",
                    ]}
                  />
                </em>
              </h2>
              <p>
                Remplissez simplement ce court formulaire pour échanger sur WhatsApp, écrivez-moi par e-mail ou découvrez mes entreprises et plateformes ci-dessous.
              </p>

              <div className="contact-direct-info">
                <a
                  href={`mailto:${PROFILE_EMAIL}`}
                  className="contact-direct-pill"
                >
                  <Mail size={16} aria-hidden="true" />
                  <span>{PROFILE_EMAIL}</span>
                </a>
                <span className="contact-direct-pill contact-city-pill">
                  <MapPin size={16} aria-hidden="true" />
                  <span>{PROFILE_CITY}</span>
                </span>
              </div>
            </div>

            {/* Mes Entreprises Numériques */}
            <div className="contact-ventures-section">
              <div className="ventures-heading">
                <span className="ventures-kicker">✦ MES ENTREPRISES</span>
                <h3 className="ventures-title">Découvrez mes plateformes officielles</h3>
              </div>

              <div className="contact-ventures-grid">
                {DIGITAL_VENTURES.map((venture) => {
                  const VentureIcon = venture.icon;
                  return (
                    <a
                      key={venture.id}
                      href={venture.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`contact-venture-card venture-${venture.accent}`}
                    >
                      <div className="venture-card-header">
                        <div className="venture-icon-bubble">
                          <VentureIcon size={24} strokeWidth={2} />
                        </div>
                        <span className="venture-badge-pill">{venture.badge}</span>
                      </div>
                      <div className="venture-card-content">
                        <h4 className="venture-name">{venture.title}</h4>
                        <p className="venture-tagline">{venture.tagline}</p>
                        <p className="venture-desc">{venture.description}</p>
                      </div>
                      <div className="venture-card-footer">
                        <span className="venture-cta-label">{venture.ctaText}</span>
                        <ExternalLink size={16} className="venture-external-icon" />
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>

            <form
              className="contact-form"
              onSubmit={(e) => {
                e.preventDefault();
                const name = e.target.name.value;
                const reason = e.target.reason.value;

                const message = encodeURIComponent(
                  `Bonjour Hacina,\n\nJe m'appelle ${name}.\nJe vous contacte concernant :\n${reason}`
                );

                window.open(
                  `https://wa.me/22665433591?text=${message}`,
                  "_blank"
                );
              }}
            >
              <div className="form-group">
                <label htmlFor="name">Votre Nom et Prénom</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Ex : Moussa Ouédraogo"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="reason">Comment puis-je vous aider ?</label>
                <textarea
                  id="reason"
                  name="reason"
                  rows="5"
                  placeholder="Décrivez votre besoin : site web, vidéo publicitaire, formation ou collaboration..."
                  required
                ></textarea>
              </div>

              <button type="submit" className="button primary button-shimmer">
                <span>Continuer sur WhatsApp</span>
                <span className="btn-arrow">→</span>
              </button>
            </form>

            {/* Suivez-moi sur les Réseaux Sociaux */}
            <div className="contact-socials-box">
              <span className="socials-box-kicker">✦ REJOIGNEZ MA COMMUNAUTÉ</span>
              <h3 className="socials-box-title">Retrouvez-moi sur tous mes réseaux sociaux</h3>
              <p className="socials-box-sub">
                Abonnez-vous à mes chaînes et comptes pour découvrir mes créations, vidéos publicitaires, séries IA et conseils au quotidien.
              </p>

              <div className="contact-social-icons-row">
                {SOCIAL_PLATFORMS.map((platform) => (
                  <a
                    key={platform.name}
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-btn"
                    aria-label={platform.ariaLabel}
                    title={platform.name}
                  >
                    <span className="social-icon-symbol">{platform.icon}</span>
                    <span className="social-icon-label">{platform.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="footer">
        <div className="footer-top">
          <div className="footer-logo">
            H<span>.</span>
          </div>
          <p className="footer-name">SAWADOGO Hacina Djamilatou</p>
          <p className="footer-tagline">
            Ingénieure des travaux en Réseaux et Systèmes Informatiques,
            Développeuse web &amp; Formatrice en IA — {PROFILE_CITY}.
          </p>

          <div className="footer-contact-links">
            <a href={`mailto:${PROFILE_EMAIL}`} className="footer-contact-pill">
              <Mail size={15} aria-hidden="true" />
              <span>{PROFILE_EMAIL}</span>
            </a>
            <a
              href={CV_PDF_PATH}
              download={CV_PDF_FILENAME}
              className="footer-contact-pill footer-cv-pill"
            >
              <Download size={15} aria-hidden="true" />
              <span>Télécharger mon CV (PDF)</span>
            </a>
          </div>

          {/* Footer Digital Ventures */}
          <div className="footer-ventures-strip">
            <span className="footer-section-subtitle">Mes entreprises :</span>
            <div className="footer-ventures-badges">
              <a
                href="https://hacinamarket.netlify.app"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-venture-link"
                title="Hacina Market — Boutique en ligne"
              >
                <ShoppingBag size={15} />
                <span>Hacina Market</span>
                <span className="footer-link-badge">Boutique</span>
              </a>
              <a
                href="https://ds-digitaltech.netlify.app"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-venture-link"
                title="DS DigitalTech — Entreprise digitale"
              >
                <Building2 size={15} />
                <span>DS DigitalTech</span>
                <span className="footer-link-badge">Entreprise</span>
              </a>
            </div>
          </div>

          {/* Footer Socials */}
          <div className="footer-socials-strip">
            <span className="footer-section-subtitle">Suivez-moi :</span>
            <div className="footer-socials-icons">
              {SOCIAL_PLATFORMS.map((platform) => (
                <a
                  key={platform.name}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-btn footer-social-btn"
                  aria-label={platform.ariaLabel}
                  title={platform.name}
                >
                  {platform.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} SAWADOGO Hacina Djamilatou. Tous droits
            réservés.
          </p>
          <a href="#accueil" className="footer-back-top">
            Retour en haut ↑
          </a>
        </div>
      </footer>

      {/* ================= FLOATING ACTION BUTTONS ================= */}
      {/* 1. Scroll To Top with Circular Progress */}
      <ScrollProgress />

      {/* 2. Floating Quick WhatsApp Button */}
      <a
        href="https://wa.me/22665433591"
        target="_blank"
        rel="noopener noreferrer"
        className="floating-whatsapp-pill"
        aria-label="Discuter directement sur WhatsApp"
        title="Discuter sur WhatsApp"
      >
        <span className="whatsapp-pulse-ring"></span>
        <span className="whatsapp-icon">
          <svg className="whatsapp-icon-svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
        </span>
        <span className="whatsapp-text">Discuter sur WhatsApp</span>
      </a>
    </div>
  );
}

export default App;
