import React from 'react';
import { Search, TrendingUp, Music, Hash, Play } from 'lucide-react';
import { MOCK_VIDEOS } from '../../mockData';

const Explore = () => {
  const categories = ['Gaming', 'Music', 'Comedy', 'Dance', 'Tech', 'Food', 'Beauty'];
  const hashtags = ['#dancechallenge', '#codinglife', '#trending2024', '#groovsta', '#viral'];

  return (
    <div className="min-h-screen bg-black pt-24 px-6 pb-20">
      <div className="max-w-6xl mx-auto">
        {/* Search Header */}
        <div className="md:hidden mb-8">
          <div className="relative">
            <input
              type="text"
              placeholder="Search creators and videos"
              className="w-full bg-gray-900 text-white rounded-full py-3 px-12 focus:outline-none border border-gray-800"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
          </div>
        </div>

        {/* Categories Scroller */}
        <div className="flex gap-4 overflow-x-auto pb-6 hide-scrollbar mb-12">
          {categories.map((cat) => (
            <button 
              key={cat}
              className="px-6 py-2 bg-gray-900 text-white rounded-full font-bold border border-gray-800 hover:border-cyan-500 hover:text-cyan-400 transition-all whitespace-nowrap"
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Trending Section */}
        <div className="grid lg:grid-cols-4 gap-12">
          {/* Main Feed */}
          <div className="lg:col-span-3">
            <div className="flex items-center gap-3 mb-8">
              <TrendingUp className="text-pink-500" />
              <h2 className="text-2xl font-black text-white uppercase tracking-tight">Trending Now</h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[...MOCK_VIDEOS, ...MOCK_VIDEOS].map((video, i) => (
                <div key={i} className="group cursor-pointer">
                  <div className="relative aspect-[3/4] bg-gray-900 rounded-2xl overflow-hidden mb-3">
                    <video 
                      src={video.url} 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-500"
                      autoPlay
                      muted
                      loop
                      playsInline
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-3 left-3 flex items-center gap-1 text-white text-xs font-bold">
                      <Play size={12} fill="white" />
                      {video.likes}
                    </div>
                  </div>
                  <h4 className="text-white font-bold text-sm truncate px-1">@{video.user.username}</h4>
                  <p className="text-gray-500 text-xs truncate px-1">{video.caption}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="hidden lg:block space-y-12">
            {/* Trending Hashtags */}
            <div>
              <h3 className="text-gray-400 text-sm font-black uppercase mb-6 tracking-widest">Trending Hashtags</h3>
              <div className="space-y-4">
                {hashtags.map((tag) => (
                  <button 
                    key={tag}
                    className="flex items-center justify-between w-full group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center group-hover:bg-gray-800 transition-colors">
                        <Hash size={18} className="text-gray-400 group-hover:text-white" />
                      </div>
                      <span className="text-gray-300 font-bold group-hover:text-white transition-colors">{tag}</span>
                    </div>
                    <span className="text-gray-600 text-xs font-medium">245K</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Trending Sounds */}
            <div>
              <h3 className="text-gray-400 text-sm font-black uppercase mb-6 tracking-widest">Hot Music</h3>
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center gap-3 cursor-pointer group">
                    <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center relative overflow-hidden">
                      <Music size={20} className="text-pink-500 z-10" />
                      <div className="absolute inset-0 bg-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div>
                      <p className="text-white text-sm font-bold truncate">Original Sound - Mix {i}</p>
                      <p className="text-gray-500 text-xs">1.2M videos</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Explore;
