import React, { useState } from 'react';
import {
  FileText,
  Plus,
  Shield,
  Pin,
  Mic,
  Tag,
  Search,
  CheckSquare,
  Trash2,
  Lock,
} from 'lucide-react';
import { Note } from '../../types';

interface NotesViewProps {
  notes: Note[];
  onAddNote: (note: Note) => void;
  onDeleteNote: (id: string) => void;
}

export const NotesView: React.FC<NotesViewProps> = ({
  notes,
  onAddNote,
  onDeleteNote,
}) => {
  const [filterTag, setFilterTag] = useState<string>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tagsStr, setTagsStr] = useState('');
  const [isEmergency, setIsEmergency] = useState(false);
  const [isRecording, setIsRecording] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;

    const tags = tagsStr
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    onAddNote({
      id: `n_${Date.now()}`,
      title,
      content,
      tags: tags.length > 0 ? tags : ['General'],
      pinned: true,
      isEmergency,
      updatedAt: new Date().toISOString().split('T')[0],
    });

    setTitle('');
    setContent('');
    setTagsStr('');
    setIsEmergency(false);
    setIsModalOpen(false);
  };

  const filteredNotes = notes.filter((n) => {
    if (filterTag === 'all') return true;
    if (filterTag === 'emergency') return n.isEmergency;
    return n.tags.includes(filterTag);
  });

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <FileText className="w-7 h-7 text-purple-400" />
            <span>Notes & Emergency Vault</span>
          </h1>
          <p className="text-xs text-white/60 mt-1">
            Rich text notes, voice memos, checklists, and encrypted emergency medical documents.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setIsEmergency(true);
              setIsModalOpen(true);
            }}
            className="px-3.5 py-2 rounded-xl text-xs font-bold bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 flex items-center gap-1.5"
          >
            <Shield className="w-4 h-4 text-rose-400" />
            <span>+ Emergency Vault Note</span>
          </button>
          <button
            onClick={() => {
              setIsEmergency(false);
              setIsModalOpen(true);
            }}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-purple-500 hover:bg-purple-600 text-white shadow-lg flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Create Note</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-white/10">
        {[
          { id: 'all', label: 'All Notes' },
          { id: 'emergency', label: '🚨 Emergency Vault' },
          { id: 'Goals', label: 'Goals' },
          { id: 'Health', label: 'Health' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilterTag(tab.id)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
              filterTag === tab.id
                ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40 font-bold'
                : 'bg-white/5 hover:bg-white/10 text-white/70'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Notes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredNotes.map((note) => (
          <div
            key={note.id}
            className={`p-5 rounded-3xl border backdrop-blur-xl transition-all relative group ${
              note.isEmergency
                ? 'bg-rose-950/30 border-rose-500/40 text-white'
                : 'bg-white/5 hover:bg-white/10 border-white/10 text-white'
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                {note.isEmergency ? (
                  <Lock className="w-4 h-4 text-rose-400" />
                ) : (
                  <Pin className="w-4 h-4 text-purple-400" />
                )}
                <h3 className="font-bold text-base text-white">{note.title}</h3>
              </div>

              <button
                onClick={() => onDeleteNote(note.id)}
                className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg bg-rose-500/20 text-rose-400 hover:bg-rose-500/40"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>

            <p className="mt-3 text-xs opacity-80 whitespace-pre-line leading-relaxed font-mono">
              {note.content}
            </p>

            <div className="mt-4 flex items-center justify-between pt-3 border-t border-white/10 text-[10px]">
              <div className="flex gap-1 flex-wrap">
                {note.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`px-2 py-0.5 rounded ${
                      note.isEmergency ? 'bg-rose-500/20 text-rose-300' : 'bg-white/10 text-white/70'
                    }`}
                  >
                    #{tag}
                  </span>
                ))}
              </div>
              <span className="opacity-50">{note.updatedAt}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Add Note Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-lg p-6 rounded-3xl bg-zinc-900 border border-white/10 space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-purple-400" />
              <span>{isEmergency ? 'Create Emergency Vault Note' : 'Create Note'}</span>
            </h3>

            <form onSubmit={handleSave} className="space-y-3">
              <div>
                <label className="block text-xs text-white/70 mb-1">Title</label>
                <input
                  type="text"
                  placeholder="Note title..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs"
                  required
                />
              </div>

              <div>
                <label className="block text-xs text-white/70 mb-1">Content / Document Details</label>
                <textarea
                  placeholder="Write content, emergency contacts, blood group, medical history..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs font-mono"
                  rows={5}
                  required
                />
              </div>

              <div>
                <label className="block text-xs text-white/70 mb-1">Tags (comma separated)</label>
                <input
                  type="text"
                  placeholder="e.g. Health, Emergency, Vault"
                  value={tagsStr}
                  onChange={(e) => setTagsStr(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="emCheck"
                  checked={isEmergency}
                  onChange={(e) => setIsEmergency(e.target.checked)}
                  className="rounded bg-zinc-800"
                />
                <label htmlFor="emCheck" className="text-xs text-rose-400 font-bold">
                  Mark as Emergency Document Vault (Protected)
                </label>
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
                  className="px-4 py-2 rounded-xl bg-purple-500 text-white font-bold text-xs"
                >
                  Save Note
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
