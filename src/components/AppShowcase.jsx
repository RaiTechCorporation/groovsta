import React from 'react';
import { motion } from 'framer-motion';
import LocationImg from '../assets/Mobile_Screen/Location.jpeg';
import LoginImg from '../assets/Mobile_Screen/Login.jpeg';
import MessageImg from '../assets/Mobile_Screen/Message.jpeg';
import SettingImg from '../assets/Mobile_Screen/Setting.jpeg';
import SignUpImg from '../assets/Mobile_Screen/Sign UP & Start Journey.jpeg';
import StartImg from '../assets/Mobile_Screen/Start.jpeg';
import WalletImg from '../assets/Mobile_Screen/coin_wallet.jpeg';
import ProfileEditImg from '../assets/Mobile_Screen/Profile_Edit.jpeg';
import ProfileImg from '../assets/Mobile_Screen/Profile.jpeg';

const AppShowcase = () => {
  const screens = [
    {
      title: 'Start Journey',
      description: 'Begin your creative adventure with a single tap.',
      image: StartImg,
      color: 'from-pink-500 to-purple-600'
    },
    {
      title: 'Secure Login',
      description: 'Fast and secure access to your creator profile.',
      image: LoginImg,
      color: 'from-blue-500 to-cyan-600'
    },
    {
      title: 'Sign Up',
      description: 'Join the community and start sharing your vibes.',
      image: SignUpImg,
      color: 'from-orange-500 to-red-600'
    },
    {
      title: 'Profile',
      description: 'Showcase your content and grow your audience.',
      image: ProfileImg,
      color: 'from-pink-400 to-rose-600'
    },
    {
      title: 'Edit Profile',
      description: 'Personalize your presence on the platform.',
      image: ProfileEditImg,
      color: 'from-cyan-400 to-sky-600'
    },
    {
      title: 'Wallet',
      description: 'Manage your Zylar coins and rewards easily.',
      image: WalletImg,
      color: 'from-yellow-400 to-amber-600'
    },
    {
      title: 'Connect',
      description: 'Stay in touch with your fans and fellow creators.',
      image: MessageImg,
      color: 'from-green-500 to-emerald-600'
    },
    {
      title: 'Explore',
      description: 'Find trending content and creators around you.',
      image: LocationImg,
      color: 'from-purple-500 to-indigo-600'
    },
    {
      title: 'Customize',
      description: 'Tailor your experience with advanced settings.',
      image: SettingImg,
      color: 'from-gray-700 to-gray-900'
    }
  ];

  return (
    <section className="py-32 px-6 bg-black">
      <div className="container mx-auto text-center mb-20">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-black mb-4 uppercase tracking-tighter"
        >
          EXPERIENCE THE <span className="text-pink-500">APP</span>
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-gray-500 max-w-xl mx-auto"
        >
          A seamless mobile experience designed for the next generation of digital creators.
        </motion.p>
      </div>

      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {screens.map((screen, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group relative flex flex-col items-center"
          >
            {/* Phone Mockup Wrapper */}
            <div className="relative w-64 h-[500px] bg-gray-900 rounded-[3rem] p-3 border-[6px] border-gray-800 shadow-2xl overflow-hidden transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-2">
              {/* Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-800 rounded-b-2xl z-20" />
              
              {/* Image Container */}
              <div className="w-full h-full rounded-[2.2rem] overflow-hidden bg-black relative">
                <img 
                  src={screen.image} 
                  alt={screen.title} 
                  className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${screen.color} opacity-10 group-hover:opacity-20 transition-opacity`} />
              </div>
            </div>

            {/* Details */}
            <div className="mt-8 text-center max-w-xs">
              <h3 className="text-xl font-bold mb-2 text-white group-hover:text-pink-500 transition-colors">
                {screen.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {screen.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default AppShowcase;
