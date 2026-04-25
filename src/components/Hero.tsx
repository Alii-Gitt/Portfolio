import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Terminal } from 'lucide-react';

const Hero = () => {
  const [text, setText] = useState('');
  const fullText = "> initialized personal_portfolio_v1.0\n> status: online\n> connection: secure\n> greeting: Hello, World!\n> ready for input...";

  useEffect(() => {
    let i = 0;
    const intervalId = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(intervalId);
    }, 40);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <section className="snap-start min-h-screen flex items-center justify-center relative w-full pt-20 px-6 md:px-12 z-10 overflow-hidden">
      <div className="max-w-6xl w-full flex flex-col md:flex-row items-center justify-between gap-12">
        
        {/* Left Side: Headline */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1 space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-primary font-mono text-sm">
            <Terminal size={14} /> Systems Online
          </div>
          <h1 className="text-6xl md:text-8xl font-bold font-sans tracking-tight leading-tight text-white drop-shadow-md">
            Muhammad Ali <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-400 to-purple-500 text-4xl md:text-6xl tracking-widest mt-2 block">
              (@rana)
            </span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-lg font-light leading-relaxed">
            Computer Science student specializing in creating responsive, beautiful, and highly functional digital experiences.
          </p>
        </motion.div>

        {/* Right Side: Terminal Simulation */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1 w-full max-w-md"
        >
          <motion.div 
            animate={{ y: [-10, 10, -10] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="glass rounded-xl p-6 font-mono text-sm text-green-400 shadow-[0_0_50px_rgba(59,130,246,0.15)] relative overflow-hidden group border border-white/10"
          >
            {/* Glossy overlay reflection */}
            <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/5 to-transparent rounded-t-xl pointer-events-none"></div>
            
            <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-3 z-10 relative">
              <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
              <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
              <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
              <span className="ml-2 text-xs text-gray-500">guest@portfolio:~</span>
            </div>
            
            <pre className="whitespace-pre-wrap leading-relaxed h-32 z-10 relative text-green-400/90 font-medium tracking-wide">
              {text}
              <motion.span 
                animate={{ opacity: [1, 0] }} 
                transition={{ repeat: Infinity, duration: 0.8 }}
                className="inline-block w-2.5 h-4 bg-green-400 ml-1 translate-y-1 align-baseline shadow-[0_0_8px_#4ade80]" 
              />
            </pre>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Decorative localized glows */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/30 rounded-full blur-[120px] -z-10 pointer-events-none"
      />
      <motion.div 
        animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.15, 0.1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-purple-600/20 rounded-full blur-[120px] -z-10 pointer-events-none"
      />
    </section>
  );
};

export default Hero;
