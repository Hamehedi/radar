import React from 'react';
import { mockSocialPosts } from '../services/mockData';
import { Share2, Facebook, Twitter, Rss, ThumbsUp, Clock, CheckCircle } from 'lucide-react';

export const SocialFeed: React.FC = () => {
  return (
    <div className="p-6 h-full overflow-y-auto">
       <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
            <Share2 className="text-[#ff6633]" /> Social Content Generator
          </h2>
          <p className="text-[#94a3b8]">Automated educational content drafted by ContentAgent.</p>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockSocialPosts.map((post) => (
              <div key={post.id} className="bg-[#1f2937] rounded-xl border border-[#374151] overflow-hidden flex flex-col">
                  {/* Card Header */}
                  <div className="p-4 border-b border-[#374151] flex justify-between items-center bg-[#112240]">
                      <div className="flex items-center gap-2">
                          {post.platform === 'Facebook' && <Facebook size={16} className="text-blue-500" />}
                          {post.platform === 'Twitter' && <Twitter size={16} className="text-sky-400" />}
                          {post.platform === 'RSS' && <Rss size={16} className="text-orange-500" />}
                          <span className="text-xs font-bold text-white">{post.platform}</span>
                      </div>
                      <div className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${
                          post.status === 'Published' 
                            ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/30' 
                            : 'bg-yellow-500/10 text-yellow-500 border-yellow-500/30'
                      }`}>
                          {post.status}
                      </div>
                  </div>

                  {/* Content */}
                  <div className="p-5 flex-1">
                      <p className="text-sm text-slate-300 whitespace-pre-wrap font-mono leading-relaxed">
                          {post.content}
                      </p>
                  </div>

                  {/* Footer */}
                  <div className="p-3 border-t border-[#374151] bg-[#1f2937] flex justify-between items-center text-xs text-[#94a3b8]">
                      <div className="flex items-center gap-1">
                          <Clock size={12} /> {post.generatedAt}
                      </div>
                      {post.likes !== undefined && (
                        <div className="flex items-center gap-1">
                            <ThumbsUp size={12} /> {post.likes}
                        </div>
                      )}
                  </div>
              </div>
          ))}

          {/* New Placeholder */}
          <div className="border-2 border-dashed border-[#374151] rounded-xl flex flex-col items-center justify-center p-8 text-[#64748b] hover:text-[#94a3b8] hover:border-[#64748b] transition cursor-pointer">
              <div className="w-12 h-12 rounded-full bg-[#1f2937] flex items-center justify-center mb-3">
                  <Share2 size={24} />
              </div>
              <span className="text-sm font-medium">Trigger New Post Generation</span>
          </div>
       </div>
    </div>
  );
};