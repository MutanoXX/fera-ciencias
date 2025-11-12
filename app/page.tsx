'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { 
  Star, Code, Brain, Globe, Users, Zap, ArrowRight, Sparkles, 
  Play, Pause, Volume2, VolumeX, Maximize2, Menu, X,
  TrendingUp, Rocket, Lightbulb, Award, Target, Clock,
  MousePointer, Eye, Heart, Activity, BarChart3, PieChart,
  Settings, Layers, Grid3x3, ZapOff, Wifi, Database
} from 'lucide-react'

export default function ProgramacaoSite() {
  const [showIntro, setShowIntro] = useState(true)
  const [currentSection, setCurrentSection] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(true)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [showMenu, setShowMenu] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [scrollProgress, setScrollProgress] = useState(0)
  const [activeStats, setActiveStats] = useState<number[]>([])
  const [presentationMode, setPresentationMode] = useState(false)
  
  const containerRef = useRef<HTMLDivElement>(null)
  
  const [stars, setStars] = useState<Array<{
    id: number, x: number, y: number, z: number, size: number, 
    brightness: number, speed: number, color: string
  }>>([])
  
  const [nebulas, setNebulas] = useState<Array<{
    id: number, x: number, y: number, size: number, color: string,
    rotation: number, pulseSpeed: number
  }>>([])
  
  const [comets, setComets] = useState<Array<{
    id: number, startX: number, startY: number, endX: number, 
    endY: number, duration: number, trail: Array<{x: number, y: number}>
  }>>([])
  
  const [cosmicDust, setCosmicDust] = useState<Array<{
    id: number, x: number, y: number, z: number, size: number, 
    opacity: number, velocity: {x: number, y: number}
  }>>([])

  const teamMembers = [
    "Alan Filipy",
    "Victor Gabriel", 
    "Maria Eduarda Borges",
    "Nicole Ramos"
  ]

  const sections = [
    {
      id: 'intro',
      title: "Impactos da IA na Programação",
      icon: <Brain className="w-8 h-8" />,
      subtitle: "Revolução Inteligente no Desenvolvimento",
      hero: "A IA está transformando radicalmente a forma como programamos, criando uma nova era de desenvolvimento software super eficiente.",
      content: [
        "A IA está revolucionando a forma como programamos, tornando o desenvolvimento mais eficiente e produtivo.",
        "Ferramentas como GitHub Copilot, ChatGPT e outros assistentes de IA ajudam programadores a escrever código mais rapidamente.",
        "Automação de tarefas repetitivas permite foco em soluções criativas e complexas.",
        "IA ajuda na detecção de bugs e otimização de performance automaticamente.",
        "Sistemas de IA generativa criam código completo a partir de descrições em linguagem natural."
      ],
      benefits: [
        "Aumento de produtividade em até 40%",
        "Redução de erros e bugs em 60%",
        "Aprendizado acelerado de novas tecnologias",
        "Foco em arquitetura e soluções inovadoras",
        "Desenvolvimento 24/7 sem cansaço humano"
      ],
      stats: [
        { label: "Produtividade", value: 40, unit: "%", icon: <TrendingUp className="w-5 h-5" /> },
        { label: "Redução de Bugs", value: 60, unit: "%", icon: <Zap className="w-5 h-5" /> },
        { label: "Velocidade", value: 3, unit: "x", icon: <Rocket className="w-5 h-5" /> },
        { label: "Precisão", value: 95, unit: "%", icon: <Target className="w-5 h-5" /> }
      ]
    },
    {
      id: 'benefits',
      title: "Benefícios da Programação",
      icon: <Users className="w-8 h-8" />,
      subtitle: "Impacto Global e Oportunidades Ilimitadas",
      hero: "A programação é a linguagem do futuro, capacitando indivíduos e empresas a transformarem ideias em realidade digital.",
      content: [
        "A programação transforma ideias em soluções digitais que impactam milhões de vidas.",
        "Desenvolvimento de sistemas que otimizam processos empresariais e governamentais.",
        "Criação de aplicativos que facilitam o dia a dia das pessoas.",
        "Inovação tecnológica que impulsiona o crescimento econômico.",
        "Resolução de problemas complexos através de algoritmos e lógica computacional."
      ],
      benefits: [
        "Resolução de problemas reais",
        "Oportunidades de emprego em alta demanda",
        "Trabalho remoto e flexibilidade global",
        "Salários competitivos e crescimento profissional",
        "Capacidade de criar produtos do zero"
      ],
      stats: [
        { label: "Vagas Abertas", value: 1500000, unit: "+", icon: <Activity className="w-5 h-5" /> },
        { label: "Crescimento", value: 22, unit: "%/ano", icon: <BarChart3 className="w-5 h-5" /> },
        { label: "Salário Médio", value: 15000, unit: "R$", icon: <TrendingUp className="w-5 h-5" /> },
        { label: "Satisfação", value: 87, unit: "%", icon: <Heart className="w-5 h-5" /> }
      ]
    },
    {
      id: 'english',
      title: "Importância do Inglês na Programação",
      icon: <Globe className="w-8 h-8" />,
      subtitle: "A Linguagem Universal da Tecnologia",
      hero: "O inglês não é apenas um idioma na programação - é o gateway para o conhecimento global e oportunidades ilimitadas.",
      content: [
        "O inglês é a língua universal da tecnologia e programação.",
        "Documentação oficial de todas as tecnologias está em inglês.",
        "Comunidades globais de desenvolvedores se comunicam em inglês.",
        "Acesso a recursos educacionais e tutoriais de qualidade.",
        "Participação em conferências internacionais e eventos tech."
      ],
      benefits: [
        "Acesso a documentação oficial",
        "Participação em comunidades internacionais",
        "Oportunidades de trabalho global",
        "Aprendizado contínuo com recursos atualizados",
        "Networking com desenvolvedores mundiais"
      ],
      stats: [
        { label: "Documentação", value: 95, unit: "% em inglês", icon: <Database className="w-5 h-5" /> },
        { label: "Comunidades", value: 500, unit: "milhões", icon: <Users className="w-5 h-5" /> },
        { label: "Recursos", value: 10, unit: "x mais", icon: <Lightbulb className="w-5 h-5" /> },
        { label: "Oportunidades", value: 300, unit: "% mais", icon: <Globe className="w-5 h-5" /> }
      ]
    }
  ]

  // Enhanced galaxy generation
  useEffect(() => {
    // Generate 3D stars with depth
    const generatedStars = Array.from({ length: 500 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      z: Math.random() * 100,
      size: Math.random() * 3 + 0.5,
      brightness: Math.random() * 0.9 + 0.1,
      speed: Math.random() * 0.5 + 0.1,
      color: ['#ffffff', '#ffd4e5', '#d4e5ff', '#fff4d4'][Math.floor(Math.random() * 4)]
    }))
    setStars(generatedStars)

    // Generate enhanced nebulas
    const generatedNebulas = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 400 + 300,
      color: [
        'rgba(138, 43, 226, 0.15)', 
        'rgba(255, 0, 255, 0.1)', 
        'rgba(75, 0, 130, 0.15)', 
        'rgba(147, 51, 234, 0.12)', 
        'rgba(219, 39, 119, 0.1)',
        'rgba(59, 130, 246, 0.1)',
        'rgba(236, 72, 153, 0.08)',
        'rgba(168, 85, 247, 0.12)'
      ][i],
      rotation: Math.random() * 360,
      pulseSpeed: Math.random() * 10 + 15
    }))
    setNebulas(generatedNebulas)

    // Generate comets with trails
    const generatedComets = Array.from({ length: 5 }, (_, i) => ({
      id: i,
      startX: Math.random() * 100,
      startY: Math.random() * 100,
      endX: Math.random() * 100,
      endY: Math.random() * 100,
      duration: Math.random() * 15 + 20,
      trail: Array.from({ length: 20 }, () => ({ x: 0, y: 0 }))
    }))
    setComets(generatedComets)

    // Generate cosmic dust with physics
    const generatedCosmicDust = Array.from({ length: 100 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      z: Math.random() * 100,
      size: Math.random() * 2 + 0.3,
      opacity: Math.random() * 0.7 + 0.1,
      velocity: {
        x: (Math.random() - 0.5) * 0.1,
        y: (Math.random() - 0.5) * 0.1
      }
    }))
    setCosmicDust(generatedCosmicDust)

    // Animate stats on mount
    const timer = setTimeout(() => {
      setActiveStats([0, 1, 2, 3])
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  // Mouse tracking for parallax
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Scroll progress
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrollPercent = (scrollTop / docHeight) * 100
      setScrollProgress(scrollPercent)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      switch(e.key) {
        case 'ArrowRight':
          setCurrentSection(prev => Math.min(prev + 1, sections.length - 1))
          break
        case 'ArrowLeft':
          setCurrentSection(prev => Math.max(prev - 1, 0))
          break
        case 'f':
          setPresentationMode(!presentationMode)
          break
        case 'm':
          setIsMuted(!isMuted)
          break
        case ' ':
          e.preventDefault()
          setIsPlaying(!isPlaying)
          break
      }
    }
    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [presentationMode, isMuted, isPlaying])

  // Timer for intro
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIntro(false)
    }, 8000)
    return () => clearTimeout(timer)
  }, [])

  const navigateToSection = useCallback((index: number) => {
    setCurrentSection(index)
    const element = document.getElementById(`section-${index}`)
    element?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen()
      setIsFullscreen(true)
    } else {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }, [])

  const StatCounter = ({ value, unit, duration = 2000 }: { value: number, unit: string, duration?: number }) => {
    const [displayValue, setDisplayValue] = useState(0)
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
      if (isVisible) {
        const increment = value / (duration / 16)
        let current = 0
        const timer = setInterval(() => {
          current += increment
          if (current >= value) {
            setDisplayValue(value)
            clearInterval(timer)
          } else {
            setDisplayValue(Math.floor(current))
          }
        }, 16)
        return () => clearInterval(timer)
      }
    }, [isVisible, value, duration])

    useEffect(() => {
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      })
      const element = document.getElementById(`stat-${value}`)
      if (element) observer.observe(element)
      return () => observer.disconnect()
    }, [value])

    return (
      <div id={`stat-${value}`} className="text-center">
        <div className="text-3xl font-bold text-purple-300">
          {displayValue.toLocaleString()}{unit}
        </div>
      </div>
    )
  }

  if (showIntro) {
    return (
      <div className="min-h-screen bg-black text-white overflow-hidden relative" ref={containerRef}>
        {/* Enhanced 3D Galaxy Background */}
        <div className="absolute inset-0">
          <div className="galaxy-bg-3d"></div>
          
          {/* Multiple nebula layers */}
          {nebulas.map((nebula, index) => (
            <div
              key={nebula.id}
              className="nebula-3d"
              style={{
                left: `${nebula.x}%`,
                top: `${nebula.y}%`,
                width: `${nebula.size}px`,
                height: `${nebula.size}px`,
                background: `radial-gradient(circle at 30% 30%, ${nebula.color} 0%, transparent 70%)`,
                transform: `translate(-50%, -50%) rotate(${nebula.rotation}deg)`,
                animation: `nebula-pulse-3d ${nebula.pulseSpeed}s ease-in-out infinite`,
                animationDelay: `${index * 0.5}s`,
                zIndex: index
              }}
            />
          ))}
          
          {/* Cosmic dust with physics */}
          {cosmicDust.map((dust) => (
            <div
              key={dust.id}
              className="cosmic-dust-3d"
              style={{
                left: `${dust.x}%`,
                top: `${dust.y}%`,
                width: `${dust.size}px`,
                height: `${dust.size}px`,
                opacity: dust.opacity,
                transform: `translate(-50%, -50%) translateZ(${dust.z}px)`,
                animation: `float-dust-3d ${20 + dust.id * 0.5}s ease-in-out infinite`
              }}
            />
          ))}
          
          {/* 3D Stars with depth */}
          {stars.map((star) => (
            <div
              key={star.id}
              className="star-3d animate-pulse"
              style={{
                left: `${star.x}%`,
                top: `${star.y}%`,
                width: `${star.size}px`,
                height: `${star.size}px`,
                opacity: star.brightness,
                backgroundColor: star.color,
                boxShadow: `0 0 ${star.size * 3}px ${star.color}`,
                transform: `translate(-50%, -50%) translateZ(${star.z}px)`,
                animationDelay: `${Math.random() * 3}s`
              }}
            />
          ))}
          
          {/* Enhanced comets with trails */}
          {comets.map((comet) => (
            <div
              key={comet.id}
              className="comet-3d"
              style={{
                left: `${comet.startX}%`,
                top: `${comet.startY}%`,
                animation: `comet-fly-3d ${comet.duration}s linear infinite`
              }}
            >
              <div className="comet-head-3d"></div>
              <div className="comet-tail-3d">
                {Array.from({ length: 15 }, (_, i) => (
                  <div
                    key={i}
                    className="comet-trail-particle"
                    style={{
                      animationDelay: `${i * 0.1}s`,
                      opacity: 1 - (i * 0.06)
                    }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Enhanced Intro Content */}
        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
          <div className="text-center space-y-8 animate-fade-in-3d">
            <div className="space-y-6">
              <div className="relative">
                <h1 className="text-7xl md:text-9xl font-black bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600 bg-clip-text text-transparent animate-glow-3d">
                  PROGRAMAÇÃO
                </h1>
                <div className="absolute inset-0 text-7xl md:text-9xl font-black bg-gradient-to-r from-purple-600 to-pink-400 bg-clip-text text-transparent blur-xl animate-glow-3d">
                  PROGRAMAÇÃO
                </div>
              </div>
              <p className="text-3xl md:text-4xl text-purple-200 animate-slide-up-3d font-light tracking-wide">
                O Futuro do Desenvolvimento
              </p>
            </div>

            <div className="space-y-8 animate-slide-up-delay-3d">
              <div className="flex items-center justify-center space-x-4">
                <Sparkles className="w-8 h-8 text-purple-400 animate-spin" />
                <span className="text-2xl text-purple-300 font-medium">Apresentação de Trabalho</span>
                <Sparkles className="w-8 h-8 text-purple-400 animate-spin" />
              </div>

              <div className="space-y-6">
                <div className="flex items-center justify-center space-x-6">
                  <Code className="w-12 h-12 text-purple-400 animate-bounce" />
                  <h2 className="text-3xl font-semibold text-purple-200">Estadual São Luiz</h2>
                  <Code className="w-12 h-12 text-purple-400 animate-bounce" />
                </div>

                <div className="space-y-4">
                  <p className="text-xl text-purple-300 font-medium">Integrantes do Grupo:</p>
                  <div className="flex flex-wrap justify-center gap-4">
                    {teamMembers.map((member, index) => (
                      <Badge 
                        key={index} 
                        className="bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xl px-6 py-3 animate-bounce-in-3d border-2 border-purple-400 hover:scale-110 transition-transform"
                        style={{ animationDelay: `${index * 0.3}s` }}
                      >
                        {member}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="animate-pulse-slow-3d">
              <div className="flex items-center justify-center space-x-3">
                <div className="w-3 h-3 bg-purple-400 rounded-full animate-bounce"></div>
                <p className="text-purple-300 text-xl">Preparando apresentação...</p>
                <div className="w-3 h-3 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        </div>

        <style jsx>{`
          @keyframes fade-in-3d {
            from { 
              opacity: 0;
              transform: scale(0.8) rotateX(10deg);
            }
            to { 
              opacity: 1;
              transform: scale(1) rotateX(0deg);
            }
          }
          
          @keyframes slide-up-3d {
            from { 
              opacity: 0;
              transform: translateY(50px) rotateX(15deg);
            }
            to { 
              opacity: 1;
              transform: translateY(0) rotateX(0deg);
            }
          }
          
          @keyframes slide-up-delay-3d {
            from { 
              opacity: 0;
              transform: translateY(80px) rotateX(20deg);
            }
            to { 
              opacity: 1;
              transform: translateY(0) rotateX(0deg);
            }
          }
          
          @keyframes glow-3d {
            0%, 100% { 
              filter: drop-shadow(0 0 30px rgba(168, 85, 247, 0.8)) drop-shadow(0 0 60px rgba(236, 72, 153, 0.6));
              transform: scale(1);
            }
            50% { 
              filter: drop-shadow(0 0 50px rgba(168, 85, 247, 1)) drop-shadow(0 0 80px rgba(236, 72, 153, 0.8));
              transform: scale(1.02);
            }
          }
          
          @keyframes bounce-in-3d {
            0% { 
              opacity: 0;
              transform: scale(0.2) rotateY(90deg);
            }
            50% { 
              opacity: 1;
              transform: scale(1.1) rotateY(0deg);
            }
            100% { 
              opacity: 1;
              transform: scale(1) rotateY(0deg);
            }
          }
          
          @keyframes pulse-slow-3d {
            0%, 100% { 
              opacity: 0.6;
              transform: scale(1);
            }
            50% { 
              opacity: 1;
              transform: scale(1.05);
            }
          }

          .galaxy-bg-3d {
            position: absolute;
            width: 400%;
            height: 400%;
            top: -150%;
            left: -150%;
            background: 
              radial-gradient(ellipse at 15% 25%, rgba(138, 43, 226, 0.2) 0%, transparent 35%),
              radial-gradient(ellipse at 55% 75%, rgba(255, 0, 255, 0.15) 0%, transparent 45%),
              radial-gradient(ellipse at 85% 15%, rgba(75, 0, 130, 0.18) 0%, transparent 40%),
              radial-gradient(ellipse at 35% 85%, rgba(236, 72, 153, 0.12) 0%, transparent 50%),
              radial-gradient(ellipse at 65% 45%, rgba(59, 130, 246, 0.1) 0%, transparent 55%),
              radial-gradient(ellipse at center, rgba(147, 51, 234, 0.1) 0%, rgba(0, 0, 0, 0.98) 80%);
            animation: rotate-3d-1 120s linear infinite;
          }

          .galaxy-bg-3d::before {
            content: '';
            position: absolute;
            width: 100%;
            height: 100%;
            background: 
              radial-gradient(ellipse at 20% 60%, rgba(219, 39, 119, 0.1) 0%, transparent 70%),
              radial-gradient(ellipse at 80% 30%, rgba(168, 85, 247, 0.08) 0%, transparent 65%);
            animation: rotate-3d-2 90s linear infinite reverse;
          }

          .galaxy-bg-3d::after {
            content: '';
            position: absolute;
            width: 100%;
            height: 100%;
            background: 
              radial-gradient(ellipse at 45% 65%, rgba(139, 92, 246, 0.09) 0%, transparent 75%),
              radial-gradient(ellipse at 70% 40%, rgba(236, 72, 153, 0.07) 0%, transparent 80%);
            animation: rotate-3d-3 100s linear infinite;
          }

          .nebula-3d {
            position: absolute;
            border-radius: 50%;
            filter: blur(25px);
            pointer-events: none;
            mix-blend-mode: screen;
          }

          .cosmic-dust-3d {
            position: absolute;
            background: linear-gradient(45deg, rgba(255, 255, 255, 0.9), rgba(200, 200, 255, 0.7));
            border-radius: 50%;
            filter: blur(1px);
            pointer-events: none;
          }

          .star-3d {
            position: absolute;
            border-radius: 50%;
            pointer-events: none;
          }

          .comet-3d {
            position: absolute;
            pointer-events: none;
          }

          .comet-head-3d {
            width: 6px;
            height: 6px;
            background: white;
            border-radius: 50%;
            box-shadow: 0 0 20px rgba(255, 255, 255, 1), 0 0 40px rgba(168, 85, 247, 0.8);
          }

          .comet-tail-3d {
            position: absolute;
            top: 2px;
            left: 6px;
            display: flex;
            align-items: center;
          }

          .comet-trail-particle {
            width: 3px;
            height: 3px;
            background: linear-gradient(90deg, rgba(255, 255, 255, 0.9), rgba(168, 85, 247, 0.6));
            border-radius: 50%;
            margin-right: 2px;
            filter: blur(1px);
            animation: comet-trail-pulse 1s ease-in-out infinite;
          }

          @keyframes rotate-3d-1 {
            from { transform: rotate(0deg) scale(1); }
            to { transform: rotate(360deg) scale(1); }
          }

          @keyframes rotate-3d-2 {
            from { transform: rotate(0deg) scale(1.1); }
            to { transform: rotate(-360deg) scale(1.1); }
          }

          @keyframes rotate-3d-3 {
            from { transform: rotate(0deg) scale(0.9); }
            to { transform: rotate(360deg) scale(0.9); }
          }

          @keyframes nebula-pulse-3d {
            0%, 100% { 
              opacity: 0.2;
              transform: translate(-50%, -50%) scale(1) rotate(0deg);
            }
            50% { 
              opacity: 0.8;
              transform: translate(-50%, -50%) scale(1.3) rotate(180deg);
            }
          }

          @keyframes float-dust-3d {
            0%, 100% { 
              transform: translate(-50%, -50%) translateZ(0px);
              opacity: 0.2;
            }
            25% { 
              transform: translate(-30%, -60%) translateZ(20px);
              opacity: 0.8;
            }
            50% { 
              transform: translate(20%, -80%) translateZ(-10px);
              opacity: 0.4;
            }
            75% { 
              transform: translate(-60%, -40%) translateZ(30px);
              opacity: 0.9;
            }
          }

          @keyframes comet-fly-3d {
            0% {
              transform: translate(0, 0) scale(0);
              opacity: 0;
            }
            5% {
              transform: translate(20px, 15px) scale(1);
              opacity: 1;
            }
            95% {
              transform: translate(600px, 450px) scale(1);
              opacity: 1;
            }
            100% {
              transform: translate(650px, 500px) scale(0);
              opacity: 0;
            }
          }

          @keyframes comet-trail-pulse {
            0%, 100% { opacity: 0.6; }
            50% { opacity: 1; }
          }

          .animate-fade-in-3d {
            animation: fade-in-3d 3s ease-out;
          }

          .animate-slide-up-3d {
            animation: slide-up-3d 2s ease-out 0.8s both;
          }

          .animate-slide-up-delay-3d {
            animation: slide-up-delay-3d 2.5s ease-out 1.5s both;
          }

          .animate-glow-3d {
            animation: glow-3d 4s ease-in-out infinite;
          }

          .animate-bounce-in-3d {
            animation: bounce-in-3d 0.8s ease-out both;
          }

          .animate-pulse-slow-3d {
            animation: pulse-slow-3d 3s ease-in-out infinite;
          }
        `}</style>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative" ref={containerRef}>
      {/* Enhanced 3D Galaxy Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="galaxy-bg-3d"></div>
        
        {/* Multiple nebula layers */}
        {nebulas.map((nebula, index) => (
          <div
            key={nebula.id}
            className="nebula-3d"
            style={{
              left: `${nebula.x}%`,
              top: `${nebula.y}%`,
              width: `${nebula.size}px`,
              height: `${nebula.size}px`,
              background: `radial-gradient(circle at 30% 30%, ${nebula.color} 0%, transparent 70%)`,
              transform: `translate(-50%, -50%) rotate(${nebula.rotation}deg)`,
              animation: `nebula-pulse-3d ${nebula.pulseSpeed}s ease-in-out infinite`,
              animationDelay: `${index * 0.5}s`,
              zIndex: index
            }}
          />
        ))}
        
        {/* Cosmic dust with physics */}
        {cosmicDust.map((dust) => (
          <div
            key={dust.id}
            className="cosmic-dust-3d"
            style={{
              left: `${dust.x}%`,
              top: `${dust.y}%`,
              width: `${dust.size}px`,
              height: `${dust.size}px`,
              opacity: dust.opacity,
              transform: `translate(-50%, -50%) translateZ(${dust.z}px)`,
              animation: `float-dust-3d ${20 + dust.id * 0.5}s ease-in-out infinite`
            }}
          />
        ))}
        
        {/* 3D Stars with depth */}
        {stars.map((star) => (
          <div
            key={star.id}
            className="star-3d animate-pulse"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.brightness,
              backgroundColor: star.color,
              boxShadow: `0 0 ${star.size * 3}px ${star.color}`,
              transform: `translate(-50%, -50%) translateZ(${star.z}px)`,
              animationDelay: `${Math.random() * 3}s`
            }}
          />
        ))}
        
        {/* Enhanced comets with trails */}
        {comets.map((comet) => (
          <div
            key={comet.id}
            className="comet-3d"
            style={{
              left: `${comet.startX}%`,
              top: `${comet.startY}%`,
              animation: `comet-fly-3d ${comet.duration}s linear infinite`
            }}
          >
            <div className="comet-head-3d"></div>
            <div className="comet-tail-3d">
              {Array.from({ length: 15 }, (_, i) => (
                <div
                  key={i}
                  className="comet-trail-particle"
                  style={{
                    animationDelay: `${i * 0.1}s`,
                    opacity: 1 - (i * 0.06)
                  }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-purple-900/30 z-50">
        <div 
          className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Enhanced Header with Controls */}
      <header className="relative z-10 bg-black/60 backdrop-blur-xl border-b border-purple-500/30">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Code className="w-10 h-10 text-purple-400 animate-pulse" />
              <div>
                <h1 className="text-3xl font-black bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                  PROGRAMAÇÃO
                </h1>
                <p className="text-purple-300 text-sm">Estadual São Luiz</p>
              </div>
            </div>
            
            {/* Control Panel */}
            <div className="flex items-center space-x-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsPlaying(!isPlaying)}
                className="text-purple-300 hover:text-purple-100"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMuted(!isMuted)}
                className="text-purple-300 hover:text-purple-100"
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleFullscreen}
                className="text-purple-300 hover:text-purple-100"
              >
                <Maximize2 className="w-4 h-4" />
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setPresentationMode(!presentationMode)}
                className="text-purple-300 hover:text-purple-100"
              >
                <Settings className="w-4 h-4" />
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowMenu(!showMenu)}
                className="text-purple-300 hover:text-purple-100 md:hidden"
              >
                {showMenu ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Enhanced Navigation */}
      <nav className={`relative z-10 ${showMenu ? 'block' : 'hidden md:block'}`}>
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-wrap justify-center gap-3">
            {sections.map((section, index) => (
              <Button
                key={section.id}
                onClick={() => navigateToSection(index)}
                className={`bg-purple-600/80 hover:bg-purple-700/90 backdrop-blur-sm transition-all duration-500 hover:scale-105 ${
                  currentSection === index ? 'ring-4 ring-purple-400 scale-105 shadow-lg shadow-purple-500/50' : ''
                }`}
              >
                {section.icon}
                <span className="ml-2">{section.title}</span>
              </Button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10">
        {sections.map((section, sectionIndex) => (
          <section
            key={section.id}
            id={`section-${sectionIndex}`}
            className="min-h-screen flex items-center justify-center px-4 py-20"
          >
            <div className="max-w-7xl mx-auto w-full">
              {/* Section Header */}
              <div className="text-center mb-16 animate-fade-in">
                <div className="flex justify-center mb-6">
                  <div className="p-6 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full shadow-2xl shadow-purple-500/50 animate-pulse">
                    {section.icon}
                  </div>
                </div>
                <h2 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600 bg-clip-text text-transparent mb-4">
                  {section.title}
                </h2>
                <p className="text-2xl text-purple-300 font-light mb-8">{section.subtitle}</p>
                <p className="text-xl text-purple-200 max-w-4xl mx-auto leading-relaxed">
                  {section.hero}
                </p>
              </div>

              {/* Stats Dashboard */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
                {section.stats.map((stat, index) => (
                  <Card 
                    key={index}
                    className="bg-purple-950/60 backdrop-blur-md border-purple-500/30 hover:bg-purple-950/80 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-purple-500/30"
                  >
                    <CardContent className="p-6 text-center">
                      <div className="flex justify-center mb-3 text-purple-400">
                        {stat.icon}
                      </div>
                      <div className="text-sm text-purple-300 mb-2">{stat.label}</div>
                      <StatCounter value={stat.value} unit={stat.unit} />
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Content Grid */}
              <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-8">
                  <div className="flex items-center space-x-4">
                    <Zap className="w-8 h-8 text-purple-400" />
                    <h3 className="text-3xl font-bold text-purple-200">Pontos Principais</h3>
                  </div>
                  <div className="space-y-6">
                    {section.content.map((point, index) => (
                      <Card 
                        key={index}
                        className="bg-purple-900/40 backdrop-blur-sm border-purple-500/20 hover:bg-purple-900/60 transition-all duration-500 hover:scale-102 hover:shadow-lg hover:shadow-purple-500/20 group"
                      >
                        <CardContent className="p-6">
                          <div className="flex items-start space-x-4">
                            <div className="p-2 bg-purple-600 rounded-full group-hover:bg-purple-500 transition-colors">
                              <ArrowRight className="w-5 h-5 text-white" />
                            </div>
                            <p className="text-purple-100 text-lg leading-relaxed">{point}</p>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="flex items-center space-x-4">
                    <Sparkles className="w-8 h-8 text-purple-400" />
                    <h3 className="text-3xl font-bold text-purple-200">Benefícios</h3>
                  </div>
                  <div className="space-y-4">
                    {section.benefits.map((benefit, index) => (
                      <Card 
                        key={index}
                        className="bg-gradient-to-r from-purple-800/40 to-pink-800/40 backdrop-blur-sm border-purple-400/20 hover:from-purple-800/60 hover:to-pink-800/60 transition-all duration-500 hover:scale-102 group"
                      >
                        <CardContent className="p-5">
                          <div className="flex items-center space-x-4">
                            <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse group-hover:scale-150 transition-transform"></div>
                            <span className="text-purple-100 text-lg">{benefit}</span>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        ))}

        {/* Team Section */}
        <section className="relative z-10 py-20">
          <div className="container mx-auto px-4">
            <Separator className="bg-purple-500/30 mb-12" />
            <div className="text-center space-y-8">
              <h3 className="text-4xl font-bold text-purple-300">Integrantes do Grupo</h3>
              <div className="flex flex-wrap justify-center gap-6">
                {teamMembers.map((member, index) => (
                  <Badge 
                    key={index} 
                    className="bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xl px-8 py-4 hover:from-purple-700 hover:to-pink-700 transition-all duration-500 hover:scale-110 shadow-lg hover:shadow-purple-500/50 border-2 border-purple-400"
                  >
                    {member}
                  </Badge>
                ))}
              </div>
              <div className="flex items-center justify-center space-x-4 mt-8">
                <Award className="w-8 h-8 text-yellow-400" />
                <p className="text-purple-400 text-2xl">Estadual São Luiz</p>
                <Award className="w-8 h-8 text-yellow-400" />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Keyboard Shortcuts Help */}
      {presentationMode && (
        <div className="fixed bottom-4 left-4 bg-black/80 backdrop-blur-md p-4 rounded-lg border border-purple-500/30 z-50">
          <h4 className="text-purple-300 font-semibold mb-2">Atalhos:</h4>
          <div className="text-purple-200 text-sm space-y-1">
            <div>← → Navegar seções</div>
            <div>F Modo apresentação</div>
            <div>M Áudio</div>
            <div>Espaço Play/Pause</div>
          </div>
        </div>
      )}

      <style jsx>{`
        .galaxy-bg-3d {
          position: absolute;
          width: 400%;
          height: 400%;
          top: -150%;
          left: -150%;
          background: 
            radial-gradient(ellipse at 15% 25%, rgba(138, 43, 226, 0.2) 0%, transparent 35%),
            radial-gradient(ellipse at 55% 75%, rgba(255, 0, 255, 0.15) 0%, transparent 45%),
            radial-gradient(ellipse at 85% 15%, rgba(75, 0, 130, 0.18) 0%, transparent 40%),
            radial-gradient(ellipse at 35% 85%, rgba(236, 72, 153, 0.12) 0%, transparent 50%),
            radial-gradient(ellipse at 65% 45%, rgba(59, 130, 246, 0.1) 0%, transparent 55%),
            radial-gradient(ellipse at center, rgba(147, 51, 234, 0.1) 0%, rgba(0, 0, 0, 0.98) 80%);
          animation: rotate-3d-1 120s linear infinite;
        }

        .galaxy-bg-3d::before {
          content: '';
          position: absolute;
          width: 100%;
          height: 100%;
          background: 
            radial-gradient(ellipse at 20% 60%, rgba(219, 39, 119, 0.1) 0%, transparent 70%),
            radial-gradient(ellipse at 80% 30%, rgba(168, 85, 247, 0.08) 0%, transparent 65%);
          animation: rotate-3d-2 90s linear infinite reverse;
        }

        .galaxy-bg-3d::after {
          content: '';
          position: absolute;
          width: 100%;
          height: 100%;
          background: 
            radial-gradient(ellipse at 45% 65%, rgba(139, 92, 246, 0.09) 0%, transparent 75%),
            radial-gradient(ellipse at 70% 40%, rgba(236, 72, 153, 0.07) 0%, transparent 80%);
          animation: rotate-3d-3 100s linear infinite;
        }

        .nebula-3d {
          position: absolute;
          border-radius: 50%;
          filter: blur(25px);
          pointer-events: none;
          mix-blend-mode: screen;
        }

        .cosmic-dust-3d {
          position: absolute;
          background: linear-gradient(45deg, rgba(255, 255, 255, 0.9), rgba(200, 200, 255, 0.7));
          border-radius: 50%;
          filter: blur(1px);
          pointer-events: none;
        }

        .star-3d {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
        }

        .comet-3d {
          position: absolute;
          pointer-events: none;
        }

        .comet-head-3d {
          width: 6px;
          height: 6px;
          background: white;
          border-radius: 50%;
          box-shadow: 0 0 20px rgba(255, 255, 255, 1), 0 0 40px rgba(168, 85, 247, 0.8);
        }

        .comet-tail-3d {
          position: absolute;
          top: 2px;
          left: 6px;
          display: flex;
          align-items: center;
        }

        .comet-trail-particle {
          width: 3px;
          height: 3px;
          background: linear-gradient(90deg, rgba(255, 255, 255, 0.9), rgba(168, 85, 247, 0.6));
          border-radius: 50%;
          margin-right: 2px;
          filter: blur(1px);
          animation: comet-trail-pulse 1s ease-in-out infinite;
        }

        @keyframes rotate-3d-1 {
          from { transform: rotate(0deg) scale(1); }
          to { transform: rotate(360deg) scale(1); }
        }

        @keyframes rotate-3d-2 {
          from { transform: rotate(0deg) scale(1.1); }
          to { transform: rotate(-360deg) scale(1.1); }
        }

        @keyframes rotate-3d-3 {
          from { transform: rotate(0deg) scale(0.9); }
          to { transform: rotate(360deg) scale(0.9); }
        }

        @keyframes nebula-pulse-3d {
          0%, 100% { 
            opacity: 0.2;
            transform: translate(-50%, -50%) scale(1) rotate(0deg);
          }
          50% { 
            opacity: 0.8;
            transform: translate(-50%, -50%) scale(1.3) rotate(180deg);
          }
        }

        @keyframes float-dust-3d {
          0%, 100% { 
            transform: translate(-50%, -50%) translateZ(0px);
            opacity: 0.2;
          }
          25% { 
            transform: translate(-30%, -60%) translateZ(20px);
            opacity: 0.8;
          }
          50% { 
            transform: translate(20%, -80%) translateZ(-10px);
            opacity: 0.4;
          }
          75% { 
            transform: translate(-60%, -40%) translateZ(30px);
            opacity: 0.9;
          }
        }

        @keyframes comet-fly-3d {
          0% {
            transform: translate(0, 0) scale(0);
            opacity: 0;
          }
          5% {
            transform: translate(20px, 15px) scale(1);
            opacity: 1;
          }
          95% {
            transform: translate(600px, 450px) scale(1);
            opacity: 1;
          }
          100% {
            transform: translate(650px, 500px) scale(0);
            opacity: 0;
          }
        }

        @keyframes comet-trail-pulse {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }

        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 1; }
        }
      `}</style>
    </div>
  )
}