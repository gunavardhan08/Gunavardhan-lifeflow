import React, { useState } from 'react';
import { Star, Link as LinkIcon, MapPin, FileText, Plus, ExternalLink, Trash2 } from 'lucide-react';
import { FavoriteItem } from '../../types';

interface FavoritesViewProps {
  favorites: FavoriteItem[];
  onAddFavorite: (fav: FavoriteItem) => void;
  onDeleteFavorite: (favId: string) => void;
}

export const FavoritesView: React.FC<FavoritesViewProps> = ({
  favorites,
  onAddFavorite,
  onDeleteFavorite,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [type, setType] = useState<FavoriteItem['type']>('link');
  const [url, setUrl] = useState('');
  const [content, setContent] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAddFavorite({
      id: `fav_${Date.now()}`,
      title,
      type,
      url,
      content,
      icon: type === 'link' ? 'Link' : type === 'place' ? 'MapPin' : 'FileText',
      pinned: true,
    });

    setTitle('');
    setUrl('');
    setContent('');
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <Star className="w-7 h-7 text-amber-400 fill-amber-400" />
            <span>Favorites & Quick Access</span>
          </h1>
          <p className="text-xs text-white/60 mt-1">
            Pinned links, places, notes, and frequently accessed items.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-600 text-black shadow-lg"
        >
          <Plus className="w-4 h-4" />
          <span>Add Favorite</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {favorites.map((fav) => (
          <div
            key={fav.id}
            className="p-5 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl hover:bg-white/10 transition-all group relative"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-amber-500/20 text-amber-400">
                  {fav.type === 'link' && <LinkIcon className="w-5 h-5" />}
                  {fav.type === 'place' && <MapPin className="w-5 h-5" />}
                  {fav.type === 'note' && <FileText className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="font-bold text-base text-white">{fav.title}</h3>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-white/10 text-white/70 uppercase">
                    {fav.type}
                  </span>
                </div>
              </div>

              <button
                onClick={() => onDeleteFavorite(fav.id)}
                className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg bg-rose-500/20 text-rose-400 hover:bg-rose-500/40"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>

            {fav.content && <p className="mt-3 text-xs opacity-70 leading-relaxed">{fav.content}</p>}

            {fav.url && (
              <a
                href={fav.url}
                target="_blank"
                rel="noreferrer"
                className="mt-4 flex items-center gap-1.5 text-xs text-amber-400 hover:underline font-medium"
              >
                <span>Open Link</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-md p-6 rounded-3xl bg-zinc-900 border border-white/10 space-y-4">
            <h3 className="text-lg font-bold text-white">Add New Favorite</h3>
            <form onSubmit={handleSave} className="space-y-3">
              <div>
                <label className="block text-xs text-white/70 mb-1">Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs"
                  required
                />
              </div>

              <div>
                <label className="block text-xs text-white/70 mb-1">Type</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as any)}
                  className="w-full p-2.5 rounded-xl bg-zinc-800 border border-white/10 text-white text-xs"
                >
                  <option value="link">Link / Website</option>
                  <option value="place">Place / Location</option>
                  <option value="note">Quick Note</option>
                </select>
              </div>

              {type === 'link' && (
                <div>
                  <label className="block text-xs text-white/70 mb-1">URL</label>
                  <input
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs"
                    placeholder="https://..."
                  />
                </div>
              )}

              <div>
                <label className="block text-xs text-white/70 mb-1">Description / Content</label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs"
                  rows={3}
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-white/10 text-xs text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-amber-500 text-black font-bold text-xs"
                >
                  Save Favorite
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
