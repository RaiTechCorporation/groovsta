import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Play, Upload, Zap, Users, Globe, 
  TrendingUp, Star, Shield, Music, 
  Instagram, Twitter, Github, Mail,
  ChevronRight, Heart, MessageSquare
} from 'lucide-react';

import Navbar from '../../components/Navbar';
import AppShowcase from '../../components/AppShowcase';
import ZylarRewards from '../../components/ZylarRewards';

import logo from '../../assets/groovsta_logo/logo-dark.png';
import favicon from '../../assets/groovsta_logo/favicon.png';

const Landing = () => {
  const navigate = useNavigate();

  const creators = [
    { name: 'Alex Rivera', username: 'arivera_vlogs', followers: '1.2M', likes: '450K', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex' },
    { name: 'Sarah Chen', username: 'schen_dance', followers: '850K', likes: '120K', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
    { name: 'Marcus Tech', username: 'marcus_builds', followers: '2.4M', likes: '890K', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus' },
    { name: 'Elena Joy', username: 'elenajoy', followers: '1.5M', likes: '340K', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Elena' },
  ];

  const steps = [
    { title: 'Create', desc: 'Capture or upload high-quality vertical videos directly from your device.', icon: <Upload size={24} className="text-pink-500" /> },
    { title: 'Personalize', desc: 'Add music, filters, and catchy captions with trending hashtags.', icon: <Music size={24} className="text-cyan-500" /> },
    { title: 'Share', desc: 'Post to your feed and watch your content reach millions instantly.', icon: <Zap size={24} className="text-purple-500" /> },
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-16 overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center px-6">
        {/* Animated Background Gradients */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
          <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-pink-600/20 blur-[120px] rounded-full animate-pulse" />
          <div className="absolute top-[20%] -right-[10%] w-[40%] h-[60%] bg-cyan-600/20 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        <div className="container mx-auto text-center z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500/10 to-cyan-500/10 border border-white/10 px-6 py-2 rounded-full mb-8 backdrop-blur-sm"
          >
            <span className="text-sm md:text-base font-black tracking-[0.2em] uppercase text-transparent bg-clip-text bg-gradient-to-r from-[#8b5cf6] via-[#ec4899] to-[#f97316]">
              Social Media Meets Blockchains
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-6xl md:text-8xl font-black mb-6 tracking-tighter leading-none"
          >
            CREATE. SHARE. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8b5cf6] via-[#ec4899] to-[#f97316]">
              GO VIRAL.
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gray-400 text-xl md:text-2xl max-w-2xl mx-auto mb-10 font-medium"
          >
            The next generation of short-form video. Built for creators, designed for viewers, powered by vibes.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button 
              onClick={() => navigate('/feed')}
              className="group relative px-8 py-4 bg-white text-black font-bold text-lg rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
            >
              <Play fill="black" size={20} />
              Start Watching
            </button>
            <button 
              onClick={() => navigate('/waitlist')}
              className="px-8 py-4 bg-gray-900 text-white font-bold text-lg rounded-full border border-gray-700 hover:border-purple-500 hover:text-purple-500 transition-all flex items-center gap-2"
            >
              <Zap size={20} />
              Join Waitlist
            </button>
          </motion.div>
        </div>

        {/* Floating Mock Preview Card */}
        <motion.div 
          initial={{ opacity: 0, x: 100, rotate: 10 }}
          animate={{ opacity: 1, x: 0, rotate: -5 }}
          transition={{ duration: 1.2, delay: 0.6 }}
          className="absolute right-[5%] bottom-[10%] hidden lg:block w-64 h-96 bg-gray-900 rounded-3xl border border-gray-800 shadow-2xl shadow-pink-500/10 overflow-hidden"
        >
          <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-full bg-pink-500" />
              <div className="w-20 h-2 bg-gray-700 rounded" />
            </div>
            <div className="w-full h-3 bg-gray-800 rounded mb-1" />
            <div className="w-2/3 h-3 bg-gray-800 rounded" />
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20 border-y border-gray-900">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <h3 className="text-4xl font-black mb-1">1M+</h3>
              <p className="text-gray-500 uppercase text-xs tracking-widest font-bold">Registered User</p>
            </div>
            <div>
              <h3 className="text-4xl font-black mb-1">10K+</h3>
              <p className="text-gray-500 uppercase text-xs tracking-widest font-bold">Daily Uploads</p>
            </div>
            <div>
              <h3 className="text-4xl font-black mb-1">1M+</h3>
              <p className="text-gray-500 uppercase text-xs tracking-widest font-bold">Views Monthly</p>
            </div>
            <div>
              <h3 className="text-4xl font-black mb-1">100+</h3>
              <p className="text-gray-500 uppercase text-xs tracking-widest font-bold">Countries</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-32 px-6 bg-gray-950/50">
        <div className="container mx-auto text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-black mb-4">HOW IT WORKS</h2>
          <p className="text-gray-500 max-w-xl mx-auto">Three simple steps to start your journey as a creator on Groovsta.</p>
        </div>
        <div className="container mx-auto grid md:grid-cols-3 gap-12">
          {steps.map((step, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="relative p-10 bg-black border border-gray-900 rounded-3xl group transition-all hover:border-pink-500/50"
            >
              <div className="w-16 h-16 bg-gray-950 rounded-2xl flex items-center justify-center mb-8 border border-gray-800 group-hover:bg-pink-500/10 group-hover:border-pink-500/30 transition-all">
                {step.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 uppercase tracking-tight">{step.title}</h3>
              <p className="text-gray-500 leading-relaxed">{step.desc}</p>
              <div className="absolute top-8 right-8 text-6xl font-black text-gray-900 pointer-events-none group-hover:text-pink-500/10 transition-colors">
                0{i + 1}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* App Showcase */}
      <AppShowcase />

      {/* Crypto Rewards Section */}
      <ZylarRewards />

      {/* Features Grid */}
      <section className="py-32 px-6">
        <div className="container mx-auto grid md:grid-cols-3 gap-12">
          {[
            { icon: <Zap className="text-pink-500" />, title: "Instant Reach", desc: "Our algorithm puts your content in front of the people who love it most, instantly." },
            { icon: <Users className="text-cyan-500" />, title: "Creator Community", desc: "Join millions of creators pushing the boundaries of what's possible in short-form." },
            { icon: <Globe className="text-purple-500" />, title: "Global Stage", desc: "Share your story with the world and connect across borders through video." }
          ].map((feature, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="p-8 rounded-2xl bg-gray-950/50 border border-gray-900 hover:border-gray-700 transition-all"
            >
              <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
              <p className="text-gray-500 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trending Creators */}
      <section className="py-32 px-6 bg-gray-950/50 border-t border-gray-900">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-black mb-4 flex items-center gap-3">
              TRENDING CREATORS <Star className="text-yellow-500 fill-yellow-500" size={32} />
            </h2>
            <p className="text-gray-500 max-w-lg">Meet the creators who are shaping the future of digital entertainment on Groovsta.</p>
          </div>
          <button onClick={() => navigate('/explore')} className="flex items-center gap-2 text-pink-500 font-bold hover:gap-4 transition-all">
            View All Creators <ChevronRight size={20} />
          </button>
        </div>

        <div className="container mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {creators.map((creator, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.02 }}
              className="bg-black border border-gray-900 p-8 rounded-3xl text-center hover:border-cyan-500/50 transition-all group"
            >
              <div className="relative inline-block mb-6">
                <div className="w-24 h-24 rounded-full border-2 border-gray-800 overflow-hidden group-hover:border-cyan-500 transition-colors">
                  <img src={creator.avatar} alt={creator.name} className="w-full h-full object-cover" />
                </div>
                <div className="absolute -bottom-1 -right-1 bg-cyan-500 rounded-full p-1.5 border-4 border-black">
                  <Shield size={12} className="text-white fill-white" />
                </div>
              </div>
              <h4 className="text-xl font-bold text-white mb-1">{creator.name}</h4>
              <p className="text-gray-500 text-sm mb-6">@{creator.username}</p>
              <div className="flex justify-center gap-6 mb-8">
                <div className="text-center">
                  <p className="text-white font-bold">{creator.followers}</p>
                  <p className="text-[10px] uppercase text-gray-500 tracking-widest">Followers</p>
                </div>
                <div className="text-center">
                  <p className="text-white font-bold">{creator.likes}</p>
                  <p className="text-[10px] uppercase text-gray-500 tracking-widest">Likes</p>
                </div>
              </div>
              <button className="w-full py-3 bg-gray-900 text-white rounded-xl font-bold text-sm hover:bg-white hover:text-black transition-all">
                Follow
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Safety & Community Section */}
      <section className="py-32 px-6 overflow-hidden relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-cyan-500/10 blur-[150px] rounded-full z-0" />
        <div className="container mx-auto grid md:grid-cols-2 gap-20 items-center relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 bg-cyan-500/10 text-cyan-500 px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest mb-6">
              <Shield size={14} /> Safety First
            </div>
            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight uppercase">
              A place for <br /> everyone to <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">belong.</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-10">
              We’re committed to maintaining a safe, inclusive community. Our advanced moderation tools and community guidelines ensure that Groovsta remains a positive space for all creators.
            </p>
            <div className="space-y-4">
              {[
                "AI-powered content moderation",
                "Creator privacy controls",
                "Strict community guidelines",
                "24/7 dedicated support team"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-white font-medium">
                  <div className="w-5 h-5 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-500">
                    <Star size={10} fill="currentColor" />
                  </div>
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4 pt-12">
              <div className="aspect-[3/4] bg-gray-900 rounded-3xl overflow-hidden">
                <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80" alt="Community" className="w-full h-full object-cover opacity-60" />
              </div>
              <div className="aspect-[3/4] bg-gray-900 rounded-3xl overflow-hidden translate-x-4">
                <img src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80" alt="Creator" className="w-full h-full object-cover opacity-60" />
              </div>
            </div>
            <div className="space-y-4">
              <div className="aspect-[3/4] bg-gray-900 rounded-3xl overflow-hidden -translate-x-4">
                <img src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80" alt="Event" className="w-full h-full object-cover opacity-60" />
              </div>
              <div className="aspect-[3/4] bg-gray-900 rounded-3xl overflow-hidden">
                <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80" alt="Meeting" className="w-full h-full object-cover opacity-60" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-40 px-6 relative bg-gradient-to-b from-black to-gray-950">
        <div className="container mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-5xl md:text-7xl font-black mb-8 leading-none">
              READY TO BE THE NEXT <br />
              <span className="text-pink-500">BIG THING?</span>
            </h2>
            <p className="text-gray-400 text-xl mb-12 max-w-2xl mx-auto">
              Join millions of creators who have already found their audience on Groovsta.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <button 
                onClick={() => navigate('/waitlist')}
                className="px-12 py-5 bg-white text-black font-black text-xl rounded-2xl hover:bg-purple-500 hover:text-white transition-all shadow-2xl shadow-white/5"
              >
                JOIN THE WAITLIST
              </button>
              <button 
                onClick={() => navigate('/feed')}
                className="px-12 py-5 bg-gray-900 text-white font-black text-xl rounded-2xl border border-gray-800 hover:border-cyan-500 transition-all"
              >
                EXPLORE NOW
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black pt-32 pb-10 px-6 border-t border-gray-900">
        <div className="container mx-auto grid md:grid-cols-4 gap-12 mb-24">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-8">
              <img src={favicon} alt="Groovsta Icon" className="w-10 h-10 object-contain" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8b5cf6] via-[#ec4899] to-[#f97316] font-black text-3xl tracking-tighter italic">
                GROOVSTA
              </span>
            </Link>
            <p className="text-gray-500 leading-relaxed mb-8">
              The premier social media platform for sharing vertical video content. Create, share, and go viral with ease.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-pink-500 transition-all"><Instagram size={18} /></a>
              <a href="#" className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-cyan-500 transition-all"><Twitter size={18} /></a>
              <a href="#" className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-purple-500 transition-all"><Github size={18} /></a>
              <a href="#" className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-blue-500 transition-all"><Mail size={18} /></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-sm">Platform</h4>
            <ul className="space-y-4 text-gray-500">
              <li><Link to="/feed" className="hover:text-pink-500 transition-colors">Feed</Link></li>
              <li><Link to="/explore" className="hover:text-pink-500 transition-colors">Explore</Link></li>
              <li><Link to="/waitlist" className="hover:text-purple-500 transition-colors">Waitlist</Link></li>
              <li><Link to="/upload" className="hover:text-pink-500 transition-colors">Upload</Link></li>
              <li><Link to="/profile" className="hover:text-pink-500 transition-colors">Creator Program</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-sm">Company</h4>
            <ul className="space-y-4 text-gray-500">
              <li><Link to="/about" className="hover:text-cyan-500 transition-colors">About Us</Link></li>
              <li><a href="#" className="hover:text-cyan-500 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-cyan-500 transition-colors">Newsroom</a></li>
              <li><a href="#" className="hover:text-cyan-500 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-sm">Resources</h4>
            <ul className="space-y-4 text-gray-500">
              <li><a href="#" className="hover:text-purple-500 transition-colors">Community Guidelines</a></li>
              <li><a href="#" className="hover:text-purple-500 transition-colors">Safety Center</a></li>
              <li><a href="#" className="hover:text-purple-500 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-purple-500 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="container mx-auto border-t border-gray-900 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-600 text-sm">© 2024 Groovsta Social Media. All rights reserved.</p>
          <div className="flex gap-8 text-gray-600 text-xs font-bold uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
