import React, { useRef, useEffect } from 'react';

const VideoPlayer = ({ url, isActive, isMuted, onToggleMute }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      if (isActive) {
        videoRef.current.play().catch(error => {
          console.log("Autoplay prevented:", error);
        });
      } else {
        videoRef.current.pause();
      }
    }
  }, [isActive]);

  return (
    <div className="relative w-full h-full bg-black flex items-center justify-center cursor-pointer" onClick={onToggleMute}>
      <video
        ref={videoRef}
        src={url}
        className="w-full h-full object-cover"
        loop
        muted={isMuted}
        playsInline
        controls
      />
      
      {isMuted && isActive && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black/50 p-4 rounded-full pointer-events-none animate-fadeOut">
          <span className="text-white text-sm font-bold uppercase tracking-widest">Muted</span>
        </div>
      )}
    </div>
  );
};

export default VideoPlayer;
