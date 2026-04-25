import { motion } from 'framer-motion';

const timeline = [
  {
    year: '2024 - Present',
    title: 'B.S. in Computer Science',
    company: 'FAST NUCES LAHORE',
    description: 'Currently pursuing an undergraduate degree in Computer Science. Maintaining a strong academic record with a 3.7 CGPA.'
  },
  {
    year: '2022 - 2024',
    title: 'A-Levels',
    company: 'Lahore Grammar School, Johar Town',
    description: 'Graduated with outstanding academic performance, achieving 2A* and 1A in my final examinations.'
  }
];

const Experience = () => {
  return (
    <section className="snap-start min-h-screen py-24 px-6 relative w-full flex flex-col items-center justify-center z-10">
      <div className="max-w-4xl w-full">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-white">Experience Timeline</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full shadow-[0_0_15px_rgba(168,85,247,0.5)]"></div>
        </motion.div>

        <div className="relative border-l border-white/10 ml-4 md:ml-8 space-y-12 pb-8">
          {timeline.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative pl-8 md:pl-12"
            >
              {/* Glowing Node */}
              <motion.div 
                animate={{ scale: [1, 1.2, 1], opacity: [0.8, 1, 0.8] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: index * 0.5 }}
                className="absolute top-1 -left-[9px] w-4 h-4 rounded-full bg-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.8)] border-2 border-[#0a0a0a]"
              />
              
              <div className="glass rounded-xl p-6 relative group hover:border-purple-500/50 transition-colors duration-300">
                <span className="text-xs font-mono text-purple-400 mb-2 block tracking-wider">{item.year}</span>
                <h3 className="text-xl font-bold text-white mb-1">{item.title}</h3>
                <h4 className="text-sm font-medium text-gray-400 mb-4">{item.company}</h4>
                <p className="text-gray-400 font-light text-sm leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
