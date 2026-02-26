import React, { useState, useEffect } from 'react';
import './index.css'
import { ChevronDown, Menu, X, ArrowRight, Sparkles, Zap, Palette, Code, Layers, Globe } from 'lucide-react';
const ModernPortfolio = () => {
  const [scrollY, setScrollY] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const parallaxOffset = scrollY * 0.5;
  const floatAnimation = Math.sin(Date.now() / 1000) * 10;

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(139, 92, 246, 0.3) 0%, transparent 50%)`
          }}
        />
        <div className="absolute inset-0">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-violet-500 opacity-20 animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${Math.random() * 4 + 1}px`,
                height: `${Math.random() * 4 + 1}px`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${Math.random() * 3 + 2}s`
              }}
            />
          ))}
        </div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-black/50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-pink-500 rounded-lg flex items-center justify-center">
                <Sparkles className="w-6 h-6" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">
                NEXUS
              </span>
            </div>
            
            <div className="hidden md:flex space-x-8">
              {['Home', 'Work', 'About', 'Services', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-sm text-gray-300 hover:text-white transition-all duration-300 hover:scale-105"
                >
                  {item}
                </a>
              ))}
            </div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden"
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6">
        <div 
          className="absolute inset-0 opacity-20"
          style={{ transform: `translateY(${parallaxOffset}px)` }}
        >
          <div className="absolute top-20 left-10 w-72 h-72 bg-violet-500 rounded-full filter blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-500 rounded-full filter blur-3xl animate-pulse animation-delay-2000" />
        </div>

        <div className="relative z-10 text-center max-w-5xl mx-auto">
          <div 
            className="inline-block mb-6"
            style={{ transform: `translateY(${floatAnimation}px)` }}
          >
            <span className="px-4 py-2 bg-gradient-to-r from-violet-500/20 to-pink-500/20 border border-violet-500/50 rounded-full text-sm">
              ✨ Welcome to the Future
            </span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-violet-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-gradient">
              Designing
            </span>
            <br />
            <span className="text-white">Tomorrow's Web</span>
          </h1>
          
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            Creating immersive digital experiences that push the boundaries of creativity and innovation
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="group px-8 py-4 bg-gradient-to-r from-violet-500 to-pink-500 rounded-full font-semibold transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-violet-500/50">
              Explore My Work
              <ArrowRight className="inline ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 border border-white/20 rounded-full font-semibold hover:bg-white/10 transition-all duration-300">
              Get in Touch
            </button>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-gray-400" />
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">
                Services
              </span>
            </h2>
            <p className="text-gray-400 text-lg">Transforming ideas into digital reality</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Code, title: 'Web Development', desc: 'Building fast, scalable applications with modern technologies' },
              { icon: Palette, title: 'UI/UX Design', desc: 'Creating intuitive and beautiful user experiences' },
              { icon: Globe, title: 'Digital Strategy', desc: 'Crafting comprehensive digital solutions for growth' }
            ].map((service, index) => (
              <div
                key={index}
                className="group relative p-8 bg-gradient-to-br from-violet-500/10 to-pink-500/10 rounded-2xl border border-white/10 hover:border-violet-500/50 transition-all duration-300 hover:scale-105"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 to-pink-500/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <service.icon className="w-12 h-12 mb-4 text-violet-400" />
                <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-400">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">
                Featured Projects
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[1, 2, 3, 4].map((project) => (
              <div
                key={project}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-violet-500/10 to-pink-500/10 border border-white/10 hover:border-violet-500/50 transition-all duration-300"
              >
                <div className="aspect-video bg-gradient-to-br from-violet-600/20 to-pink-600/20" />
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2">Project {project}</h3>
                  <p className="text-gray-400 mb-4">Innovative digital solution with cutting-edge technology</p>
                  <button className="text-violet-400 hover:text-violet-300 transition-colors">
                    View Case Study <ArrowRight className="inline w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="relative p-16 bg-gradient-to-r from-violet-600/20 to-pink-600/20 rounded-3xl border border-white/10">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Build Something
              <span className="block bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">
                Extraordinary?
              </span>
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Let's collaborate and bring your vision to life
            </p>
            <button className="px-8 py-4 bg-gradient-to-r from-violet-500 to-pink-500 rounded-full font-semibold transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-violet-500/50">
              Start Your Project
              <Zap className="inline ml-2" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">© 2025 NEXUS. Crafted with passion and innovation.</p>
        </div>
      </footer>
    </div>
  );
};

export default ModernPortfolio;