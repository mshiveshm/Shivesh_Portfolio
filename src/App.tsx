import React, { useState, useEffect } from 'react';
import { motion, useScroll, useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  MapPin, 
  Download, 
  Code2, 
  Database, 
  GitBranch, 
  Trophy,
  Award,
  ExternalLink,
  Calendar,
  Star,
  User
} from 'lucide-react';
import ScrollProgressBar from './components/ScrollProgressBar';
import TypewriterText from './components/TypewriterText';
import CountUpNumber from './components/CountUpNumber';
import ScrollToTopButton from './components/ScrollToTopButton';
import LeetCodeIcon from './components/LeetCodeIcon';

function App() {
  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const educationRef = useRef(null);
  const skillsRef = useRef(null);
  const projectsRef = useRef(null);
  const achievementsRef = useRef(null);
  const certificationsRef = useRef(null);

  const aboutInView = useInView(aboutRef, { once: true });
  const educationInView = useInView(educationRef, { once: true });
  const skillsInView = useInView(skillsRef, { once: true });
  const projectsInView = useInView(projectsRef, { once: true });
  const achievementsInView = useInView(achievementsRef, { once: true });
  const certificationsInView = useInView(certificationsRef, { once: true });

  const socialLinks = [
    { icon: Github, href: 'https://github.com/mshiveshm', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/shivesh-mishra-088991249/', label: 'LinkedIn' },
    { icon: LeetCodeIcon, href: 'https://leetcode.com/u/mshiveshm/', label: 'LeetCode' },
    { icon: Mail, href: 'mailto:mshiveshm777@gmail.com', label: 'Email' },
  ];

  const skills = [
    { category: 'Languages', items: ['C++', 'Python', 'JavaScript', 'HTML', 'CSS'], icon: Code2 },
    { category: 'Frameworks & Libraries', items: ['React', 'Node.js', 'Express.js'], icon: GitBranch },
    { category: 'Databases', items: ['SQL', 'NoSQL (MongoDB)', 'PostgreSQL'], icon: Database },
    { category: 'Tools & APIs', items: ['Git', 'REST APIs', 'Cloudinary', 'Socket.IO'], icon: GitBranch },
    { category: 'Core Concepts', items: ['Data Structures', 'Algorithms', 'OOP', 'OS', 'DBMS'], icon: Code2 },
  ];

  const projects = [
    {
      title: 'SafeGuard',
      tech: 'React, Express, Firebase, Socket.IO, LSTM, CNN',
      period: 'Ongoing',
      description: 'Real-time disaster response platform with ML features for predictive analytics and emergency management.',
      features: ['Real-time notifications', 'ML-powered predictions', 'Emergency response coordination'],
      githubUrl: 'https://github.com/mshiveshm/SafeGuard'
    },
    {
      title: 'Food Rescue',
      tech: 'MERN, JWT, Cloudinary',
      period: 'Jan 2025 – Apr 2025',
      description: 'Role-based food donation platform connecting donors with NGOs through an intuitive admin dashboard.',
      features: ['Role-based authentication', 'Real-time updates', 'Admin dashboard', 'Image upload'],
      githubUrl: 'https://github.com/mshiveshm/Food-Rescue'
    },
    {
      title: 'DocFinder',
      tech: 'React, PostgreSQL, Gemini API',
      period: 'Oct 2024 – Dec 2024',
      description: 'AI-powered lost-and-found portal with advanced search capabilities and secure authentication.',
      features: ['AI-powered search', 'Document matching', 'Secure authentication', 'Real-time notifications'],
      githubUrl: 'https://github.com/mshiveshm/DocFinder'
    }
  ];

  const achievements = [
    { title: 'Open Source Contributor', subtitle: 'GSSoC Extended 2024', icon: Github, count: null },
    { title: '51st Rank', subtitle: 'NCIIPC-AICTE Pentathon 2025', icon: Trophy, count: 22577, suffix: ' participants' },
    { title: 'LeetCode Rating', subtitle: '400+ day streak', icon: Star, count: 1608, suffix: '' },
    { title: '5★ Problem Solving', subtitle: 'HackerRank Certification', icon: Award, count: null },
    { title: '54th Rank', subtitle: 'College Coding Competition', icon: Trophy, count: null },
  ];

  const certifications = [
    {
      title: 'Mastering DSA using C and C++',
      provider: 'Udemy',
      date: '2024'
    },
    {
      title: 'Fundamentals of JavaScript',
      provider: 'Infosys Springboard',
      date: '2024'
    }
  ];

  const education = [
    {
      degree: 'B.Tech - Computer Science and Engineering',
      institution: 'Pranveer Singh Institute of Technology, Kanpur',
      period: '2022 – Present',
      location: 'Kanpur, Uttar Pradesh',
      grade: 'CGPA: 8.77'
    },
    {
      degree: 'Intermediate',
      institution: 'Onkareshwar Saraswati Vidya Niketan, Kanpur',
      period: '2020 – 2021',
      location: 'Kanpur, Uttar Pradesh',
      grade: 'Percentage: 87.20'
    }
  ];

  useEffect(() => {
    // Smooth scrolling for the entire page
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-x-hidden">
      <ScrollProgressBar />

      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center px-4">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-purple-900/20 to-pink-900/20 animate-gradient"></div>
        
        {/* Animated Background Particles */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-blue-400 rounded-full opacity-30"
              animate={{
                x: [0, Math.random() * 100 - 50],
                y: [0, Math.random() * 100 - 50],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                repeatType: 'reverse',
                delay: Math.random() * 2,
              }}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto">
          {/* Profile Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotateY: 180 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1, type: 'spring', stiffness: 100 }}
            className="mb-8 flex justify-center"
          >
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 p-1"
              >
                <div className="w-full h-full rounded-full bg-gray-900"></div>
              </motion.div>
              
              <div className="relative w-48 h-48 rounded-full overflow-hidden border-4 border-transparent bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 p-1">
                <div className="w-full h-full rounded-full bg-gray-800 flex items-center justify-center">
                  {/* Placeholder for photo - replace src with actual photo */}
                  <div className="w-full h-full rounded-full bg-gradient-to-br from-blue-900/50 to-purple-900/50 flex items-center justify-center">
                    <User className="w-20 h-20 text-blue-400" />
                    <div className="absolute inset-0 rounded-full bg-gradient-to-t from-transparent to-blue-500/10"></div>
                  </div>
                  {/* Uncomment and replace with actual photo */}
                  {/* <img 
                    src="/path-to-your-photo.jpg" 
                    alt="Shivesh Mishra" 
                    className="w-full h-full object-cover rounded-full"
                  /> */}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
          >
            Shivesh Mishra
          </motion.h1>

          <div className="mb-6 h-8">
            <TypewriterText 
              text="Results-driven Engineering Graduate | Aspiring Software Developer" 
              delay={1000}
            />
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3, duration: 0.8 }}
            className="flex items-center justify-center text-gray-400 mb-8"
          >
            <MapPin className="w-5 h-5 mr-2" />
            <span>Kanpur, Uttar Pradesh</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.5, duration: 0.8 }}
            className="flex justify-center space-x-6"
          >
            {socialLinks.map((link, index) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-800/50 backdrop-blur-sm rounded-full hover:bg-gray-700/50 transition-all duration-300 group hover:scale-110"
                whileHover={{ y: -5 }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 4 + index * 0.1, type: 'spring', stiffness: 300 }}
              >
                <link.icon className="w-6 h-6 group-hover:text-blue-400 transition-colors duration-300" />
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section ref={aboutRef} className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={aboutInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold mb-8 text-center">About Me</h2>
            <div className="bg-gray-800/30 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/30">
              <p className="text-lg text-gray-300 leading-relaxed">
                I am an engineering student passionate about software development, problem-solving, and building impactful solutions with modern technologies. 
                With a strong foundation in programming languages and frameworks, I enjoy creating innovative projects that solve real-world problems and contribute to open-source communities.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Education Section */}
      <section ref={educationRef} className="py-20 px-4 bg-gray-800/20 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-blue-400/10"
              initial={{ 
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                rotate: 0,
                scale: 0.5
              }}
              animate={educationInView ? {
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                rotate: 360,
                scale: [0.5, 1, 0.7],
              } : {}}
              transition={{
                duration: Math.random() * 4 + 3,
                delay: Math.random() * 2,
                repeat: Infinity,
                repeatType: 'reverse',
                ease: 'easeInOut'
              }}
            >
              <Award className="w-6 h-6" />
            </motion.div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={educationInView ? { opacity: 1, y: 0 } : {}}
            className="text-4xl font-bold mb-12 text-center"
          >
            Academic Qualification
          </motion.h2>

          <div className="space-y-8">
            {education.map((edu, index) => (
              <motion.div
                key={edu.degree}
                initial={{ 
                  opacity: 0, 
                  x: index % 2 === 0 ? -100 : 100,
                  rotateY: index % 2 === 0 ? -45 : 45,
                  scale: 0.8
                }}
                animate={educationInView ? { 
                  opacity: 1, 
                  x: 0,
                  rotateY: 0,
                  scale: 1
                } : {}}
                transition={{ 
                  delay: index * 0.4, 
                  duration: 1,
                  type: 'spring',
                  stiffness: 100
                }}
                whileHover={{ 
                  scale: 1.03,
                  rotateX: 5,
                  rotateY: index % 2 === 0 ? 3 : -3,
                  z: 50,
                  transition: { type: 'spring', stiffness: 400, damping: 10 }
                }}
                className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/30 hover:border-blue-500/50 transition-all duration-500 group transform-gpu hover:shadow-2xl hover:shadow-blue-500/20"
              >
                {/* Animated corner decorations */}
                <motion.div
                  className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-blue-500/30 rounded-tr-lg"
                  animate={{
                    borderColor: ['rgba(59, 130, 246, 0.3)', 'rgba(59, 130, 246, 0.8)', 'rgba(59, 130, 246, 0.3)']
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                />

                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div className="flex-1">
                    <motion.h3 
                      className="text-2xl font-bold text-blue-400 mb-2 group-hover:text-blue-300 transition-colors duration-300"
                      whileHover={{ x: 10 }}
                      transition={{ type: 'spring', stiffness: 400 }}
                    >
                      {edu.degree}
                    </motion.h3>
                    
                    <motion.p 
                      className="text-lg text-white mb-2"
                      initial={{ opacity: 0, y: 10 }}
                      animate={educationInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: (index * 0.4) + 0.2 }}
                    >
                      {edu.institution}
                    </motion.p>
                    
                    <motion.div 
                      className="flex items-center text-gray-400 mb-2"
                      initial={{ opacity: 0, x: -20 }}
                      animate={educationInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: (index * 0.4) + 0.3 }}
                    >
                      <motion.div
                        whileHover={{ rotate: 360, scale: 1.2 }}
                        transition={{ duration: 0.5 }}
                      >
                        <MapPin className="w-4 h-4 mr-2" />
                      </motion.div>
                      <span>{edu.location}</span>
                    </motion.div>
                  </div>
                  
                  <div className="md:text-right">
                    <motion.div 
                      className="flex items-center md:justify-end text-gray-400 mb-2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={educationInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: (index * 0.4) + 0.4 }}
                    >
                      <motion.div
                        whileHover={{ rotate: 360, scale: 1.2 }}
                        transition={{ duration: 0.5 }}
                      >
                        <Calendar className="w-4 h-4 mr-2" />
                      </motion.div>
                      <span>{edu.period}</span>
                    </motion.div>
                    
                    <motion.div 
                      className="text-lg font-semibold text-green-400"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={educationInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ 
                        delay: (index * 0.4) + 0.5,
                        type: 'spring',
                        stiffness: 200
                      }}
                      whileHover={{ 
                        scale: 1.1,
                        color: '#22c55e',
                        transition: { duration: 0.2 }
                      }}
                    >
                      {edu.grade}
                    </motion.div>
                  </div>
                </div>
                
                {/* Enhanced progress indicator with animation */}
                <div className="relative mb-4">
                  <div className="w-full bg-gray-700/50 rounded-full h-3 overflow-hidden border border-gray-600/30">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={educationInView ? { width: '100%' } : {}}
                      transition={{ 
                        delay: (index * 0.4) + 0.7, 
                        duration: 1.5,
                        ease: 'easeOut'
                      }}
                      className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full relative overflow-hidden"
                    >
                      {/* Shimmer effect */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                        animate={{
                          x: ['-100%', '100%']
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: (index * 0.4) + 1.5,
                          ease: 'easeInOut'
                        }}
                      />
                    </motion.div>
                  </div>
                </div>

                {/* Floating achievement badge */}
                <motion.div
                  className="absolute -top-3 -left-3 w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center border-4 border-gray-900 group-hover:border-blue-500 transition-all duration-300"
                  initial={{ opacity: 0, rotate: -180, scale: 0 }}
                  animate={educationInView ? { opacity: 1, rotate: 0, scale: 1 } : {}}
                  transition={{ 
                    delay: (index * 0.4) + 0.8,
                    type: 'spring',
                    stiffness: 200
                  }}
                  whileHover={{
                    rotate: [0, -10, 10, -10, 0],
                    scale: 1.1,
                    transition: { duration: 0.5 }
                  }}
                >
                  <Trophy className="w-6 h-6 text-white" />
                </motion.div>

                {/* Animated border glow effect */}
                <motion.div
                  className="absolute inset-0 rounded-2xl border-2 border-blue-500/0 group-hover:border-blue-500/50"
                  animate={{
                    borderColor: ['rgba(59, 130, 246, 0)', 'rgba(59, 130, 246, 0.5)', 'rgba(59, 130, 246, 0)']
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                />
              </motion.div>
            ))}
          </div>

          {/* Floating academic icons */}
          <motion.div
            className="absolute top-20 right-10 text-blue-400/20"
            animate={{
              y: [0, -20, 0],
              rotate: [0, 5, -5, 0]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          >
            <Award className="w-16 h-16" />
          </motion.div>

          <motion.div
            className="absolute bottom-20 left-10 text-purple-400/20"
            animate={{
              y: [0, 15, 0],
              rotate: [0, -5, 5, 0]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 1
            }}
          >
            <Star className="w-12 h-12" />
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section ref={skillsRef} className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={skillsInView ? { opacity: 1, y: 0 } : {}}
            className="text-4xl font-bold mb-12 text-center"
          >
            Technologies & Skills
          </motion.h2>

          {/* Floating Technology Icons Background */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(15)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-blue-400/10"
                initial={{ 
                  x: Math.random() * window.innerWidth,
                  y: window.innerHeight + 100,
                  rotate: 0,
                  scale: 0.5
                }}
                animate={skillsInView ? {
                  y: Math.random() * window.innerHeight - 200,
                  rotate: 360,
                  scale: [0.5, 1, 0.8],
                } : {}}
                transition={{
                  duration: Math.random() * 3 + 2,
                  delay: Math.random() * 2,
                  repeat: Infinity,
                  repeatType: 'reverse',
                  ease: 'easeInOut'
                }}
              >
                <Code2 className="w-8 h-8" />
              </motion.div>
            ))}
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.category}
                initial={{ 
                  opacity: 0, 
                  y: 100, 
                  rotateX: -90,
                  scale: 0.8
                }}
                animate={skillsInView ? { 
                  opacity: 1, 
                  y: 0, 
                  rotateX: 0,
                  scale: 1
                } : {}}
                transition={{ 
                  delay: index * 0.15, 
                  duration: 0.8,
                  type: 'spring',
                  stiffness: 100
                }}
                whileHover={{ 
                  scale: 1.08, 
                  rotateY: 15,
                  rotateX: 10,
                  z: 50,
                  transition: { type: 'spring', stiffness: 400, damping: 10 }
                }}
                className="bg-gradient-to-br from-gray-800/40 to-gray-900/40 backdrop-blur-sm rounded-xl p-6 border border-gray-700/30 group hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-500 transform-gpu"
              >
                <div className="flex items-center mb-4">
                  <motion.div
                    whileHover={{ 
                      rotate: [0, -10, 10, -10, 0],
                      scale: [1, 1.2, 1.1, 1.2, 1]
                    }}
                    transition={{ duration: 0.6 }}
                  >
                    <skill.icon className="w-8 h-8 text-blue-400 mr-3 group-hover:text-blue-300 transition-colors duration-300" />
                  </motion.div>
                  <h3 className="text-xl font-semibold">{skill.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2 relative">
                  {skill.items.map((item) => (
                    <motion.span
                      key={item}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={skillsInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ 
                        delay: (index * 0.15) + (skill.items.indexOf(item) * 0.05),
                        type: 'spring',
                        stiffness: 200
                      }}
                      whileHover={{ 
                        scale: 1.1,
                        backgroundColor: 'rgba(59, 130, 246, 0.4)',
                        transition: { duration: 0.2 }
                      }}
                      className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-500/30 cursor-pointer transition-all duration-300"
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
                
                {/* Animated border glow effect */}
                <motion.div
                  className="absolute inset-0 rounded-xl border-2 border-blue-500/0 group-hover:border-blue-500/30"
                  animate={{
                    borderColor: ['rgba(59, 130, 246, 0)', 'rgba(59, 130, 246, 0.3)', 'rgba(59, 130, 246, 0)']
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section ref={projectsRef} className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={projectsInView ? { opacity: 1, y: 0 } : {}}
            className="text-4xl font-bold mb-12 text-center"
          >
            Featured Projects
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={projectsInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                whileHover={{ y: -10, rotateX: 5 }}
                className="group perspective-1000"
              >
                <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/30 hover:border-blue-500/50 transition-all duration-300 transform-gpu hover:shadow-2xl hover:shadow-blue-500/20">
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold mb-2 group-hover:text-blue-400 transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-blue-300 text-sm mb-2">{project.tech}</p>
                    <p className="text-gray-400 text-sm">{project.period}</p>
                  </div>
                  
                  <p className="text-gray-300 mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="space-y-2">
                    {project.features.map((feature, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={projectsInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: (index * 0.2) + (i * 0.1) + 0.5 }}
                        className="flex items-center text-sm text-gray-400"
                      >
                        <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-3"></div>
                        {feature}
                      </motion.div>
                    ))}
                  </div>

                  <motion.a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="mt-6 inline-flex items-center text-blue-400 hover:text-blue-300 transition-colors duration-300 group/btn"
                  >
                    <span className="mr-2">View Details</span>
                    <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section ref={achievementsRef} className="py-20 px-4 bg-gray-800/20">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={achievementsInView ? { opacity: 1, y: 0 } : {}}
            className="text-4xl font-bold mb-12 text-center"
          >
            Achievements
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, rotateY: 90 }}
                animate={achievementsInView ? { opacity: 1, rotateY: 0 } : {}}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                whileHover={{ scale: 1.05, rotateZ: 2 }}
                className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 backdrop-blur-sm rounded-xl p-6 border border-purple-500/30 text-center group hover:border-purple-400/50 transition-all duration-300"
              >
                <achievement.icon className="w-12 h-12 text-purple-400 mx-auto mb-4 group-hover:animate-bounce" />
                <h3 className="text-xl font-bold mb-2">{achievement.title}</h3>
                {achievement.count && (
                  <div className="text-3xl font-bold text-blue-400 mb-2">
                    <CountUpNumber 
                      end={achievement.count} 
                      suffix={achievement.suffix}
                      inView={achievementsInView}
                    />
                  </div>
                )}
                <p className="text-gray-400">{achievement.subtitle}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section ref={certificationsRef} className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={certificationsInView ? { opacity: 1, y: 0 } : {}}
            className="text-4xl font-bold mb-12 text-center"
          >
            Certifications
          </motion.h2>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-purple-500"></div>

            {certifications.map((cert, index) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, x: -50 }}
                animate={certificationsInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="relative flex items-start mb-8 last:mb-0"
              >
                {/* Timeline dot */}
                <div className="absolute left-6 w-4 h-4 bg-blue-500 rounded-full border-4 border-gray-900 z-10"></div>
                
                {/* Content */}
                <div className="ml-16 bg-gray-800/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700/30 hover:border-blue-500/30 transition-all duration-300 w-full group">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-semibold group-hover:text-blue-400 transition-colors duration-300">
                      {cert.title}
                    </h3>
                    <span className="flex items-center text-gray-400 text-sm">
                      <Calendar className="w-4 h-4 mr-1" />
                      {cert.date}
                    </span>
                  </div>
                  <p className="text-blue-300">{cert.provider}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="py-12 px-4 bg-gray-900/50 backdrop-blur-sm border-t border-gray-700/30">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <motion.a
              href="/resume.pdf"
              download="Shivesh_Mishra_Resume.pdf"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full font-semibold hover:from-blue-600 hover:to-purple-600 transition-all duration-300 animate-glow group"
            >
              <Download className="w-5 h-5 mr-2 group-hover:animate-bounce" />
              Download Resume
            </motion.a>
          </motion.div>

          <div className="flex justify-center space-x-6 mb-8">
            {socialLinks.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: 10 }}
                className="p-3 bg-gray-800/50 rounded-full hover:bg-blue-500/20 transition-all duration-300"
              >
                <link.icon className="w-6 h-6" />
              </motion.a>
            ))}
          </div>
        </div>
      </footer>

      <ScrollToTopButton />
    </div>
  );
}

export default App;