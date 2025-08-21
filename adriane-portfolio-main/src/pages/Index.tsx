import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, Linkedin, Github, ExternalLink, GraduationCap, Briefcase, Code, Palette, Award, MapPin, Calendar, ChevronDown, Sparkles, Zap, Heart, Star, Rocket, Users, Globe, Shield } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import ParticleField from "@/components/ParticleField";
import MagneticButton from "@/components/MagneticButton";
import { Drawer, DrawerContent, DrawerTrigger, DrawerClose } from "@/components/ui/drawer";
import { useEffect, useRef, useState } from "react";

const Index = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = hero.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      
      hero.style.setProperty('--mouse-x', `${x}%`);
      hero.style.setProperty('--mouse-y', `${y}%`);
    };

    hero.addEventListener('mousemove', handleMouseMove);
    return () => hero.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Modern Header */}
      <header className="w-full fixed top-0 z-50 glass-morphism border-b border-white/10 backdrop-blur-xl">
        <nav className="container flex items-center justify-between py-4">
          <ScrollReveal delay={100}>
            <a 
              href="/" 
              className="font-heading text-2xl bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent font-bold hover:scale-105 transition-transform duration-300" 
              aria-label="Home - Adriane Sempore"
            >
              Adriane Sempore
            </a>
          </ScrollReveal>
          
          {/* Desktop Navigation */}
          <ScrollReveal delay={200}>
            <div className="hidden lg:flex items-center space-x-8">
              <a 
                href="#about" 
                className="story-link text-foreground font-medium hover:text-primary transition-all duration-300"
              >
                À propos
              </a>
              <a 
                href="#skills" 
                className="story-link text-foreground font-medium hover:text-primary transition-all duration-300"
              >
                Compétences
              </a>
              <a 
                href="#experience" 
                className="story-link text-foreground font-medium hover:text-primary transition-all duration-300"
              >
                Expérience
              </a>
              <a 
                href="#projects" 
                className="story-link text-foreground font-medium hover:text-primary transition-all duration-300"
              >
                Projets
              </a>
              <a 
                href="#contact" 
                className="story-link text-foreground font-medium hover:text-primary transition-all duration-300"
              >
                Contact
              </a>
            </div>
          </ScrollReveal>

          {/* Mobile Navigation */}
          <ScrollReveal delay={200}>
            <div className="lg:hidden">
              <Drawer open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
                <DrawerTrigger asChild>
                  <Button 
                    variant="ghost" 
                    size="icon"
                    className="text-foreground hover:text-primary hover:bg-primary/10"
                  >
                    <ChevronDown size={24} />
                  </Button>
                </DrawerTrigger>
                <DrawerContent className="h-[85vh]">
                  <div className="flex flex-col h-full p-6">
                    <div className="flex items-center justify-between mb-8">
                      <h2 className="font-heading text-2xl text-primary">Menu</h2>
                      <DrawerClose asChild>
                        <Button 
                          variant="ghost" 
                          size="icon"
                          className="text-foreground hover:text-primary"
                        >
                          <ChevronDown size={24} />
                        </Button>
                      </DrawerClose>
                    </div>
                    
                    <nav className="flex flex-col space-y-6">
                      {[
                        { href: "#about", label: "À propos" },
                        { href: "#skills", label: "Compétences" },
                        { href: "#experience", label: "Expérience" },
                        { href: "#projects", label: "Projets" },
                        { href: "#contact", label: "Contact" }
                      ].map((item) => (
                        <DrawerClose key={item.href} asChild>
                          <a 
                            href={item.href} 
                            className="text-xl font-medium text-foreground hover:text-primary transition-colors duration-300 py-3 border-b border-border"
                          >
                            {item.label}
                          </a>
                        </DrawerClose>
                      ))}
                    </nav>
                  </div>
                </DrawerContent>
              </Drawer>
            </div>
          </ScrollReveal>
        </nav>
      </header>

      <main className="relative">
        {/* Hero Section with Interactive Background */}
        <section 
          ref={heroRef}
          className="relative min-h-screen flex items-center justify-center bg-hero overflow-hidden"
        >
          <ParticleField />
          
          {/* Floating geometric shapes */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full blur-xl animate-float" />
            <div className="absolute top-3/4 right-1/4 w-48 h-48 bg-gradient-to-r from-accent/15 to-primary/15 rounded-full blur-2xl animate-bounce-subtle" />
            <div className="absolute bottom-1/4 left-1/3 w-24 h-24 bg-gradient-to-r from-primary/30 to-accent/20 rounded-full blur-lg animate-pulse-scale" />
          </div>

          <div className="container relative z-10">
            <div className="text-center space-y-8 max-w-4xl mx-auto">
              
              {/* Hero Content */}
              <div className="space-y-6">
                <ScrollReveal delay={300}>
                  <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl leading-tight">
                    <span className="block text-foreground font-bold">Adriane</span>
                    <span className="block bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent font-bold animate-gradient-x">
                      Sempore
                    </span>
                  </h1>
                </ScrollReveal>
                
                <ScrollReveal delay={500}>
                  <div className="space-y-4">
                    <p className="text-xl md:text-2xl lg:text-3xl text-primary font-semibold">
                      Étudiante en génie logiciel
                    </p>
                    <p className="text-lg md:text-xl text-foreground/80">
                      Option en gestion et entrepreneuriat en entreprise
                    </p>
                  </div>
                </ScrollReveal>
                
                <ScrollReveal delay={700}>
                  <div className="glass-morphism p-8 rounded-3xl max-w-3xl mx-auto">
                    <p className="text-lg md:text-xl text-paragraph leading-relaxed">
                      "Future ingénieure logicielle passionnée par la création d'expériences numériques intuitives et la qualité des applications, alliant rigueur technique et sens du design."
                    </p>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={900}>
                  <div className="flex flex-wrap gap-4 justify-center pt-8">
                    <MagneticButton 
                      onClick={scrollToProjects}
                      className="group bg-accent text-accent-foreground px-8 py-4 rounded-2xl font-semibold shadow-elegant hover:shadow-glow transition-all duration-500"
                    >
                      <span className="flex items-center">
                        Voir mes projets
                        <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform duration-300" size={20} />
                      </span>
                    </MagneticButton>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={1100}>
                  <div className="flex justify-center space-x-6 pt-4">
                    <a 
                      href="mailto:asemp055@uottawa.ca" 
                      className="text-foreground hover:text-primary transition-colors duration-300 hover:scale-110 transform"
                      aria-label="Email"
                    >
                      <Mail size={24} />
                    </a>
                    <a 
                      href="https://linkedin.com/in/adriane-sempore" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground hover:text-primary transition-colors duration-300 hover:scale-110 transform"
                      aria-label="LinkedIn"
                    >
                      <Linkedin size={24} />
                    </a>
                    <a 
                      href="https://github.com/adriane-sempore" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground hover:text-primary transition-colors duration-300 hover:scale-110 transform"
                      aria-label="GitHub"
                    >
                      <Github size={24} />
                    </a>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <ChevronDown className="text-foreground/60" size={32} />
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="relative py-32 bg-gradient-to-br from-secondary/30 via-background to-secondary/20">
          <div className="container max-w-6xl">
            <ScrollReveal>
              <div className="text-center mb-20">
                <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-foreground font-bold mb-6">
                  À propos de <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">moi</span>
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
              </div>
            </ScrollReveal>

            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <ScrollReveal delay={200}>
                <div className="space-y-8">
                  <div className="glass-morphism p-8 rounded-3xl">
                    <p className="text-lg text-paragraph leading-relaxed">
                      Ingénieure logicielle en formation à l'Université d'Ottawa, je combine compétences techniques et sens stratégique grâce à mon option en gestion et entrepreneuriat en ingénierie. Passionnée par l'UX/UI design, le développement web et mobile, ainsi que l'assurance qualité logicielle, je mets un point d'honneur à créer des solutions performantes, accessibles et agréables à utiliser.
                    </p>
                  </div>
                  
                  <div className="glass-morphism p-8 rounded-3xl">
                    <p className="text-lg text-paragraph leading-relaxed">
                      Mon objectif est de contribuer à des projets à fort impact, en unissant technologie et valeur ajoutée pour les utilisateurs.
                    </p>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={400}>
                <div className="grid gap-6">
                  {[
                    {
                      icon: GraduationCap,
                      title: "Éducation",
                      description: "Baccalauréat en génie logiciel – Université d'Ottawa",
                      subtitle: "Option gestion & entrepreneuriat"
                    },
                    {
                      icon: Rocket,
                      title: "Entrepreneuriat",
                      description: "Participation à des projets académiques et personnels",
                      subtitle: "Développement web et mobile"
                    },
                    {
                      icon: Code,
                      title: "Domaines d'expertise",
                      description: "React, Android, UX/UI Design, Assurance Qualité",
                      subtitle: "Systèmes d'exploitation"
                    },
                    {
                      icon: Globe,
                      title: "Impact",
                      description: "Solutions numériques accessibles",
                      subtitle: "Centrées sur l'utilisateur"
                    }
                  ].map((item, index) => (
                    <div key={index} className="group glass-morphism p-6 rounded-2xl hover:scale-105 transition-all duration-300">
                      <div className="flex items-start space-x-4">
                        <div className="bg-gradient-to-r from-primary to-accent p-3 rounded-xl">
                          <item.icon className="text-white" size={24} />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                          <p className="text-paragraph text-sm mb-1">{item.description}</p>
                          <p className="text-paragraph/70 text-xs">{item.subtitle}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="relative py-32 bg-background">
          <div className="container">
            <ScrollReveal>
              <div className="text-center mb-20">
                <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-foreground font-bold mb-6">
                  Mes <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">compétences</span>
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
              </div>
            </ScrollReveal>

            <div className="grid lg:grid-cols-2 gap-16">
              {/* Technical Skills */}
              <ScrollReveal delay={200}>
                <div className="space-y-8">
                  <div className="text-center">
                    <h3 className="font-heading text-2xl text-foreground font-bold mb-8">
                      Compétences techniques
                    </h3>
                  </div>
                  
                  <div className="space-y-6">
                    {[
                      { category: "Langages", skills: ["Java", "JavaScript", "Python", "SQL"] },
                      { category: "Frameworks & Outils", skills: ["React", "Android Studio", "Git/GitHub"] },
                      { category: "Testing", skills: ["JUnit", "Mockito", "EasyMock", "Tests boîte noire/blanche"] },
                      { category: "Autres", skills: ["Netlify", "Power Automate", "SharePoint", "Excel"] }
                    ].map((group, index) => (
                      <div key={index} className="glass-morphism p-6 rounded-2xl">
                        <h4 className="font-semibold text-foreground mb-4">{group.category}</h4>
                        <div className="flex flex-wrap gap-2">
                          {group.skills.map((skill, skillIndex) => (
                            <span 
                              key={skillIndex}
                              className="px-3 py-1 bg-gradient-to-r from-primary/10 to-accent/10 text-foreground rounded-full text-sm font-medium hover:scale-105 transition-transform duration-200"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              {/* Soft Skills */}
              <ScrollReveal delay={400}>
                <div className="space-y-8">
                  <div className="text-center">
                    <h3 className="font-heading text-2xl text-foreground font-bold mb-8">
                      Soft Skills
                    </h3>
                  </div>
                  
                  <div className="grid gap-6">
                    {[
                      {
                        icon: Shield,
                        title: "Rigueur technique",
                        description: "Attention aux détails et respect des bonnes pratiques"
                      },
                      {
                        icon: Users,
                        title: "Communication claire",
                        description: "Capacité à expliquer des concepts techniques"
                      },
                      {
                        icon: Zap,
                        title: "Résolution de problèmes",
                        description: "Approche analytique et créative"
                      },
                      {
                        icon: Heart,
                        title: "Collaboration en équipe",
                        description: "Travail efficace en environnement collaboratif"
                      }
                    ].map((skill, index) => (
                      <div key={index} className="group glass-morphism p-6 rounded-2xl hover:scale-105 transition-all duration-300">
                        <div className="flex items-start space-x-4">
                          <div className="bg-gradient-to-r from-primary to-accent p-3 rounded-xl">
                            <skill.icon className="text-white" size={24} />
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground mb-2">{skill.title}</h4>
                            <p className="text-paragraph text-sm">{skill.description}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="relative py-32 bg-gradient-to-br from-secondary/30 via-background to-secondary/20">
          <div className="container">
            <ScrollReveal>
              <div className="text-center mb-20">
                <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-foreground font-bold mb-6">
                  Mon <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">parcours</span>
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
              </div>
            </ScrollReveal>

            <div className="max-w-4xl mx-auto space-y-12">
              {/* Education */}
              <ScrollReveal delay={200}>
                <div className="glass-morphism p-8 rounded-3xl">
                  <div className="flex items-start space-x-6">
                    <div className="bg-gradient-to-r from-primary to-accent p-4 rounded-xl">
                      <GraduationCap className="text-white" size={32} />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                        <h3 className="font-heading text-xl font-bold text-foreground">
                          Baccalauréat en génie logiciel
                        </h3>
                        <span className="text-sm text-paragraph/70 font-medium">2023-2028</span>
                      </div>
                      <p className="text-paragraph mb-2">Université d'Ottawa</p>
                      <p className="text-primary font-medium">Option gestion & entrepreneuriat en ingénierie</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              {/* Professional Experience */}
              <ScrollReveal delay={400}>
                <div className="glass-morphism p-8 rounded-3xl">
                  <div className="flex items-start space-x-6">
                    <div className="bg-gradient-to-r from-accent to-primary p-4 rounded-xl">
                      <Briefcase className="text-white" size={32} />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                        <h3 className="font-heading text-xl font-bold text-foreground">
                          Conseillère beauté
                        </h3>
                        <span className="text-sm text-paragraph/70 font-medium">2023-2024</span>
                      </div>
                      <p className="text-paragraph mb-2">Sephora</p>
                      <p className="text-paragraph/80 text-sm">
                        Conseil personnalisé, gestion de la relation client et développement des ventes
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="relative py-32 bg-background">
          <div className="container">
            <ScrollReveal>
              <div className="text-center mb-20">
                <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-foreground font-bold mb-6">
                  Mes <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">projets</span>
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
              </div>
            </ScrollReveal>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: "Application Service PC sur mesure",
                  description: "Application Android avec interface bilingue et gestion multi-rôles",
                  tech: ["Java", "Android Studio", "SQLite"],
                  type: "Mobile App"
                },
                {
                  title: "Fresh Alert",
                  description: "Prototype d'alerte de fraîcheur alimentaire",
                  tech: ["HTML", "CSS", "JavaScript"],
                  type: "Web App"
                },
                {
                  title: "Madribraids",
                  description: "Site vitrine moderne et responsive",
                  tech: ["React", "CSS", "Responsive Design"],
                  type: "Website"
                },
                {
                  title: "Naturium",
                  description: "Site e-commerce avec gestion de produits",
                  tech: ["React", "E-commerce", "UI/UX"],
                  type: "E-commerce"
                },
                {
                  title: "MemoTrip",
                  description: "Jeu de mémoire interactif",
                  tech: ["React", "Game Logic", "Animation"],
                  type: "Game"
                },
                {
                  title: "MLS Dashboard",
                  description: "Tableau de bord interactif avec visualisations",
                  tech: ["React", "Data Viz", "Dashboard"],
                  type: "Dashboard"
                }
              ].map((project, index) => (
                <ScrollReveal key={index} delay={200 + index * 100}>
                  <article className="group glass-morphism p-6 rounded-3xl hover:scale-105 hover:-translate-y-2 transition-all duration-500">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="px-3 py-1 bg-gradient-to-r from-primary/20 to-accent/20 text-primary rounded-full text-xs font-medium">
                          {project.type}
                        </span>
                        <div className="flex space-x-2">
                          <Button 
                            variant="ghost" 
                            size="icon"
                            className="text-foreground hover:text-primary hover:bg-primary/10"
                          >
                            <Github size={16} />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon"
                            className="text-foreground hover:text-primary hover:bg-primary/10"
                          >
                            <ExternalLink size={16} />
                          </Button>
                        </div>
                      </div>
                      
                      <div>
                        <h3 className="font-heading text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                          {project.title}
                        </h3>
                        <p className="text-paragraph text-sm leading-relaxed">
                          {project.description}
                        </p>
                      </div>
                      
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech, techIndex) => (
                          <span 
                            key={techIndex}
                            className="px-2 py-1 bg-foreground/5 text-foreground rounded text-xs"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="relative py-32 bg-gradient-to-br from-secondary/30 via-background to-secondary/20">
          <div className="container max-w-4xl">
            <ScrollReveal>
              <div className="text-center mb-20">
                <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-foreground font-bold mb-6">
                  Restons en <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">contact</span>
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
              </div>
            </ScrollReveal>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <ScrollReveal delay={200}>
                <div className="space-y-8">
                  <div className="glass-morphism p-8 rounded-3xl">
                    <p className="text-lg text-paragraph leading-relaxed mb-6">
                      Intéressé(e) par mon profil ? N'hésitez pas à me contacter pour discuter d'opportunités de collaboration ou pour en savoir plus sur mes projets.
                    </p>
                    
                    <div className="space-y-4">
                      <div className="flex items-center space-x-4">
                        <Mail className="text-primary" size={24} />
                        <span className="text-foreground">asemp055@uottawa.ca</span>
                      </div>
                      <div className="flex items-center space-x-4">
                        <MapPin className="text-primary" size={24} />
                        <span className="text-foreground">Gatineau, Canada</span>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={400}>
                <div className="text-center space-y-8">
                  <div className="glass-morphism p-8 rounded-3xl">
                    <h3 className="font-heading text-xl font-bold text-foreground mb-6">
                      Suivez-moi
                    </h3>
                    
                    <div className="flex justify-center space-x-6">
                      <a 
                        href="mailto:asemp055@uottawa.ca"
                        aria-label="Email"
                      >
                        <MagneticButton className="group bg-primary text-primary-foreground p-4 rounded-2xl shadow-elegant hover:shadow-glow transition-all duration-500">
                          <Mail className="group-hover:scale-110 transition-transform duration-300" size={24} />
                        </MagneticButton>
                      </a>
                      
                      <a 
                        href="https://linkedin.com/in/adriane-sempore"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                      >
                        <MagneticButton className="group bg-accent text-accent-foreground p-4 rounded-2xl shadow-elegant hover:shadow-glow transition-all duration-500">
                          <Linkedin className="group-hover:scale-110 transition-transform duration-300" size={24} />
                        </MagneticButton>
                      </a>
                      
                      <a 
                        href="https://github.com/adriane-sempore"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                      >
                        <MagneticButton className="group bg-foreground text-background p-4 rounded-2xl shadow-elegant hover:shadow-glow transition-all duration-500">
                          <Github className="group-hover:scale-110 transition-transform duration-300" size={24} />
                        </MagneticButton>
                      </a>
                    </div>
                  </div>

                  <MagneticButton 
                    onClick={scrollToContact}
                    className="group bg-gradient-to-r from-primary via-accent to-primary text-white px-12 py-6 rounded-3xl text-lg font-semibold shadow-magnetic hover:shadow-neon transition-all duration-500"
                  >
                    <span className="flex items-center">
                      Démarrons un projet ensemble
                      <Sparkles className="ml-3 group-hover:scale-110 transition-transform duration-300" />
                    </span>
                  </MagneticButton>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-foreground/5 py-12">
        <div className="container text-center">
          <ScrollReveal>
            <p className="text-paragraph/70">
              © 2025 Adriane Sempore. Tous droits réservés.
            </p>
          </ScrollReveal>
        </div>
      </footer>
    </>
  );
};

export default Index;