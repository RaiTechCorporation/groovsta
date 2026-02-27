import React, { useState } from 'react';
import { Settings, Edit2, Grid, Bookmark, Heart, Play } from 'lucide-react';
import { MOCK_USER } from '../../mockData';

const Profile = () => {
  const [activeTab, setActiveTab] = useState('videos');

  return (
    <div className="min-h-screen bg-black pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header Info */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-12">
          {/* Avatar */}
          <div className="relative group">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-gray-900 overflow-hidden shadow-2xl">
              <img src={MOCK_USER.avatar} alt={MOCK_USER.username} className="w-full h-full object-cover" />
            </div>
            <button className="absolute bottom-2 right-2 bg-gray-900 p-2 rounded-full border border-gray-800 text-white hover:text-pink-500 transition-colors">
              <Edit2 size={16} />
            </button>
          </div>

          {/* Stats & Bio */}
          <div className="flex-1 text-center md:text-left">
            <div className="flex flex-col md:flex-row md:items-center gap-4 mb-6">
              <h1 className="text-3xl font-black text-white">@{MOCK_USER.username}</h1>
              <div className="flex gap-3 justify-center">
                <button className="bg-pink-500 text-white px-8 py-2 rounded-md font-bold hover:bg-pink-600 transition-all">
                  Follow
                </button>
                <button className="bg-gray-900 text-white p-2 rounded-md border border-gray-800 hover:bg-gray-800">
                  <Settings size={20} />
                </button>
              </div>
            </div>

            <div className="flex justify-center md:justify-start gap-8 mb-6">
              <div className="text-center md:text-left">
                <span className="text-white font-black text-xl block">{MOCK_USER.following}</span>
                <span className="text-gray-500 text-sm">Following</span>
              </div>
              <div className="text-center md:text-left">
                <span className="text-white font-black text-xl block">{MOCK_USER.followers}</span>
                <span className="text-gray-500 text-sm">Followers</span>
              </div>
              <div className="text-center md:text-left">
                <span className="text-white font-black text-xl block">{MOCK_USER.likes}</span>
                <span className="text-gray-500 text-sm">Likes</span>
              </div>
            </div>

            <p className="text-gray-300 font-medium leading-relaxed max-w-md">
              {MOCK_USER.bio}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-900 flex justify-center mb-8">
          {[
            { id: 'videos', icon: <Grid size={18} />, label: 'Videos' },
            { id: 'liked', icon: <Heart size={18} />, label: 'Liked' },
            { id: 'saved', icon: <Bookmark size={18} />, label: 'Saved' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-8 py-4 font-bold transition-all relative ${
                activeTab === tab.id ? 'text-white' : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              {tab.icon}
              <span className="hidden sm:block">{tab.label}</span>
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-white" />
              )}
            </button>
          ))}
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-3 gap-2 md:gap-4">
          {MOCK_USER.videos.map((video) => (
            <div 
              key={video.id} 
              className="relative aspect-[3/4] bg-gray-900 rounded-lg overflow-hidden group cursor-pointer"
            >
              <video 
                src={video.url} 
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                autoPlay
                muted
                loop
                playsInline
              />
              <div className="absolute bottom-2 left-2 flex items-center gap-1 text-white font-bold text-sm shadow-sm">
                <Play size={14} fill="white" />
                <span>{video.likes}</span>
              </div>
            </div>
          ))}
          {/* Placeholders for grid */}
          {[...Array(6)].map((_, i) => (
            <div key={i} className="aspect-[3/4] bg-gray-900 rounded-lg animate-pulse" />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;
