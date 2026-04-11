import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Mail, Zap, CheckCircle, ChevronRight, ArrowRight, AlertCircle, Loader2 } from 'lucide-react';
import MailchimpSubscribe from "react-mailchimp-subscribe";

// REPLACE THIS WITH YOUR MAILCHIMP ACTION URL
// Found in Audience > Signup forms > Embedded forms > Form Action
const MAILCHIMP_URL = "https://gmail.us1.list-manage.com/subscribe/post?u=198dfa5cb5b805ce08156e4f0&id=4a9b689565&f_id=00efcfe0f0";

const CustomForm = ({ status, message, onValidated }) => {
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    email &&
      email.indexOf("@") > -1 &&
      onValidated({
        EMAIL: email,
      });
  };

  if (status === "success") {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-green-500/10 border border-green-500/20 p-10 rounded-3xl backdrop-blur-md text-center"
      >
        <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-500/20">
          <CheckCircle size={40} className="text-white" />
        </div>
        <h3 className="text-2xl font-bold mb-2">You're on the list!</h3>
        <p className="text-gray-400 mb-8">
          We'll notify you as soon as early access begins. Get ready to groove!
        </p>
        <button
          onClick={() => navigate('/')}
          className="text-white font-bold flex items-center gap-2 mx-auto hover:text-purple-400 transition-colors"
        >
          Back to Home
          <ChevronRight size={18} />
        </button>
      </motion.div>
    );
  }

  return (
    <div className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-md">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
          <input
            type="email"
            required
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-purple-500 transition-colors text-white placeholder:text-gray-600"
          />
        </div>
        <button
          type="submit"
          disabled={status === "sending"}
          className="w-full bg-white text-black font-black py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-purple-500 hover:text-white transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {status === "sending" ? (
            <>
              <Loader2 className="animate-spin" size={20} />
              Joining...
            </>
          ) : (
            <>
              Join Waitlist
              <ArrowRight size={20} />
            </>
          )}
        </button>
      </form>

      {status === "error" && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 p-3 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-2 text-red-400 text-sm"
          dangerouslySetInnerHTML={{ __html: message }}
        />
      )}

      <p className="text-center text-gray-500 text-sm mt-6">
        No spam, ever. Only the grooviest updates.
      </p>
    </div>
  );
};

const Waitlist = () => {
  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-12 px-6 overflow-hidden relative">
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[10%] -left-[10%] w-[60%] h-[60%] bg-purple-600/20 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[10%] -right-[10%] w-[50%] h-[50%] bg-pink-600/20 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '1.5s' }} />
      </div>

      <div className="container mx-auto max-w-4xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-white/10 px-4 py-1.5 rounded-full mb-6 backdrop-blur-sm">
            <Zap size={16} className="text-purple-500 fill-purple-500" />
            <span className="text-sm font-bold tracking-wider uppercase text-purple-400">
              Coming Soon
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter leading-tight">
            BE THE FIRST TO <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-orange-500">
              JOIN THE VIBE.
            </span>
          </h1>
          
          <p className="text-gray-400 text-xl max-w-2xl mx-auto font-medium">
            Join the exclusive waitlist for early access to Groovsta. 
            Create, share, and earn rewards in the next generation of social media.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-md mx-auto"
        >
          <MailchimpSubscribe
            url={MAILCHIMP_URL}
            render={({ subscribe, status, message }) => (
              <CustomForm
                status={status}
                message={message}
                onValidated={(formData) => subscribe(formData)}
              />
            )}
          />
        </motion.div>

        {/* Features Preview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-24">
          {[
            { title: 'Early Rewards', desc: 'Exclusive digital collectibles for early adopters.' },
            { title: 'Creator Beta', desc: 'Be among the first to test our creative toolkit.' },
            { title: 'Global Reach', desc: 'Secure your unique username before anyone else.' }
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + (i * 0.1) }}
              className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-sm"
            >
              <h4 className="font-bold text-lg mb-2 text-purple-400">{feature.title}</h4>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Waitlist;
