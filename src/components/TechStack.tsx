import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const TransparentImage = ({ src, alt, className }: { src: string, alt: string, className?: string }) => {
  const [dataUrl, setDataUrl] = useState<string>(src);

  useEffect(() => {
    const img = new Image();
    img.crossOrigin = "Anonymous";
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.drawImage(img, 0, 0);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;
      for (let i = 0; i < data.length; i += 4) {
        if (data[i] > 230 && data[i+1] > 230 && data[i+2] > 230) {
          data[i+3] = 0;
        }
      }
      ctx.putImageData(imageData, 0, 0);
      setDataUrl(canvas.toDataURL());
    };
    img.src = src;
  }, [src]);

  return <img src={dataUrl} alt={alt} className={className} />;
};

const technologies = [
  { name: 'React', character: 'Ichigo Kurosaki', img: '/characters/ichigo.png', color: '#ff5f56' },
  { name: 'C', character: 'Byakuya Kuchiki', img: '/characters/byakuya.png', color: '#06B6D4' },
  { name: 'C++', character: 'Kenpachi Zaraki', img: '/characters/kenpachi.png', color: '#ffbd2e' },
  { name: 'Python', character: 'Rukia Kuchiki', img: '/characters/rukia.png', color: '#27c93f' },
  { name: 'JavaScript', character: 'Grimmjow Jaegerjaquez', img: '/characters/grimmjow.png', color: '#f7df1e' },
  { name: 'Node.js', character: 'Sosuke Aizen', img: '/characters/aizen.png', color: '#339933' },
  { name: 'Assembly', character: 'Shinji Hirako', img: '/characters/shinji.png', color: '#8b0000' },
  { name: 'SQL', character: 'Kisuke Urahara', img: '/characters/urahara.png', color: '#008bb9' },
];

const TechStack = () => {
  return (
    <section className="snap-start min-h-screen py-24 px-6 relative w-full flex flex-col items-center justify-center z-10 overflow-hidden">
      <div className="max-w-5xl w-full">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-white">My Deck</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-purple-500 mx-auto rounded-full shadow-[0_0_15px_rgba(59,130,246,0.5)]"></div>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-6 md:gap-10 pb-12">
          {technologies.map((tech, index) => {
            const randomDelay = Math.random() * 2;
            const randomY = Math.floor(Math.random() * 15) + 10;
            return (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1, type: "spring", stiffness: 100 }}
              >
                <motion.div
                  animate={{ y: [-randomY, randomY, -randomY] }}
                  transition={{ 
                    duration: 4 + Math.random() * 3, 
                    repeat: Infinity, 
                    ease: "easeInOut",
                    delay: randomDelay 
                  }}
                  className="group relative cursor-pointer flex flex-col items-center"
                >
                  <div className="w-28 h-28 md:w-40 md:h-40 relative flex items-center justify-center transition-transform duration-500 group-hover:scale-[1.15]">
                    <TransparentImage 
                      src={tech.img} 
                      alt={tech.name} 
                      className="w-full h-full object-contain drop-shadow-[0_0_15px_rgba(255,255,255,0.1)] group-hover:drop-shadow-[0_0_25px_rgba(255,255,255,0.5)] transition-all duration-300 z-10"
                    />
                    {/* Subtle color highlight glowing behind character on hover */}
                    <div 
                      className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity duration-300 pointer-events-none rounded-full blur-2xl z-0"
                      style={{ backgroundColor: tech.color }}
                    />
                  </div>
                  
                  {/* Information Tags below the picture - Character Names Removed */}
                  <div className="mt-4 text-center flex flex-col items-center">
                    <span 
                      className="px-4 py-1 text-sm md:text-base font-mono font-extrabold uppercase rounded shadow-lg transition-transform duration-300 group-hover:scale-110 drop-shadow-md z-10 text-white"
                      style={{ backgroundColor: tech.color, textShadow: '0 2px 4px rgba(0,0,0,0.5)', border: `1px solid ${tech.color}` }}
                    >
                      {tech.name}
                    </span>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
