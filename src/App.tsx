
import Starfield from './components/Starfield';
import BackgroundWave from './components/BackgroundWave';
import Hero from './components/Hero';
import TechStack from './components/TechStack';
import ProjectGallery from './components/ProjectGallery';
import Experience from './components/Experience';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-black text-gray-200 relative overflow-hidden">
      {/* Deep Space Starfield Background */}
      <Starfield />
      
      {/* Animated Flowing Wave */}
      <BackgroundWave />
      
      {/* Navigation Layer */}
      <nav className="fixed top-0 w-full z-50 glass rounded-none border-t-0 border-x-0 border-b border-white/5 py-4 px-6 md:px-12 flex justify-between items-center transition-all duration-300">
        <div className="font-mono font-bold text-xl tracking-tighter">
          <span className="text-primary">&lt;</span>
          PORTFOLIO 
          <span className="text-primary animate-pulse ml-0.5">_</span>
          <span className="text-primary">&gt;</span>
        </div>
        <div className="hidden md:flex gap-8 font-mono text-sm text-gray-400">
          <a href="#" className="hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all duration-300">~/home</a>
          <a href="#" className="hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all duration-300">~/projects</a>
          <a href="#" className="hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all duration-300">~/experience</a>
          <a href="#" className="hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all duration-300">~/contact</a>
        </div>
      </nav>

      {/* Primary Layout orchestration */}
      <main className="relative z-10 h-screen w-full overflow-y-scroll overflow-x-hidden snap-y snap-mandatory scroll-smooth">
        <Hero />
        <TechStack />
        <ProjectGallery />
        <Experience />
        <Contact />
        
        <footer className="snap-start relative z-10 py-10 text-center text-sm font-mono text-gray-600 glass border-b-0 border-x-0 border-white/5 rounded-none">
          <p className="mb-2">System architecture initialized {new Date().getFullYear()}. Built with React, Tailwind CSS, & Framer Motion.</p>
          <div className="flex items-center justify-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_#22c55e]"></div>
            <p className="text-xs text-green-500">All systems functional</p>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;
