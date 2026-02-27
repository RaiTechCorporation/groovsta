import React, { useState } from 'react';
import { Upload as UploadIcon, X, Music, Hash, Eye, Users, Lock } from 'lucide-react';
import { motion } from 'framer-motion';

const Upload = () => {
  const [file, setFile] = useState(null);
  const [caption, setCaption] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      setFile(URL.createObjectURL(selected));
    }
  };

  const handlePost = () => {
    setIsUploading(true);
    let p = 0;
    const interval = setInterval(() => {
      p += 10;
      setProgress(p);
      if (p >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setIsUploading(false);
          alert('Video posted successfully!');
        }, 500);
      }
    }, 200);
  };

  return (
    <div className="min-h-screen bg-black pt-24 px-6 pb-12 flex justify-center">
      <div className="max-w-4xl w-full grid md:grid-cols-3 gap-8">
        {/* Left: Video Upload/Preview */}
        <div className="md:col-span-1">
          <div 
            className={`relative aspect-[9/16] rounded-xl border-2 border-dashed ${file ? 'border-pink-500' : 'border-gray-800'} bg-gray-900 flex flex-col items-center justify-center overflow-hidden transition-all group`}
          >
            {file ? (
              <>
                <video src={file} className="w-full h-full object-cover" controls />
                <button 
                  onClick={() => setFile(null)}
                  className="absolute top-4 right-4 bg-black/50 p-2 rounded-full text-white hover:bg-black transition-colors"
                >
                  <X size={20} />
                </button>
              </>
            ) : (
              <>
                <UploadIcon size={48} className="text-gray-600 mb-4 group-hover:text-pink-500 transition-colors" />
                <p className="text-white font-bold text-center px-4">Select video to upload</p>
                <p className="text-gray-500 text-sm mt-2">Or drag and drop a file</p>
                <input 
                  type="file" 
                  accept="video/*" 
                  onChange={handleFileChange}
                  className="absolute inset-0 opacity-0 cursor-pointer" 
                />
              </>
            )}
          </div>
        </div>

        {/* Right: Form Details */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-gray-950 p-6 rounded-2xl border border-gray-900 shadow-xl">
            <h1 className="text-2xl font-black text-white mb-8">Post Video</h1>
            
            <div className="space-y-6">
              {/* Caption */}
              <div>
                <label className="text-gray-400 text-sm font-bold block mb-2">Caption</label>
                <div className="relative">
                  <textarea 
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                    placeholder="Describe your video..."
                    className="w-full bg-gray-900 border border-gray-800 rounded-xl p-4 text-white focus:outline-none focus:border-pink-500 transition-colors resize-none h-32"
                  />
                  <div className="absolute bottom-4 right-4 flex gap-2">
                    <button className="text-gray-500 hover:text-white"><Hash size={20} /></button>
                    <button className="text-gray-500 hover:text-white"><Music size={20} /></button>
                  </div>
                </div>
              </div>

              {/* Visibility */}
              <div>
                <label className="text-gray-400 text-sm font-bold block mb-2">Who can watch this video</label>
                <div className="flex gap-4">
                  {[
                    { id: 'public', icon: <Eye size={18} />, label: 'Public' },
                    { id: 'friends', icon: <Users size={18} />, label: 'Friends' },
                    { id: 'private', icon: <Lock size={18} />, label: 'Private' }
                  ].map((item) => (
                    <button 
                      key={item.id}
                      className="flex items-center gap-2 bg-gray-900 border border-gray-800 px-4 py-2 rounded-lg text-white hover:border-cyan-500 transition-colors"
                    >
                      {item.icon}
                      <span className="text-sm font-medium">{item.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Post Button */}
              <div className="pt-4">
                <button 
                  disabled={!file || isUploading}
                  onClick={handlePost}
                  className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
                    file && !isUploading 
                      ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg shadow-pink-500/20' 
                      : 'bg-gray-800 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {isUploading ? `Posting (${progress}%)` : 'Post'}
                </button>
                
                {isUploading && (
                  <div className="w-full bg-gray-900 h-1 mt-4 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-pink-500"
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Upload;
