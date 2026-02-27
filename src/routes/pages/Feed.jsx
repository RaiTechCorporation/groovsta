import React, { useState, useEffect, useRef } from 'react';
import VideoCard from '../../components/VideoCard';
import CommentModal from '../../components/CommentModal';
import { MOCK_VIDEOS } from '../../mockData';

const Feed = () => {
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [isCommentModalOpen, setIsCommentModalOpen] = useState(false);
  const containerRef = useRef(null);
  const observerRef = useRef(null);

  useEffect(() => {
    const options = {
      root: null,
      rootMargin: '0px',
      threshold: 0.5, // Video must be 50% visible to be considered "active"
    };

    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = parseInt(entry.target.getAttribute('data-index'));
          setActiveVideoIndex(index);
        }
      });
    }, options);

    const videoElements = document.querySelectorAll('.video-container');
    videoElements.forEach((el) => observerRef.current.observe(el));

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-black pt-16">
      {/* Scrollable Container */}
      <div 
        ref={containerRef}
        className="h-[calc(100vh-64px)] overflow-y-scroll snap-y snap-mandatory scroll-smooth hide-scrollbar pb-20 md:pb-0"
      >
        <div className="flex flex-col items-center">
          {MOCK_VIDEOS.map((video, index) => (
            <div 
              key={video.id} 
              data-index={index}
              className="video-container w-full flex justify-center py-4 snap-start"
            >
              <VideoCard 
                video={video} 
                isActive={activeVideoIndex === index}
                onShowComments={() => setIsCommentModalOpen(true)}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Floating Category Selector (Optional - TikTok style) */}
      <div className="fixed top-20 left-1/2 -translate-x-1/2 z-40 flex gap-6 text-white font-bold opacity-80">
        <button className="border-b-2 border-white pb-1">For You</button>
        <button className="text-gray-500 hover:text-white transition-colors">Following</button>
      </div>

      {/* Comment Modal */}
      <CommentModal 
        isOpen={isCommentModalOpen} 
        onClose={() => setIsCommentModalOpen(false)} 
      />
    </div>
  );
};

export default Feed;
