import React, { useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin } from 'react-icons/fi';
import { SiMedium, SiUpwork } from 'react-icons/si';
import { DoubleSide } from 'three';
import AboutSkills from './components/AboutSkills';
import AiExpertise from './components/AiExpertise';
import cv from './assets/resume/resume.pdf';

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

// WebGL scene content
const WebGLScene = () => {
  return (
    <mesh rotation={[-0.5, 0, 0]}>
      <boxGeometry args={[4, 4, 4]} />
      <meshStandardMaterial 
        color="#18181B" 
        opacity={0.3} 
        transparent 
        side={DoubleSide}
      />
    </mesh>
  );
};

// Floating particle component
const FloatingParticle = ({ index }) => {
  const x = (index % 5) * 1.5 - 3;
  const y = Math.floor(index / 5) * 1.5 - 3;
  
  return (
    <mesh 
      position={[x * 1.5, y * 1.5, -5]}
      rotation={[0, index * 0.5, 0]}
    >
      <sphereGeometry args={[0.1, 16, 16]} />
      <meshStandardMaterial 
        color="#F8FAFC" 
        opacity={0.5} 
        transparent
      />
    </mesh>
  );
};

const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [loading, setLoading] = useState(true);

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

  // Projects data
  const projects = [
    {
      id: 11,
      title: "CricApp - Cricket Scores & PSL Hub",
      description: "Live cricket scores, news and a PSL hub for fans, editors and admins. Delivered the web app, API and data services during a two-month, five-product sprint at D Design Agency, with React Native mobile work started as well.",
      link: "https://github.com/NP5555",
    },
    {
      id: 12,
      title: "Hifzoon - Quran Hifz Academy",
      description: "Online Quran Hifz and recitation academy for students, parents and teachers. Built the backend and web app with role-based dashboards, class scheduling and progress tracking.",
      link: "https://github.com/NP5555",
    },
    {
      id: 13,
      title: "Smart Home Maintenance",
      description: "Home-repair marketplace with verified payouts for home owners, tradesmen and staff. Delivered the backend and web app, including job matching, payment flows and admin tooling.",
      link: "https://github.com/NP5555",
    },
    {
      id: 14,
      title: "CareSaath - Home Nursing Marketplace",
      description: "Home nursing and physiotherapy marketplace connecting families with caregivers and admins. Shipped the backend and web app, with a React Native mobile app on a feature branch.",
      link: "https://github.com/NP5555",
    },
    {
      id: 15,
      title: "Dhobilo - Laundry Aggregator",
      description: "Laundry and dry-cleaning aggregator for customers, vendors and riders. Built the backend and started the web app, designed Pakistan-first with PKR and local payment rails (JazzCash, Easypaisa, Raast, COD).",
      link: "https://github.com/NP5555",
    },
    {
      id: 1,
      title: "InstaFlow - AI-powered Instagram Management",
      description: "Developed InstaFlow, an AI-powered Instagram management platform that helps users automate their Instagram activities using an intelligent agent. The application enables scheduling posts, analyzing engagement, and optimizing content strategy. Built with Next.js, Supabase, and integrated with Instagram API.",
      link: "https://github.com/NP5555",
      image: instaflowImg
    },
    {
      id: 2,
      title: "House Owner Club Backend",
      description: "Built the backend infrastructure for House Owner Club using NestJS and PostgreSQL. The system features JWT authentication, database migrations, and integration with Pinata IPFS for decentralized storage. Provides instant feedback and excellent developer experience, optimized deployment on Render.",
      link: "https://github.com/NP5555",
      image: hocBackendImg
    },
    {
      id: 3,
      title: "Blockchain Chess Arena",
      description: "Created a decentralized, play-to-earn chess platform on blockchain. Blockchain Chess Arena allows users to play chess while earning cryptocurrency, combining strategic gameplay with blockchain rewards. Implements smart contracts for secure transactions, player matching, and reward distribution.",
      link: "https://github.com/NP5555",
      image: chessImg
    },
    {
      id: 4,
      title: "Home Owner Club",
      description: "Developed Home Owner Club, a platform built for everyone who wants to participate in the international property and real estate market. Connects property buyers, sellers, and investors worldwide with tools for property listing, searching, and investment analysis. Features user authentication, property management, interactive maps, messaging system, and payment processing.",
      link: "https://myhoc.io",
      image: hocImg
    },
    {
      id: 5,
      title: "MAAKDREAM Construction Website",
      description: "Professional React-based website for MAAKDREAM, a construction company working with the government in Lahore. Showcases their portfolio of construction projects, services offered, and company information. Features interactive project gallery, service descriptions, team profiles, and contact forms.",
      link: "https://maakdream.com",
      image: maakdreamImg
    },
    {
      id: 6,
      title: "Pawsure - Dog Lovers Community",
      description: "React Native mobile application for dog lovers community called 'Pawsure'. Provides a platform for dog owners to connect, share experiences, find dog-friendly locations, and access pet care resources. Features user profiles, social feed, event scheduling, photo sharing, and real-time notifications. Cross-platform for iOS and Android.",
      link: "https://www.paw-sure.com",
      image: pawsureImg
    },
    {
      id: 7,
      title: "DataRopes.ai",
      description: "Built modern and responsive platform on Webflow, translating design requirements into a fully functional website with optimized user experience, custom animations, and seamless navigation. Leveraged Webflow's CMS capabilities for easy content management and updates.",
      link: "https://www.dataropes.ai/scandinavian-biolabs",
      image: dataropesImg
    },
    {
      id: 8,
      title: "NFT Minting Platform",
      description: "Comprehensive NFT minting platform built with React and Solidity. Integrated with ERC-721 smart contracts, allowing users to create, mint, and trade NFTs on the Ethereum blockchain. Features MetaMask wallet integration, IPFS storage for digital assets, and responsive UI/UX design.",
      link: "https://github.com/NP5555",
      image: ethermintImg
    },
    {
      id: 9,
      title: "Blockchain Wallet Integration",
      description: "Secure cryptocurrency wallet application supporting multiple blockchain networks. Built with React Native for cross-platform functionality. Implements industry-standard security protocols for private key management, transaction signing, and secure storage. Integrated with Web3.js for blockchain interactions.",
      link: "https://github.com/NP5555",
      image: walletImg
    },
    {
      id: 10,
      title: "DeFi Application",
      description: "Decentralized finance application built on Ethereum using Solidity smart contracts and React. Allows users to stake tokens, participate in liquidity pools, and earn yields through smart contract interactions. Features real-time blockchain data feeds and gas optimization for efficient transactions.",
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
              <span>Hello, I'm</span>
              <h1 className="h1">Naeem Ashraf</h1>
              <h2 className="h2">Blockchain Developer &amp; Full Stack Engineer</h2>
              <p className="about-text-expanded">
                I'm a Full-Stack & Blockchain Developer with expertise in building decentralized applications, smart contracts, and modern web platforms. My work is centered around creating secure, scalable, and user-friendly digital solutions. With a strong foundation in web technologies and blockchain frameworks, I strive to deliver innovative products that combine performance, reliability, and seamless user experience.
              </p>
              <div className="flex gap-4 mt-6">
                <a
                  href={cv}
                  target="_blank"
                  rel="noreferrer"
                  download="NaeemAshraf-Resume.pdf"
                  className="btn btn-primary"
                >
                  Download Resume
                </a>
                <a href="#contact" className="btn btn-accent">
                  Contact Me
                </a>
              </div>
            </motion.div>
            
            <motion.div 
              className="home-img"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <img 
                src={mainImg} 
                alt="Naeem Ashraf"
                loading="eager" 
                className="enhanced-image"
              />
              {/* WebGL canvas overlay */}
              <Canvas 
                style={{ 
                  position: 'absolute', 
                  top: 0, 
                  left: 0, 
                  width: '100%', 
                  height: '100%', 
                  zIndex: 0 
                }}
                camera={{ position: [0, 0, 10] }}
              >
                <ambientLight intensity={0.5} />
                <directionalLight position={[5, 5, 5]} intensity={1} />
                <OrbitControls 
                  enableZoom={false} 
                  enablePan={false} 
                  autoRotate={true} 
                  autoRotateSpeed={0.5}
                />
                <WebGLScene />
                <FloatingParticle index={0} />
                <FloatingParticle index={1} />
                <FloatingParticle index={2} />
                <FloatingParticle index={3} />
                <FloatingParticle index={4} />
              </Canvas>
            </motion.div>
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
              {projects.map((project) => (
                <div 
                  key={project.id} 
                  className="card cursor-pointer hover:shadow-2xl transition-all duration-500"
                  onMouseEnter={() => {
                    // subtle hover effect
                  }}
                >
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
                          <span className="font-heading text-3xl font-extrabold tracking-tight text-light-text/70">
                            {project.title.split(' - ')[0]}
                          </span>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[rgba(15,23,42,0.9)] to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                        <span className="text-primary font-mono text-sm tracking-wider">VIEW PROJECT</span>
                      </div>
                    </div>
                  </a>
                  <div className="p-6 bg-[rgba(30,41,59,0.8)] backdrop-blur-sm rounded-b-2xl">
                    <a href={project.link} target="_blank" rel="noreferrer">
                      <h5 className="mb-3 text-xl font-bold tracking-tight text-foreground font-heading hover:text-accent transition-colors duration-300">
                        {project.title}
                      </h5>
                    </a>
                    <p className="mb-4 font-normal text-muted-text line-clamp-3 text-sm">{project.description}</p>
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
                </div>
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
                <input
                  type="hidden"
                  name="access_key"
                  value="YOUR_ACCESS_KEY_HERE"
                />
                
                <div className="input-group">
                <input
                  type="text"
                  name="name"
                    placeholder="Your Name"
                  required
                />
                <input
                  type="email"
                  name="email"
                    placeholder="Your Email"
                    required
                />
                </div>
                
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  required
                />
                
                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows="6"
                  required
                ></textarea>
                
                <button
                  type="submit"
                  className="btn w-full sm:w-auto"
                >
                  Send Message
                </button>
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