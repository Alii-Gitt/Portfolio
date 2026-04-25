import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Submitted', formData);
    alert('Message protocol initiated. Transmission successful.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section className="snap-start min-h-screen py-24 px-6 relative w-full flex flex-col items-center justify-center z-10">
      <div className="max-w-3xl w-full">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-white">Establish Connection</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-green-400 to-blue-500 mx-auto rounded-full shadow-[0_0_15px_rgba(74,222,128,0.5)]"></div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-xl p-8 relative border border-surfaceBorder overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/10 rounded-full blur-[80px] pointer-events-none -z-10"></div>
          
          <div className="flex items-center gap-2 mb-8 text-gray-400 border-b border-white/10 pb-4">
            <Terminal size={18} className="text-green-400" />
            <span className="font-mono text-sm tracking-wide">~/contact/message_prompt.sh</span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 font-mono">
            <div>
              <label className="block text-sm text-gray-500 mb-2">
                <span className="text-green-400 mr-2">$</span>
                set_user_name --value
              </label>
              <input 
                type="text" 
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                onFocus={() => setFocused('name')}
                onBlur={() => setFocused(null)}
                className={`w-full bg-black/40 border ${focused === 'name' ? 'border-green-400 shadow-[0_0_10px_rgba(74,222,128,0.2)]' : 'border-white/10'} rounded-lg px-4 py-3 text-white focus:outline-none transition-all duration-300`}
                placeholder="Enter your name..."
              />
            </div>
            
            <div>
              <label className="block text-sm text-gray-500 mb-2">
                <span className="text-green-400 mr-2">$</span>
                set_user_contact --email
              </label>
              <input 
                type="email" 
                required
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                onFocus={() => setFocused('email')}
                onBlur={() => setFocused(null)}
                className={`w-full bg-black/40 border ${focused === 'email' ? 'border-green-400 shadow-[0_0_10px_rgba(74,222,128,0.2)]' : 'border-white/10'} rounded-lg px-4 py-3 text-white focus:outline-none transition-all duration-300`}
                placeholder="Enter your email..."
              />
            </div>

            <div>
              <label className="block text-sm text-gray-500 mb-2">
                <span className="text-green-400 mr-2">$</span>
                cat &lt;&lt; EOF &gt; message.txt
              </label>
              <textarea 
                required
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                onFocus={() => setFocused('message')}
                onBlur={() => setFocused(null)}
                rows={5}
                className={`w-full bg-black/40 border ${focused === 'message' ? 'border-green-400 shadow-[0_0_10px_rgba(74,222,128,0.2)]' : 'border-white/10'} rounded-lg px-4 py-3 text-white focus:outline-none transition-all duration-300 resize-none`}
                placeholder="Type your message here..."
              ></textarea>
            </div>

            <button 
              type="submit"
              className="w-full relative group overflow-hidden rounded-lg p-[1px] mt-4"
            >
              {/* Animated glowing border for the button */}
              <span className="absolute inset-0 bg-gradient-to-r from-green-400 via-blue-500 to-purple-500 opacity-70 group-hover:opacity-100 transition-opacity duration-300"></span>
              <div className="relative bg-black/80 flex items-center justify-center gap-2 w-full h-full py-4 rounded-[7px] text-white font-bold tracking-widest hover:bg-black/60 transition-colors duration-300">
                <Send size={18} />
                EXECUTE PROTOCOL
              </div>
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
