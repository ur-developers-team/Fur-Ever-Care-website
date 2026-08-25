import React, { useState } from 'react';
import { MessageSquare, Heart, Bookmark, Share2, Sparkles, Filter, Check } from 'lucide-react';
import { useToast } from '../common/Toast';

export function CommunitySection({ communityPosts = [] }) {
  const { showToast } = useToast();
  const [likes, setLikes] = useState({});
  const [bookmarks, setBookmarks] = useState({});
  const [selectedTag, setSelectedTag] = useState('All');

  const tags = ['All', 'Care Tips', 'Training', 'Adoption Stories', 'Wellness'];

  const toggleLike = (id) => {
    setLikes(prev => {
      const nextState = !prev[id];
      showToast(nextState ? 'Liked community discussion!' : 'Unliked post', 'info');
      return { ...prev, [id]: nextState };
    });
  };

  const toggleBookmark = (id) => {
    setBookmarks(prev => {
      const nextState = !prev[id];
      showToast(nextState ? 'Post saved to your bookmarks!' : 'Bookmark removed', 'info');
      return { ...prev, [id]: nextState };
    });
  };

  const handleShare = (title) => {
    showToast(`Shared "${title}" link copied!`, 'success');
  };

  const filteredPosts = selectedTag === 'All' 
    ? communityPosts 
    : communityPosts.filter(p => p.category === selectedTag);

  return (
    <section id="community" className="py-20 bg-theme-bg border-t border-zinc-200 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-xs font-bold uppercase tracking-wider text-zinc-800 dark:text-zinc-200 mb-2.5 font-mono">
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Guardian Knowledge Exchange</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-zinc-950 dark:text-white tracking-tight">
              Pet Care Community
            </h2>
            <p className="text-base text-zinc-600 dark:text-zinc-400 mt-2 max-w-2xl">
              Insights, real-world guardian experiences, and clinical enrichment tips shared across the FurEver network.
            </p>
          </div>

          {/* Filter Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            {tags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                  selectedTag === tag
                    ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 shadow-sm'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Community Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredPosts.map((post) => {
            const isLiked = likes[post.id];
            const isBookmarked = bookmarks[post.id];

            return (
              <div
                key={post.id}
                className="p-6 sm:p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Author Header */}
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={post.authorAvatar}
                        alt={post.author}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80';
                        }}
                        className="w-10 h-10 rounded-full object-cover border border-zinc-200 dark:border-zinc-700 shrink-0"
                      />
                      <div>
                        <h4 className="text-sm font-bold text-zinc-950 dark:text-white">
                          {post.author}
                        </h4>
                        <span className="text-[10px] font-mono uppercase text-zinc-400 font-semibold block">
                          {post.authorRole} • {post.date}
                        </span>
                      </div>
                    </div>

                    <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                      {post.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-zinc-950 dark:text-white">
                    {post.title}
                  </h3>

                  <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-2.5 leading-relaxed">
                    {post.content}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {post.tags?.map((t, i) => (
                      <span key={i} className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-50 dark:bg-zinc-800 text-zinc-500">
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Post Footer Action Bar */}
                <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
                  <button
                    onClick={() => toggleLike(post.id)}
                    className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl transition-colors ${
                      isLiked 
                        ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400' 
                        : 'text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                    <span>{(post.likes || 40) + (isLiked ? 1 : 0)}</span>
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleBookmark(post.id)}
                      className={`p-2 rounded-xl text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors ${
                        isBookmarked ? 'text-zinc-950 dark:text-white' : ''
                      }`}
                      title="Bookmark"
                    >
                      <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                    </button>

                    <button
                      onClick={() => handleShare(post.title)}
                      className="p-2 rounded-xl text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                      title="Share"
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
