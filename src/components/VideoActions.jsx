import React, { useState } from 'react';
import { Heart, MessageCircle, Share2, Bookmark, Music, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

const VideoActions = ({ likes, comments, shares, saves, user, onShowComments }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  return (
    <div className="flex flex-col items-center space-y-6">
      {/* Profile Avatar */}
      <div className="relative mb-2">
        <div className="w-12 h-12 rounded-full border-2 border-white overflow-hidden shadow-lg transform hover:scale-110 transition-transform">
          <img src={user.avatar} alt={user.username} className="w-full h-full object-cover" />
        </div>
        <button className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-pink-500 rounded-full p-0.5 border border-white hover:scale-110 transition-transform">
          <Plus size={14} className="text-white" strokeWidth={4} />
        </button>
      </div>

      {/* Like Button */}
      <div className="flex flex-col items-center">
        <button 
          onClick={() => setIsLiked(!isLiked)}
          className="group transition-transform active:scale-125"
        >
          <Heart 
            size={36} 
            className={`${isLiked ? 'text-pink-500 fill-pink-500' : 'text-white'} group-hover:scale-110 transition-all`} 
          />
        </button>
        <span className="text-white text-xs font-bold mt-1 shadow-sm">{likes}</span>
      </div>

      {/* Comment Button */}
      <div className="flex flex-col items-center">
        <button 
          onClick={onShowComments}
          className="hover:scale-110 active:scale-95 transition-all"
        >
          <MessageCircle size={36} className="text-white" />
        </button>
        <span className="text-white text-xs font-bold mt-1 shadow-sm">{comments}</span>
      </div>

      {/* Save Button */}
      <div className="flex flex-col items-center">
        <button 
          onClick={() => setIsSaved(!isSaved)}
          className="group active:scale-125 transition-transform"
        >
          <Bookmark 
            size={36} 
            className={`${isSaved ? 'text-yellow-500 fill-yellow-500' : 'text-white'} group-hover:scale-110 transition-all`} 
          />
        </button>
        <span className="text-white text-xs font-bold mt-1 shadow-sm">{saves}</span>
      </div>

      {/* Share Button */}
      <div className="flex flex-col items-center">
        <button className="hover:scale-110 active:scale-95 transition-all">
          <Share2 size={36} className="text-white" />
        </button>
        <span className="text-white text-xs font-bold mt-1 shadow-sm">{shares}</span>
      </div>

      {/* Rotating Music Disc */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        className="w-10 h-10 rounded-full bg-gradient-to-tr from-gray-800 to-gray-600 border-4 border-gray-900 flex items-center justify-center mt-4"
      >
        <div className="w-4 h-4 rounded-full bg-black flex items-center justify-center">
          <Music size={8} className="text-white" />
        </div>
      </motion.div>
    </div>
  );
};

export default VideoActions;
