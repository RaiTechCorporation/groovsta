import React, { useState } from 'react';
import VideoPlayer from './VideoPlayer';
import VideoActions from './VideoActions';
import { Music } from 'lucide-react';
import { motion } from 'framer-motion';

const VideoCard = ({ video, isActive, onShowComments }) => {
  const [isMuted, setIsMuted] = useState(true);

  return (
    <div className="relative w-full h-[calc(100vh-64px)] md:h-[calc(100vh-100px)] max-w-[450px] mx-auto bg-black rounded-xl overflow-hidden shadow-2xl snap-start">
      {/* Video Player */}
      <VideoPlayer 
        url={video.url} 
        isActive={isActive} 
        isMuted={isMuted} 
        onToggleMute={() => setIsMuted(!isMuted)} 
      />

      {/* Video Overlay UI */}
      <div className="absolute inset-0 pointer-events-none flex flex-col justify-end p-4 pb-8 bg-gradient-to-t from-black/60 via-transparent to-transparent">
        <div className="flex justify-between items-end w-full">
          {/* Bottom Info (Left) */}
          <div className="flex-1 pr-12 pointer-events-auto">
            <h3 className="text-white font-bold text-lg mb-1 flex items-center gap-1">
              @{video.user.username}
              {video.user.verified && (
                <span className="bg-cyan-500 rounded-full p-0.5">
                  <svg size={10} viewBox="0 0 24 24" fill="white" className="w-2.5 h-2.5">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                  </svg>
                </span>
              )}
            </h3>
            <p className="text-white text-sm mb-3 line-clamp-2 leading-relaxed">
              {video.caption}
            </p>
            <div className="flex items-center gap-2 overflow-hidden">
              <Music size={14} className="text-white animate-pulse" />
              <div className="overflow-hidden whitespace-nowrap">
                <p className="text-white text-xs font-medium animate-marquee inline-block">
                  {video.music}
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons (Right) */}
          <div className="pointer-events-auto">
            <VideoActions 
              likes={video.likes} 
              comments={video.comments} 
              shares={video.shares} 
              saves={video.saves}
              user={video.user}
              onShowComments={onShowComments}
            />
          </div>
        </div>
      </div>
      
      {/* Swipe Indicator (Mobile) */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 flex gap-1 pointer-events-none opacity-50">
        <div className="w-1.5 h-1.5 rounded-full bg-white" />
        <div className="w-1.5 h-1.5 rounded-full bg-gray-500" />
        <div className="w-1.5 h-1.5 rounded-full bg-gray-500" />
      </div>
    </div>
  );
};

export default VideoCard;
