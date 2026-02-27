import React from 'react';
import { motion } from 'framer-motion';
import { 
  Coins, TrendingUp, ShieldCheck, Wallet, 
  ArrowUpRight, Users, Zap, BarChart3 
} from 'lucide-react';
import ZylarLogo from '../assets/Coins_logo/Zylar-Logo.png';
import ZylarIcon from '../assets/Coins_logo/zylarcoin.png';

const ZylarRewards = () => {
  const investorStats = [
    { label: 'ICO Price', value: '$0.058', icon: <TrendingUp className="text-green-500" /> },
    { label: 'Global Investors', value: '1M+', icon: <Users className="text-blue-500" /> },
    { label: 'Target Value', value: '$1.00', icon: <Zap className="text-yellow-500" /> },
    { label: 'Reward Pool', value: 'Unlimited', icon: <Coins className="text-pink-500" /> }
  ];

  const features = [
    {
      title: "Earn as You Post",
      description: "Get rewarded in Zylarcoin (ZLC) for high engagement, quality content, and community contributions.",
      icon: <ArrowUpRight className="text-pink-500" />
    },
    {
      title: "Secure Ecosystem",
      description: "Powered by advanced blockchain technology with audits by Halborn and Certik in progress.",
      icon: <ShieldCheck className="text-cyan-500" />
    },
    {
      title: "Real Utility",
      description: "Use your Zylarcoin for merchant payments, exclusive features, or trade on major exchanges.",
      icon: <Wallet className="text-purple-500" />
    },
    {
      title: "Investor Growth",
      description: "Early adopters benefit from the ICO phase and the rapidly expanding Groovsta ecosystem.",
      icon: <BarChart3 className="text-orange-500" />
    }
  ];

  return (
    <section className="py-32 px-6 bg-gradient-to-b from-gray-950 to-black relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/10 blur-[150px] rounded-full -mr-64 -mt-64" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-pink-600/10 blur-[150px] rounded-full -ml-64 -mb-64" />

      <div className="container mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 mb-24">
          {/* Left Side: Branding & Info */}
          <div className="lg:w-1/2">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 bg-pink-500/10 text-pink-500 px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest mb-6"
            >
              <Coins size={14} /> Web3 Rewards
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-black mb-8 leading-tight"
            >
              POST. ENGAGE. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8b5cf6] via-[#ec4899] to-[#f97316]">
                EARN ZYLARCOIN.
              </span>
            </motion.h2>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-gray-400 text-lg leading-relaxed mb-10 max-w-xl"
            >
              Groovsta isn't just a social platform—it's a decentralized economy. 
              We've partnered with <strong>Zylarcoin</strong> to reward our creators 
              and users for their time and creativity.
            </motion.p>

            <div className="grid grid-cols-2 gap-6">
              {investorStats.map((stat, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-gray-900/50 border border-gray-800 p-6 rounded-2xl"
                >
                  <div className="mb-3">{stat.icon}</div>
                  <div className="text-2xl font-black text-white">{stat.value}</div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider font-bold">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Side: Visual representation */}
          <div className="lg:w-1/2 relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              className="relative z-10"
            >
              <img 
                src={ZylarLogo} 
                alt="Zylar Logo" 
                className="w-full max-w-md mx-auto drop-shadow-[0_0_50px_rgba(236,72,153,0.3)]"
              />
            </motion.div>
            
            {/* Floating Icon */}
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 w-24 h-24 hidden md:block"
            >
              <img src={ZylarIcon} alt="Zylar Icon" className="w-full h-full object-contain" />
            </motion.div>
          </div>
        </div>

        {/* Bottom Grid: Features */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-3xl bg-gray-950 border border-gray-900 hover:border-pink-500/50 transition-all group"
            >
              <div className="w-12 h-12 bg-gray-900 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">{feature.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Call to Action for Investors */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 p-12 bg-gradient-to-r from-pink-600 to-purple-700 rounded-[3rem] text-center"
        >
          <h3 className="text-3xl md:text-4xl font-black mb-6">BECOME AN EARLY INVESTOR</h3>
          <p className="text-white/80 mb-10 max-w-2xl mx-auto font-medium">
            The Zylarcoin ICO is live at $0.058. Join the future of decentralized 
            social media and secure your position in the next big crypto ecosystem.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a 
              href="https://zylarcoin.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-8 py-4 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform"
            >
              Visit Zylarcoin.com
            </a>
            <a 
              href="https://ico.zylarcoin.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-8 py-4 bg-black text-white border border-white/20 font-bold rounded-full hover:bg-white/10 transition-colors"
            >
              Join ICO Now
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ZylarRewards;
