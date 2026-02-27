import React from 'react';
import { 
  Shield, Target, Users, Rocket, Award, Globe, 
  Briefcase, Zap, Cpu, Server, TrendingUp,
  Layout, Video, Radio, Sparkles
} from 'lucide-react';

// import logo from '../../assets/groovsta_logo/logo-dark.png';
import favicon from '../../assets/groovsta_logo/favicon.png';

const Section = ({ title, icon: Icon, children, className = "" }) => (
  <div className={`mb-12 bg-gray-900/40 backdrop-blur-sm p-8 rounded-3xl border border-gray-800/50 hover:border-cyan-500/30 transition-all duration-500 group ${className}`}>
    <div className="flex items-center gap-5 mb-8">
      <div className="p-4 bg-gradient-to-br from-pink-500 to-cyan-500 rounded-2xl shadow-lg shadow-pink-500/20 group-hover:scale-110 transition-transform duration-500">
        <Icon className="text-white" size={28} />
      </div>
      <h2 className="text-3xl font-black text-white tracking-tight">{title}</h2>
    </div>
    <div className="text-gray-400 leading-relaxed space-y-5 text-lg">
      {children}
    </div>
  </div>
);

const ImageBox = ({ src, alt, className = "" }) => (
  <div className={`relative rounded-3xl overflow-hidden border border-gray-800 shadow-2xl ${className}`}>
    <img src={src} alt={alt} className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700" />
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
  </div>
);

const About = () => {
  return (
    <div className="min-h-screen bg-black pt-24 pb-24 px-4 md:px-8 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-pink-600/10 blur-[150px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-cyan-600/10 blur-[150px] rounded-full" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="text-center mb-24">
          <div className="inline-flex items-center gap-2 px-6 py-2 mb-8 rounded-full bg-white/5 border border-white/10 text-cyan-400 font-bold text-xs uppercase tracking-[0.2em] backdrop-blur-md">
            <Sparkles size={14} /> Official Government Project Report
          </div>
          <div className="flex flex-col items-center justify-center mb-8 gap-4">
            <img src={favicon} alt="Groovsta Icon" className="w-20 h-20 md:w-32 md:h-32 object-contain" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8b5cf6] via-[#ec4899] to-[#f97316] font-black text-6xl md:text-9xl tracking-tighter italic leading-none">
              GROOVSTA
            </span>
          </div>
          <p className="text-xl md:text-3xl text-gray-300 font-light max-w-4xl mx-auto leading-relaxed">
            India's Premier <span className="text-white font-bold">Creator, Influencer & Entertainment</span> Super App
          </p>
          
          <div className="mt-12 flex flex-wrap justify-center gap-8 py-6 border-y border-white/5">
            <div className="flex items-center gap-3 text-gray-400">
              <Globe className="text-pink-500" size={20}/>
              <span className="font-semibold tracking-wide">DIGITAL INDIA BASED</span>
            </div>
            <div className="flex items-center gap-3 text-gray-400">
              <Shield className="text-cyan-500" size={20}/>
              <span className="font-semibold tracking-wide">DATA SOVEREIGNTY</span>
            </div>
            <div className="flex items-center gap-3 text-gray-400">
              <Cpu className="text-purple-500" size={20}/>
              <span className="font-semibold tracking-wide">AI-POWERED TOOLS</span>
            </div>
          </div>
        </div>

        {/* 1. Executive Summary with Image */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
          <Section title="1. Executive Summary" icon={Rocket}>
            <p>
              Groovsta is an India-born digital platform integrating social networking, creator economy enablement, 
              AI-powered tools, and a structured digital rewards ecosystem.
            </p>
            <p>
              The platform empowers influencers, actors, and models with verified earning opportunities while ensuring 
              Indian data sovereignty through localized server infrastructure.
            </p>
          </Section>
          <ImageBox 
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80" 
            alt="Team Collaboration"
            className="h-[400px]"
          />
        </div>

        {/* Vision & Mission Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-24">
          <Section title="2. Vision" icon={Target} className="h-full">
            <p className="text-white text-xl font-medium">
              "To build India's biggest creator and entertainment platform where talent can earn, grow, and access real industry work opportunities."
            </p>
            <p>
              Positioning India as a global hub for digital creators and film industry talent.
            </p>
          </Section>
          <Section title="3. Mission" icon={Briefcase} className="h-full">
            <ul className="space-y-4">
              {[
                "Provide structured work opportunities to influencers",
                "Connect creators with film industry projects",
                "Support Digital India and Make in India vision",
                "Provide earning opportunities to youth"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="mt-2 w-1.5 h-1.5 rounded-full bg-cyan-500 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Section>
        </div>

        {/* Problem & Solution with visual contrast */}
        <div className="bg-gray-900/20 rounded-[3rem] p-12 border border-white/5 mb-24">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h3 className="text-pink-500 font-black text-4xl mb-8 flex items-center gap-4">
                <Zap size={32} /> THE CHALLENGE
              </h3>
              <ul className="space-y-6">
                {[
                  "Influencers have followers but no real income",
                  "Small creators lack access to brand deals",
                  "No dedicated Indian platform for film/modeling work",
                  "Foreign apps control creator income and user data"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                    <div className="w-8 h-8 rounded-full bg-pink-500/10 flex items-center justify-center text-pink-500 font-bold shrink-0">!</div>
                    <span className="text-gray-300 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-cyan-500 font-black text-4xl mb-8 flex items-center gap-4">
                <Layout size={32} /> OUR SOLUTION
              </h3>
              <ul className="space-y-6">
                {[
                  "Acting & Film Industry Work integration",
                  "Brand advertisement casting platform",
                  "Modeling opportunities & portfolio building",
                  "AI-powered creator support ecosystem"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                    <div className="w-8 h-8 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-500 font-bold shrink-0">✓</div>
                    <span className="text-gray-300 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* 6. Key Features with dynamic icons */}
        <div className="mb-24">
          <h2 className="text-4xl font-black text-white mb-12 text-center uppercase tracking-widest italic">Core Platform Features</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Video, title: "Short Form", color: "text-pink-500" },
              { icon: Radio, title: "Live Streaming", color: "text-cyan-500" },
              { icon: Cpu, title: "AI Assistant", color: "text-purple-500" },
              { icon: Users, title: "Social Connect", color: "text-blue-500" },
              { icon: Briefcase, title: "Auditions", color: "text-green-500" },
              { icon: Layout, title: "Portfolios", color: "text-orange-500" },
              { icon: TrendingUp, title: "Growth Engine", color: "text-red-500" },
              { icon: Award, title: "Rewards", color: "text-yellow-500" }
            ].map((feature, i) => (
              <div key={i} className="p-8 rounded-3xl bg-white/5 border border-white/5 text-center group hover:bg-white/10 transition-all duration-300">
                <feature.icon className={`mx-auto mb-4 ${feature.color}`} size={32} />
                <span className="text-white font-bold uppercase text-xs tracking-widest">{feature.title}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 7 & 8. Ecosystem with High-Tech feel */}
        <div className="grid lg:grid-cols-3 gap-8 mb-24">
          <div className="lg:col-span-2">
            <Section title="7. How Groovsta Works" icon={Zap}>
              <div className="grid sm:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="text-white font-bold text-sm uppercase tracking-tighter">Engagement Cycle</div>
                  <p className="text-sm">Engagement activities generate reward credits which convert into <span className="text-cyan-400 font-bold">ZylarCoins</span> within the ecosystem.</p>
                </div>
                <div className="space-y-4">
                  <div className="text-white font-bold text-sm uppercase tracking-tighter">Monetization</div>
                  <p className="text-sm">Higher engagement increases earning potential. Integrated wallet manages all earned digital assets securely.</p>
                </div>
              </div>
            </Section>
          </div>
          <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl p-8 border border-cyan-500/20 flex flex-col justify-center items-center text-center">
            <div className="w-20 h-20 rounded-full bg-cyan-500/10 flex items-center justify-center mb-6 border border-cyan-500/30 animate-pulse">
              <Award className="text-cyan-500" size={40} />
            </div>
            <h4 className="text-2xl font-black text-white mb-2 uppercase italic">ZylarCoins</h4>
            <p className="text-gray-500 text-sm">Action-based rewards for watching, posting, and engaging. Real-time value monitoring.</p>
          </div>
        </div>

        {/* 9. Data Protection - High Priority */}
        <div className="mb-24 p-12 rounded-[3rem] bg-gradient-to-r from-cyan-900/20 to-blue-900/20 border border-cyan-500/30 relative overflow-hidden">
          <Server className="absolute top-1/2 right-12 -translate-y-1/2 text-cyan-500/5" size={300} />
          <div className="relative z-10">
            <h2 className="text-4xl font-black text-white mb-8 flex items-center gap-4 uppercase italic">
              <Shield size={40} className="text-cyan-500" /> Data Sovereignty
            </h2>
            <div className="max-w-3xl space-y-6 text-xl text-gray-300">
              <p>
                Groovsta commits to storing and processing Indian user data <span className="text-white font-bold underline decoration-cyan-500">exclusively within India</span> through dedicated server infrastructure.
              </p>
              <p className="text-lg">
                Implementation of AES-256 encryption, role-based access controls (RBAC), and 24/7 infrastructure monitoring to ensure national cybersecurity standards.
              </p>
            </div>
          </div>
        </div>

        {/* Employment & Revenue Model */}
        <div className="grid md:grid-cols-2 gap-8 mb-24">
          <Section title="10. Employment Generation" icon={Users}>
            <div className="flex flex-wrap gap-2">
              {[
                "App Developers", "AI Engineers", "Video Editors", 
                "Casting Teams", "Compliance Staff", "Cybersecurity",
                "Talent Managers", "Creators"
              ].map((tag, i) => (
                <span key={i} className="px-4 py-2 rounded-full bg-white/5 border border-white/5 text-xs font-bold text-cyan-400">
                  {tag}
                </span>
              ))}
            </div>
            <p className="mt-6">Direct and indirect employment for thousands in India's digital economy.</p>
          </Section>
          <Section title="11. Revenue Model" icon={TrendingUp}>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 border-b border-white/5">
                <span>Brand Advertisements</span>
                <span className="text-white font-bold">CORE</span>
              </div>
              <div className="flex justify-between items-center p-3 border-b border-white/5">
                <span>Casting Commissions</span>
                <span className="text-white font-bold">INDUSTRY</span>
              </div>
              <div className="flex justify-between items-center p-3 border-b border-white/5">
                <span>Live Streaming Gifts</span>
                <span className="text-white font-bold">CREATOR</span>
              </div>
              <div className="flex justify-between items-center p-3 border-b border-white/5">
                <span>Premium Features</span>
                <span className="text-white font-bold">SaaS</span>
              </div>
              <div className="flex justify-between items-center p-3 border-b border-white/5">
                <span>Google AdSense</span>
                <span className="text-white font-bold">ADS</span>
              </div>
            </div>
          </Section>
        </div>

        {/* 13. Official Declaration - Final Signature Look */}
        <div className="text-center p-16 bg-white/5 backdrop-blur-3xl rounded-[4rem] border border-white/10 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500" />
          <h2 className="text-2xl font-black text-gray-400 mb-8 tracking-[0.3em] uppercase">Official Declaration</h2>
          <p className="text-2xl md:text-3xl text-white font-light italic max-w-4xl mx-auto leading-relaxed mb-12">
            "Groovsta declares its commitment to operate as a responsible India-first digital platform 
            aligned with national regulatory frameworks and digital sovereignty objectives."
          </p>
          <div className="flex flex-col items-center">
            <img src={favicon} alt="Groovsta Icon" className="w-24 h-24 object-contain mb-4" />
            <div className="text-gray-500 font-bold uppercase text-xs tracking-widest">Digital India Certified Initiative</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
