import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { FiArrowUpRight, FiGithub, FiLinkedin } from 'react-icons/fi';
import { SiMedium, SiUpwork } from 'react-icons/si';
import { DoubleSide } from 'three';
import AboutSkills from './components/AboutSkills';
import AiExpertise from './components/AiExpertise';
import cv from './assets/resume/resume.pdf';

import hifzoonImg from './assets/img/hifzoon.webp';
import criczappImg from './assets/img/criczapp.webp';
import caresaathImg from './assets/img/caresaath.webp';
import dhobiloImg from './assets/img/dhobilo.webp';
import smartHomeImg from './assets/img/smart-home.webp';
import binanceBotImg from './assets/img/binance-bot.webp';
import igBotImg from './assets/img/ig-bot.webp';
import slamImg from './assets/img/slam.webp';
import solevibeImg from './assets/img/solevibe.webp';
import mainImg from './assets/img/main.jpeg';
import instaflowImg from './assets/img/instaflow.png';
import hocBackendImg from './assets/img/hocbackend.png';
import chessImg from './assets/img/chess.jpeg';
import hocImg from './assets/img/hoc.png';
import maakdreamImg from './assets/img/maakdream.png';
import pawsureImg from './assets/img/pawsure.png';
import dataropesImg from './assets/img/dataropes.png';
import ethermintImg from './assets/img/ethermint.png';
import walletImg from './assets/img/wallet.png';
import dappImg from './assets/img/dapp.jpg';

import './index.css';

// Full-viewport animated WebGL background: drifting particle field + wireframe objects
const PARTICLE_COUNT = 1800;

const ParticleField = () => {
  const pointsRef = useRef(null);
  const meshRef = useRef(null);
  const knotRef = useRef(null);

  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const colors = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 40;
      positions[i3 + 1] = (Math.random() - 0.5) * 26;
      positions[i3 + 2] = (Math.random() - 0.5) * 24 - 4;
      const brightness = 0.25 + Math.random() * 0.75;
      colors[i3] = brightness;
      colors[i3 + 1] = brightness;
      colors[i3 + 2] = brightness;
    }
    return { positions, colors };
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const { pointer } = state;
    if (pointsRef.current) {
      pointsRef.current.rotation.y = t * 0.035 + pointer.x * 0.25;
      pointsRef.current.rotation.x = Math.sin(t * 0.08) * 0.12 - pointer.y * 0.18;
    }
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.16;
      meshRef.current.rotation.y += delta * 0.22;
      meshRef.current.position.y = Math.sin(t * 0.55) * 0.35 + 1.2;
    }
    if (knotRef.current) {
      knotRef.current.rotation.x = t * 0.12;
      knotRef.current.rotation.y = t * 0.18;
      knotRef.current.position.y = Math.cos(t * 0.45) * 0.5 - 1.6;
    }
  });

  return (
    <>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.07}
          vertexColors
          transparent
          opacity={0.85}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      <mesh ref={meshRef} position={[4.5, 1.2, -3]}>
        <icosahedronGeometry args={[1.7, 0]} />
        <meshBasicMaterial
          color="#FAFAFA"
          wireframe
          transparent
          opacity={0.28}
          side={DoubleSide}
        />
      </mesh>

      <mesh ref={knotRef} position={[-5, -1.6, -5]}>
        <torusKnotGeometry args={[1.1, 0.3, 140, 16]} />
        <meshBasicMaterial color="#94A3B8" wireframe transparent opacity={0.16} />
      </mesh>
    </>
  );
};

// Text that reveals per-word on scroll into view
const RevealText = ({ text, className = '' }) => (
  <motion.span
    className={`reveal-text ${className}`}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: '-60px' }}
    transition={{ staggerChildren: 0.035 }}
  >
    {text.split(' ').map((word, i) => (
      <span className="reveal-word-mask" key={i}>
        <motion.span
          className="reveal-word"
          variants={{
            hidden: { y: '110%', opacity: 0 },
            visible: {
              y: '0%',
              opacity: 1,
              transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
            },
          }}
        >
          {word}
        </motion.span>
      </span>
    ))}
  </motion.span>
);

// Number that counts up when scrolled into view
const CountUp = ({ end, suffix = '', duration = 1.6 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (v) => Math.round(v).toLocaleString());

  useEffect(() => {
    if (inView) {
      const controls = animate(motionValue, end, { duration, ease: 'easeOut' });
      return controls.stop;
    }
  }, [inView, end, duration, motionValue]);

  return (
    <span ref={ref} className="stat-value">
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
};

// Rotating role text in the hero
const ROTATING_ROLES = [
  'Full-Stack Engineer',
  'Blockchain Developer',
  'AI & LLM Integration',
  'React / Next.js Specialist',
];

const RotatingRoles = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % ROTATING_ROLES.length),
      2600
    );
    return () => clearInterval(timer);
  }, []);

  return (
    <span className="rotating-roles">
      <AnimatePresence mode="wait">
        <motion.span
          key={ROTATING_ROLES[index]}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="rotating-role"
        >
          {ROTATING_ROLES[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

// Real numbers from the GitHub profile (github.com/NP5555)
const GITHUB_STATS = [
  { value: 10939, suffix: '+', label: 'Commits across all repositories' },
  { value: 75, suffix: '', label: 'Public repositories' },
  { value: 59, suffix: '', label: 'JavaScript & TypeScript projects' },
  { value: 4, suffix: '', label: 'Years shipping on GitHub' },
];

// Measured in the two-month, five-product delivery review
const SPRINT_STATS = [
  { value: 5, suffix: '+2', label: 'Products & mobile apps shipped' },
  { value: 510, suffix: 'K', label: 'Lines of TypeScript' },
  { value: 970, suffix: '', label: 'API endpoints' },
  { value: 7210, suffix: '', label: 'Automated test cases' },
  { value: 732, suffix: '', label: 'Commits across 76 branches' },
];

const MARQUEE_ITEMS = [
  'React', 'Next.js', 'TypeScript', 'Node.js', 'NestJS', 'Solidity',
  'PostgreSQL', 'Supabase', 'React Native', 'OpenAI', 'LangChain',
  'Tailwind CSS', 'Docker', 'AWS', 'Web3',
];

// Tilt-on-hover wrapper for project cards
const TiltCard = ({ children }) => {
  const ref = useRef(null);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 220, damping: 22 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 220, damping: 22 });

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateX.set(-py * 9);
    rotateY.set(px * 9);
  };

  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className="tilt-card"
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      onMouseMove={handleMove}
      onMouseLeave={reset}
    >
      {children}
    </motion.div>
  );
};

const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [loading, setLoading] = useState(true);
  const [contactStatus] = useState(() => (
    new URLSearchParams(window.location.search).get('contact') === 'success'
      ? 'success'
      : 'idle'
  ));

  const { scrollYProgress, scrollY } = useScroll();
  const progressScale = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  // Parallax on the hero photo, driven by raw scroll position (no target ref)
  const heroImgY = useTransform(scrollY, [0, 600], [0, 90]);

  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  // Projects data; tech tags reflect the stack described for each build
  const projects = [
    {
      id: 11,
      title: "CriczApp - Cricket Scores & PSL Hub",
      description: "Live cricket scores, news and a PSL hub for fans, editors and admins. Delivered the web app, API and data services during a two-month, five-product sprint at D Design Agency, with React Native mobile work started as well.",
      tech: ["TypeScript", "Web App", "REST API", "React Native"],
      link: "https://criczapp.com/",
      image: criczappImg,
    },
    {
      id: 12,
      title: "Hifzoon - Quran Hifz Academy",
      description: "Online Quran Hifz and recitation academy for students, parents and teachers. Built the backend and web app with role-based dashboards, a synchronized Mushaf classroom, class scheduling and progress tracking.",
      tech: ["TypeScript", "Web App", "Role-based Auth", "REST API"],
      link: "https://hifzoon.onrender.com/",
      image: hifzoonImg,
    },
    {
      id: 13,
      title: "Smart Home Maintenance",
      description: "Home-repair marketplace with verified payouts for home owners, tradesmen and staff. Delivered the backend and web app, including job matching, service booking, payment flows and admin tooling.",
      tech: ["TypeScript", "Turborepo", "Web App", "REST API"],
      link: "https://github.com/NP5555/Smart-Home-Maintenance-Service",
      image: smartHomeImg,
    },
    {
      id: 14,
      title: "CareSaath - Home Nursing Marketplace",
      description: "Home nursing and physiotherapy marketplace connecting families with verified caregivers across Pakistan. Shipped the backend and web app, with OTP check-in, SOS protection and a React Native mobile app.",
      tech: ["TypeScript", "Web App", "OTP Auth", "React Native"],
      link: "https://caresaath.onrender.com/",
      image: caresaathImg,
    },
    {
      id: 15,
      title: "Dhobilo - Laundry Aggregator",
      description: "Laundry and dry-cleaning aggregator for customers, vendors and riders. Built the backend and admin dashboard with live orders, GMV and revenue tracking, vendor approvals and payout queues - designed Pakistan-first with PKR and local payment rails (JazzCash, Easypaisa, Raast, COD).",
      tech: ["TypeScript", "Admin Dashboard", "REST API", "Payments"],
      link: "https://github.com/NP5555",
      image: dhobiloImg,
    },
    {
      id: 16,
      title: "AI Binance Trader Bot",
      description: "Approval-first Binance Spot trading bot with live market scanning, RSI/EMA strategy signals, risk limits, backtesting and a real-time trade journal. Includes human approve/reject controls, dry-run mode and a live Vercel dashboard backed by a Python bot/API.",
      tech: ["Python", "Binance Spot API", "RSI / EMA", "Vercel", "Oracle VPS"],
      link: "https://binance-trader-np.vercel.app/",
      image: binanceBotImg,
    },
    {
      id: 17,
      title: "IG Bot - AI Instagram Automation",
      description: "Scheduled Node.js automation that generates AI carousel copy and images, uploads them to Cloudinary and publishes through the Meta Graph API. Supports themed and history-topic modes, approval workflows, retries, token refresh and Telegram failure alerts.",
      tech: ["Node.js", "Cloudflare Workers AI", "Meta Graph API", "Cloudinary", "Gemini"],
      link: "https://github.com/NP5555/ig-bot",
      image: igBotImg,
    },
    {
      id: 18,
      title: "PromptToInvoice - AI Invoice Generator",
      description: "AI-powered invoice generator for US and European businesses. Turns natural-language prompts into invoices with Gemini, with Clerk authentication, invoice CRUD, business profiles, USD/EUR support and an analytics dashboard.",
      tech: ["React", "Node.js", "MongoDB", "Gemini", "Clerk"],
      link: "https://github.com/NP5555/PromptToInvoice",
    },
    {
      id: 19,
      title: "Slam - Local Dev Services Control Room",
      description: "Electron desktop control room for local development services. Discovers web servers, databases, caches and containers, maps them to their projects, and provides safe process/container stops plus rebuildable-cache cleanup.",
      tech: ["Electron", "JavaScript", "Node.js", "Linux", "Docker"],
      link: "https://github.com/NP5555/slam",
      image: slamImg,
    },
    {
      id: 20,
      title: "SoleVibe - Storefront & Unified CRM",
      description: "Custom footwear e-commerce storefront and CRM with product variants, inventory, COD/bank/online checkout, returns and exchanges, customer profiles, coupons, analytics and immutable audit logs.",
      tech: ["Next.js", "NestJS", "Prisma", "PostgreSQL", "TypeScript"],
      link: "https://github.com/NP5555/solevibe",
      image: solevibeImg,
    },
    {
      id: 1,
      title: "InstaFlow - AI-powered Instagram Management",
      description: "Developed InstaFlow, an AI-powered Instagram management platform that helps users automate their Instagram activities using an intelligent agent. The application enables scheduling posts, analyzing engagement, and optimizing content strategy. Built with Next.js, Supabase, and integrated with Instagram API.",
      tech: ["Next.js", "Supabase", "Instagram API", "AI Agent"],
      link: "https://github.com/NP5555",
      image: instaflowImg
    },
    {
      id: 2,
      title: "House Owner Club Backend",
      description: "Built the backend infrastructure for House Owner Club using NestJS and PostgreSQL. The system features JWT authentication, database migrations, and integration with Pinata IPFS for decentralized storage. Provides instant feedback and excellent developer experience, optimized deployment on Render.",
      tech: ["NestJS", "PostgreSQL", "JWT", "Pinata IPFS"],
      link: "https://github.com/NP5555",
      image: hocBackendImg
    },
    {
      id: 3,
      title: "Blockchain Chess Arena",
      description: "Created a decentralized, play-to-earn chess platform on blockchain. Blockchain Chess Arena allows users to play chess while earning cryptocurrency, combining strategic gameplay with blockchain rewards. Implements smart contracts for secure transactions, player matching, and reward distribution.",
      tech: ["Solidity", "Smart Contracts", "Web3", "Play-to-Earn"],
      link: "https://github.com/NP5555",
      image: chessImg
    },
    {
      id: 4,
      title: "Home Owner Club",
      description: "Developed Home Owner Club, a platform built for everyone who wants to participate in the international property and real estate market. Connects property buyers, sellers, and investors worldwide with tools for property listing, searching, and investment analysis. Features user authentication, property management, interactive maps, messaging system, and payment processing.",
      tech: ["React", "Maps", "Payments", "Real Estate"],
      link: "https://myhoc.io",
      image: hocImg
    },
    {
      id: 5,
      title: "MAAKDREAM Construction Website",
      description: "Professional React-based website for MAAKDREAM, a construction company working with the government in Lahore. Showcases their portfolio of construction projects, services offered, and company information. Features interactive project gallery, service descriptions, team profiles, and contact forms.",
      tech: ["React", "Responsive UI", "Project Gallery"],
      link: "https://maakdream.com",
      image: maakdreamImg
    },
    {
      id: 6,
      title: "Pawsure - Dog Lovers Community",
      description: "React Native mobile application for dog lovers community called 'Pawsure'. Provides a platform for dog owners to connect, share experiences, find dog-friendly locations, and access pet care resources. Features user profiles, social feed, event scheduling, photo sharing, and real-time notifications. Cross-platform for iOS and Android.",
      tech: ["React Native", "iOS", "Android", "Social Feed"],
      link: "https://www.paw-sure.com",
      image: pawsureImg
    },
    {
      id: 7,
      title: "DataRopes.ai",
      description: "Built modern and responsive platform on Webflow, translating design requirements into a fully functional website with optimized user experience, custom animations, and seamless navigation. Leveraged Webflow's CMS capabilities for easy content management and updates.",
      tech: ["Webflow", "CMS", "Responsive UI", "Animations"],
      link: "https://www.dataropes.ai/scandinavian-biolabs",
      image: dataropesImg
    },
    {
      id: 8,
      title: "NFT Minting Platform",
      description: "Comprehensive NFT minting platform built with React and Solidity. Integrated with ERC-721 smart contracts, allowing users to create, mint, and trade NFTs on the Ethereum blockchain. Features MetaMask wallet integration, IPFS storage for digital assets, and responsive UI/UX design.",
      tech: ["React", "Solidity", "ERC-721", "MetaMask", "IPFS"],
      link: "https://github.com/NP5555",
      image: ethermintImg
    },
    {
      id: 9,
      title: "Blockchain Wallet Integration",
      description: "Secure cryptocurrency wallet application supporting multiple blockchain networks. Built with React Native for cross-platform functionality. Implements industry-standard security protocols for private key management, transaction signing, and secure storage. Integrated with Web3.js for blockchain interactions.",
      tech: ["React Native", "Web3.js", "Multi-chain", "Security"],
      link: "https://github.com/NP5555",
      image: walletImg
    },
    {
      id: 10,
      title: "DeFi Application",
      description: "Decentralized finance application built on Ethereum using Solidity smart contracts and React. Allows users to stake tokens, participate in liquidity pools, and earn yields through smart contract interactions. Features real-time blockchain data feeds and gas optimization for efficient transactions.",
      tech: ["React", "Solidity", "Ethereum", "Smart Contracts"],
      link: "https://github.com/NP5555",
      image: dappImg
    },
  ];

  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        threshold: 0.3,
        rootMargin: "-100px 0px -100px 0px"
      }
    );

    sections.forEach((section) => {
      observer.observe(section);
    });

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, [loading]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="overflow-x-hidden">
      {loading ? (
        <div className="flex items-center justify-center h-screen bg-dark-bg">
          <div className="loader ease-linear"></div>
        </div>
      ) : (
        <>
          {/* Global animated WebGL background */}
          <div className="webgl-bg" aria-hidden>
            <Canvas
              camera={{ position: [0, 0, 12], fov: 60 }}
              dpr={[1, 1.75]}
              gl={{ antialias: true, alpha: true }}
            >
              <ParticleField />
            </Canvas>
          </div>

          {/* Scroll progress indicator */}
          <motion.div className="scroll-progress" style={{ scaleX: progressScale }} />

          <header>
            <motion.a 
              href="/" 
              className="logo"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-accent">Naeem.</span>
              <span className="text-muted-foreground">Ashraf</span>
            </motion.a>
            
            <div
              className="bx bx-menu text-2xl"
              id="menu-icon"
              onClick={toggleMenu}
            ></div>
            
            <ul
              className={`navbar ${isMenuOpen ? "open" : ""}`}
              onClick={() => setIsMenuOpen(false)}
            >
              <li>
                <a href="#home" className={activeSection === "home" ? "active" : ""}>
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className={activeSection === "about" ? "active" : ""}>
                  About
                </a>
              </li>
              <li>
                <a href="#skills" className={activeSection === "skills" ? "active" : ""}>
                  Skills
                </a>
              </li>
              <li>
                <a href="#ai" className={activeSection === "ai" ? "active" : ""}>
                  AI
                </a>
              </li>
              <li>
                <a href="#projects" className={activeSection === "projects" ? "active" : ""}>
                  Projects
                </a>
              </li>
              <li>
                <a href="#contact" className={activeSection === "contact" ? "active" : ""}>
                  Contact
                </a>
              </li>
            </ul>
          </header>

          {/* HOME */}
          <section className="home" id="home">
            <div className="bg-grid"></div>
            <div className="bg-blur bg-blur-1"></div>
            <div className="bg-blur bg-blur-2"></div>
            
            <motion.div 
              className="social"
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              <motion.a href="https://github.com/NP5555" target="_blank" rel="noreferrer" variants={fadeIn}>
                <FiGithub />
              </motion.a>
              <motion.a href="https://medium.com/@ngs.naeemashraf" target="_blank" rel="noreferrer" variants={fadeIn}>
                <SiMedium />
              </motion.a>
              <motion.a href="https://www.linkedin.com/in/naeem-ashraf-242663190/" target="_blank" rel="noreferrer" variants={fadeIn}>
                <FiLinkedin />
              </motion.a>
              <motion.a href="https://www.upwork.com/" target="_blank" rel="noreferrer" variants={fadeIn}>
                <SiUpwork />
              </motion.a>
            </motion.div>
            
            <motion.div 
              className="home-text"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="hero-eyebrow">Hello, I'm</span>
              <h1 className="h1 hero-name" aria-label="Naeem Ashraf">
                {'Naeem Ashraf'.split('').map((char, i) => (
                  <motion.span
                    key={i}
                    className="hero-letter"
                    initial={{ y: '110%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.8,
                      delay: 0.25 + i * 0.045,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </motion.span>
                ))}
              </h1>
              <h2 className="h2 hero-roles">
                <RotatingRoles />
              </h2>
              <p className="about-text-expanded">
                I'm a Full-Stack & Blockchain Developer with expertise in building decentralized applications, smart contracts, and modern web platforms. My work is centered around creating secure, scalable, and user-friendly digital solutions. With a strong foundation in web technologies and blockchain frameworks, I strive to deliver innovative products that combine performance, reliability, and seamless user experience.
              </p>
              <div className="flex gap-4 mt-6 hero-cta">
                <a
                  href={cv}
                  target="_blank"
                  rel="noreferrer"
                  download="NaeemAshraf-Resume.pdf"
                  className="btn btn-accent"
                >
                  Download Resume
                  <FiArrowUpRight />
                </a>
                <a href="#contact" className="btn btn-outline">
                  Contact Me
                </a>
              </div>
              <div className="hero-scroll-hint" aria-hidden>
                <span className="hero-scroll-line" />
                Scroll to explore
              </div>
            </motion.div>
            
            <motion.div
              className="home-img-wrap"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              style={{ y: heroImgY }}
            >
              <div className="home-img">
                <img 
                  src={mainImg} 
                  alt="Naeem Ashraf"
                  loading="eager" 
                  className="enhanced-image"
                />
              </div>
              {/* Floating orbit rings around the photo (CSS animation) */}
              <span className="hero-ring hero-ring-1" aria-hidden />
              <span className="hero-ring hero-ring-2" aria-hidden />
              <span className="hero-badge" aria-hidden>
                Open to work
              </span>
            </motion.div>
          </section>

          {/* TECH MARQUEE */}
          <div className="marquee" aria-hidden>
            <div className="marquee-track">
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
                <span className="marquee-item" key={i}>
                  {item}
                  <span className="marquee-dot" />
                </span>
              ))}
            </div>
          </div>

          {/* GITHUB + DELIVERY STATS */}
          <section className="sprint-stats" id="impact">
            <motion.div
              className="sprint-stats-head"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="sprint-eyebrow">By the numbers</span>
              <h2>
                <RevealText text="Real work, measured in code." />
              </h2>
            </motion.div>

            <div className="sprint-stats-grid github-stats-grid">
              {GITHUB_STATS.map((stat, i) => (
                <motion.div
                  className="sprint-stat"
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: i * 0.09 }}
                >
                  <CountUp end={stat.value} suffix={stat.suffix} />
                  <span className="stat-label">{stat.label}</span>
                </motion.div>
              ))}
            </div>

            <p className="sprint-subhead">Two months. Five products. One delivery sprint.</p>
            <div className="sprint-stats-grid">
              {SPRINT_STATS.map((stat, i) => (
                <motion.div
                  className="sprint-stat"
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: i * 0.09 }}
                >
                  <CountUp end={stat.value} suffix={stat.suffix} />
                  <span className="stat-label">{stat.label}</span>
                </motion.div>
              ))}
            </div>
          </section>

          {/* ABOUT & SKILLS COMBINED */}
          <AboutSkills />

          {/* AI & LLMs */}
          <AiExpertise />

          {/* PROJECTS */}
          <section className="projects" id="projects">
            <div className="bg-grid"></div>
            <div className="bg-blur bg-blur-1"></div>
            
            <motion.div 
              className="heading"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span>Projects</span>
              <h2>Some of my work</h2>
            </motion.div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, i) => (
                <motion.div
                  key={project.id}
                  className="card cursor-pointer transition-all duration-500"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.55, delay: (i % 3) * 0.1 }}
                >
                  <TiltCard>
                  <a href={project.link} target="_blank" rel="noreferrer">
                    <div className="relative overflow-hidden rounded-t-2xl">
                      {project.image ? (
                        <img 
                          src={project.image} 
                          alt={project.title}
                          className="w-full h-64 object-cover transition-transform duration-300 hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-64 flex items-center justify-center bg-gradient-to-br from-[#18181B] via-[#0C0C0C] to-[#3F3F46]">
                          <span className="project-placeholder-title font-heading font-extrabold tracking-tight text-light-text/70">
                            {project.title.split(' - ')[0]}
                          </span>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[rgba(15,23,42,0.9)] to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                        <span className="text-primary font-mono text-sm tracking-wider">VIEW PROJECT</span>
                      </div>
                    </div>
                  </a>
                  <div className="p-6 bg-card backdrop-blur-sm rounded-b-2xl">
                    <a href={project.link} target="_blank" rel="noreferrer">
                      <h5 className="mb-3 text-xl font-bold tracking-tight text-foreground font-heading hover:text-accent transition-colors duration-300">
                        {project.title}
                      </h5>
                    </a>
                    <p className="mb-4 font-normal text-muted-text line-clamp-3 text-sm">{project.description}</p>
                    <ul className="project-tech" aria-label={`${project.title} technologies`}>
                      {project.tech.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <div className="flex justify-between items-center">
                      <a
                        href={project.link}
                        target="_blank" 
                        rel="noreferrer"
                        className="inline-flex items-center px-4 py-2 text-sm font-medium text-center text-light-text bg-primary rounded-lg hover:bg-primary-dark focus:ring-4 focus:outline-none focus:ring-primary/30 transition-all duration-300"
                      >
                        View Project
                        <svg
                          className="rtl:rotate-180 w-3.5 h-3.5 ms-2"
                          aria-hidden="true"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 14 10"
                        >
                          <path
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M1 5h12m0 0L9 1m4 4L9 9"
                          />
                        </svg>
                      </a>
                      <div className="flex space-x-2">
                        <span className="w-2 h-2 rounded-full bg-primary"></span>
                        <span className="w-2 h-2 rounded-full bg-accent"></span>
                      </div>
                    </div>
                  </div>
                  </TiltCard>
                </motion.div>
              ))}
            </div>
          </section>

          {/* CONTACT */}
          <section className="contact" id="contact">
            <div className="bg-grid"></div>
            <div className="bg-blur bg-blur-2"></div>
            
            <motion.div 
              className="heading"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span>Contact</span>
              <h2>Connect With Me</h2>
            </motion.div>
            
            <motion.div 
              className="contact-form"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <form action="https://api.web3forms.com/submit" method="POST">
                <input type="hidden" name="access_key" value="e328686c-026c-409e-a26b-5e4472fada65" />
                <input type="hidden" name="from_name" value="Naeem Ashraf Portfolio" />
                <input
                  type="hidden"
                  name="redirect"
                  value={`${window.location.origin}/?contact=success#contact`}
                />
                <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} aria-hidden="true" />

                <div className="input-group">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    aria-label="Your name"
                    autoComplete="name"
                    required
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    aria-label="Your email"
                    autoComplete="email"
                    required
                  />
                </div>

                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  aria-label="Subject"
                  required
                />

                <textarea
                  name="message"
                  placeholder="Your Message"
                  aria-label="Your message"
                  rows="6"
                  required
                ></textarea>

                <button type="submit" className="btn w-full sm:w-auto">
                  Send Message
                </button>

                {contactStatus === 'success' && (
                  <p className="contact-status success" role="status" aria-live="polite">
                    Message sent successfully. Thanks for reaching out!
                  </p>
                )}
              </form>
            </motion.div>
          </section>

          {/* FOOTER */}
          <div className="copyright">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              © 2025 Naeem Ashraf. All Rights Reserved
              <a href="https://github.com/NP5555" target="_blank" rel="noreferrer">
                <FiGithub className="text-xl" />
              </a>
            </motion.p>
          </div>
        </>
      )}
    </div>
  );
};

export default Portfolio;