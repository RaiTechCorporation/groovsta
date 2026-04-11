import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Search, Plus, Home, Compass, User, Bell, MessageSquare, Info, Zap } from 'lucide-react';
import logo from '../assets/groovsta_logo/logo-dark.png';
import favicon from '../assets/groovsta_logo/favicon.png';

const Navbar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showMessages, setShowMessages] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    { id: 1, type: 'like', user: 'Alex Stone', content: 'liked your video', time: '5m ago' },
    { id: 2, type: 'follow', user: 'David Kim', content: 'started following you', time: '12m ago' },
    { id: 3, type: 'comment', user: 'Sophia Lee', content: 'commented: "Great video!"', time: '1h ago' },
    { id: 4, type: 'mention', user: 'Chris Evans', content: 'mentioned you in a post', time: '2h ago' },
  ];

  const messages = [
    { id: 1, sender: 'Sarah J.', text: 'Hey, loved your latest video!', time: '2m ago' },
    { id: 2, sender: 'Mike Ross', text: 'Are we still on for the collab?', time: '1h ago' },
    { id: 3, sender: 'Emma Wilson', text: 'Sent you the project details.', time: '3h ago' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full h-16 bg-black border-b border-gray-800 z-50 px-4 flex items-center justify-between">
      {/* Logo */}
      <Link to="/" className="flex items-center space-x-2">
        <img src={favicon} alt="Groovsta Icon" className="w-8 h-8 object-contain" />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8b5cf6] via-[#ec4899] to-[#f97316] font-black text-2xl hidden md:block tracking-tighter italic">
          GROOVSTA
        </span>
      </Link>

      <div className="hidden lg:flex items-center gap-6 ml-6">
        <NavLink 
          to="/" 
          className={({ isActive }) => 
            `transition-all flex items-center gap-2 text-sm font-semibold uppercase tracking-widest ${
              isActive 
                ? "text-transparent bg-clip-text bg-gradient-to-r from-[#8b5cf6] via-[#ec4899] to-[#f97316] drop-shadow-[0_0_4px_rgba(236,72,153,0.4)]" 
                : "text-white/70 drop-shadow-[0_0_4px_rgba(255,255,255,0.4)] hover:text-white hover:drop-shadow-[0_0_12px_rgba(255,255,255,0.9)]"
            }`
          }
        >
          <Home size={18} className="text-current" />
          <span>Home</span>
        </NavLink>

        <NavLink 
          to="/about" 
          className={({ isActive }) => 
            `transition-all flex items-center gap-2 text-sm font-semibold uppercase tracking-widest ${
              isActive 
                ? "text-transparent bg-clip-text bg-gradient-to-r from-[#8b5cf6] via-[#ec4899] to-[#f97316] drop-shadow-[0_0_4px_rgba(236,72,153,0.4)]" 
                : "text-white/70 drop-shadow-[0_0_4px_rgba(255,255,255,0.4)] hover:text-white hover:drop-shadow-[0_0_12px_rgba(255,255,255,0.9)]"
            }`
          }
        >
          <Info size={18} className="text-current" />
          <span>About</span>
        </NavLink>

        <NavLink 
          to="/waitlist" 
          className={({ isActive }) => 
            `transition-all flex items-center gap-2 text-sm font-semibold uppercase tracking-widest ${
              isActive 
                ? "text-transparent bg-clip-text bg-gradient-to-r from-[#8b5cf6] via-[#ec4899] to-[#f97316] drop-shadow-[0_0_4px_rgba(236,72,153,0.4)]" 
                : "text-white/70 drop-shadow-[0_0_4px_rgba(255,255,255,0.4)] hover:text-white hover:drop-shadow-[0_0_12px_rgba(255,255,255,0.9)]"
            }`
          }
        >
          <Zap size={18} className="text-current" />
          <span>Waitlist</span>
        </NavLink>
      </div>

      {/* Search Bar */}
      <div className="hidden md:flex flex-1 max-w-md mx-4 relative group">
        <input
          type="text"
          placeholder="Search creators and videos"
          className="w-full bg-gray-900 text-white rounded-full py-2 px-4 pl-12 focus:outline-none focus:ring-2 focus:ring-gray-700 border border-transparent group-focus-within:border-gray-600 transition-all"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-white transition-colors" size={20} />
      </div>

      {/* Action Buttons */}
      <div className="flex items-center space-x-4 md:space-x-6">
        <Link 
          to="/upload" 
          className="flex items-center space-x-2 bg-white text-black px-4 py-1.5 rounded-sm font-bold hover:bg-gray-200 transition-colors"
        >
          <Plus size={20} />
          <span className="hidden sm:block">Upload</span>
        </Link>
        
        <div className="flex items-center space-x-4">
          <Link to="/feed" className="text-white hover:text-cyan-400 transition-colors hidden sm:block">
            <Home size={24} />
          </Link>
          <Link to="/explore" className="text-white hover:text-pink-400 transition-colors hidden sm:block">
            <Compass size={24} />
          </Link>
          <div className="relative">
            <button 
              className="text-white relative hover:text-purple-400 transition-colors"
              onClick={() => {
                setShowMessages(!showMessages);
                setShowNotifications(false);
              }}
            >
              <MessageSquare size={24} />
              <span className="absolute -top-1 -right-1 bg-pink-500 text-[10px] font-bold px-1 rounded-full">3</span>
            </button>

            {showMessages && (
              <div className="absolute right-0 mt-4 w-72 bg-gray-900 border border-gray-800 rounded-lg shadow-2xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="p-3 border-b border-gray-800 flex justify-between items-center">
                  <h3 className="text-white font-bold">Messages</h3>
                  <span className="text-xs text-pink-500 font-semibold cursor-pointer hover:underline">Mark all as read</span>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {messages.map((msg) => (
                    <div key={msg.id} className="p-3 hover:bg-white/5 cursor-pointer transition-colors border-b border-gray-800/50 last:border-0">
                      <div className="flex justify-between items-start mb-1">
                        <span className="text-sm font-bold text-white">{msg.sender}</span>
                        <span className="text-[10px] text-gray-500">{msg.time}</span>
                      </div>
                      <p className="text-xs text-gray-400 truncate">{msg.text}</p>
                    </div>
                  ))}
                </div>
                <div className="p-2 text-center border-t border-gray-800">
                  <button className="text-xs text-purple-400 font-semibold hover:text-purple-300 transition-colors">
                    View All Messages
                  </button>
                </div>
              </div>
            )}
          </div>
          <div className="relative">
            <button 
              className="text-white relative hover:text-cyan-400 transition-colors"
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowMessages(false);
              }}
            >
              <Bell size={24} />
              <span className="absolute -top-1 -right-1 bg-[#8b5cf6] text-[10px] font-bold px-1 rounded-full">4</span>
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-4 w-72 bg-gray-900 border border-gray-800 rounded-lg shadow-2xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="p-3 border-b border-gray-800 flex justify-between items-center">
                  <h3 className="text-white font-bold">Notifications</h3>
                  <span className="text-xs text-purple-400 font-semibold cursor-pointer hover:underline">Clear all</span>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {notifications.map((notif) => (
                    <div key={notif.id} className="p-3 hover:bg-white/5 cursor-pointer transition-colors border-b border-gray-800/50 last:border-0">
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#8b5cf6] to-[#ec4899] flex items-center justify-center text-[10px] font-bold text-white uppercase">
                          {notif.user.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div className="flex-1">
                          <p className="text-xs text-white">
                            <span className="font-bold">{notif.user}</span> {notif.content}
                          </p>
                          <span className="text-[10px] text-gray-500">{notif.time}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-2 text-center border-t border-gray-800">
                  <button className="text-xs text-purple-400 font-semibold hover:text-purple-300 transition-colors">
                    View All Notifications
                  </button>
                </div>
              </div>
            )}
          </div>
          <Link to="/profile" className="w-8 h-8 rounded-full overflow-hidden border border-gray-700 hover:border-white transition-all">
            <img 
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=groovsta" 
              alt="Profile" 
              className="w-full h-full object-cover"
            />
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
