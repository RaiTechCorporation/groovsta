import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, Send } from 'lucide-react';
import { MOCK_COMMENTS } from '../mockData';

const CommentModal = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-[60]"
          />
          
          {/* Modal Panel */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 right-0 md:left-auto md:top-16 md:bottom-0 md:w-[450px] bg-gray-900 z-[70] rounded-t-2xl md:rounded-none flex flex-col h-[70vh] md:h-auto"
          >
            {/* Header */}
            <div className="p-4 border-b border-gray-800 flex items-center justify-between">
              <span className="text-white font-bold">{MOCK_COMMENTS.length} comments</span>
              <button onClick={onClose} className="text-gray-400 hover:text-white">
                <X size={24} />
              </button>
            </div>

            {/* Comments List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6">
              {MOCK_COMMENTS.map((comment) => (
                <div key={comment.id} className="flex gap-3">
                  <img src={comment.user.avatar} className="w-10 h-10 rounded-full" alt="" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-gray-400 text-sm font-bold">{comment.user.username}</span>
                      <span className="text-gray-500 text-xs">{comment.time}</span>
                    </div>
                    <p className="text-white text-sm leading-relaxed mb-2">{comment.text}</p>
                    <div className="flex items-center gap-4">
                      <button className="flex items-center gap-1 text-gray-500 hover:text-pink-500 transition-colors">
                        <Heart size={14} />
                        <span className="text-xs">{comment.likes}</span>
                      </button>
                      <button className="text-gray-500 text-xs hover:text-white">Reply</button>
                    </div>

                    {/* Replies */}
                    {comment.replies && (
                      <div className="mt-4 space-y-4 pl-4 border-l border-gray-800">
                        {comment.replies.map((reply) => (
                          <div key={reply.id} className="flex gap-2">
                            <img src={reply.user.avatar} className="w-8 h-8 rounded-full" alt="" />
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="text-gray-400 text-xs font-bold">{reply.user.username}</span>
                                <span className="text-gray-500 text-[10px]">{reply.time}</span>
                              </div>
                              <p className="text-white text-xs mb-1">{reply.text}</p>
                              <div className="flex items-center gap-2">
                                <Heart size={12} className="text-gray-500" />
                                <span className="text-gray-500 text-[10px]">{reply.likes}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-gray-800 bg-gray-950">
              <div className="flex items-center gap-3 bg-gray-900 rounded-full px-4 py-2">
                <input 
                  type="text" 
                  placeholder="Add comment..."
                  className="flex-1 bg-transparent text-white text-sm focus:outline-none"
                />
                <button className="text-pink-500 hover:text-pink-400">
                  <Send size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CommentModal;
