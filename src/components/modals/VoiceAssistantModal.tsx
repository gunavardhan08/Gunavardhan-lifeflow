import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Volume2, VolumeX, X, Sparkles, Send, BrainCircuit, Bot, User, Play, Square } from 'lucide-react';
import { Habit, Task } from '../../types';
import { AudioService } from '../../lib/audio';
import { getTimeBasedGreeting } from '../../lib/greeting';

interface VoiceAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  habits: Habit[];
  tasks: Task[];
  userName: string;
  onToggleHabit?: (habitId: string) => void;
  onNavigateTab?: (tab: any) => void;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export const VoiceAssistantModal: React.FC<VoiceAssistantModalProps> = ({
  isOpen,
  onClose,
  habits,
  tasks,
  userName,
  onToggleHabit,
  onNavigateTab,
}) => {
  const [isListening, setIsListening] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [voiceEnabled, setVoiceEnabled] = useState<boolean>(true);
  const [transcript, setTranscript] = useState<string>('');
  const [textInput, setTextInput] = useState<string>('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  useEffect(() => {
    const greeting = getTimeBasedGreeting();
    const greetText = greeting.toLowerCase().includes('how') ? `${greeting}, ${userName}?` : `${greeting}, ${userName}!`;
    setMessages([
      {
        id: 'welcome',
        sender: 'assistant',
        text: `${greetText} I'm LifeFlow Voice Assistant. Talk to me about your daily habits, schedule optimization, water intake, or bike maintenance.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  }, [userName, isOpen]);
  const [loading, setLoading] = useState<boolean>(false);

  const recognitionRef = useRef<any>(null);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check Web Speech API support
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event: any) => {
        let currentText = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          currentText += event.results[i][0].transcript;
        }
        setTranscript(currentText);
      };

      recognition.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
        // If transcript exists, automatically submit query
        if (transcript.trim()) {
          handleUserSubmit(transcript);
        }
      };

      recognitionRef.current = recognition;
    }
  }, [transcript]);

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  if (!isOpen) return null;

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      setTranscript('');
      try {
        recognitionRef.current?.start();
      } catch (e) {
        console.warn('Speech recognition start failed, using fallback prompt', e);
        setIsListening(true);
      }
    }
  };

  const speakText = (text: string) => {
    if (!voiceEnabled) return;

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  const handleUserSubmit = async (queryText: string) => {
    if (!queryText.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: queryText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMsg]);
    setTextInput('');
    setTranscript('');
    setLoading(true);

    try {
      const response = await fetch('/api/ai/voice-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userQuery: queryText,
          contextData: {
            userName,
            habits: habits.map(h => ({ title: h.title, time: h.time, completed: h.completedToday })),
            tasksCount: tasks.filter(t => !t.completed).length,
            timeNow: new Date().toLocaleTimeString(),
          },
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const replyText = data.textReply || "I've processed your request for LifeFlow.";

        const aiMsg: ChatMessage = {
          id: (Date.now() + 1).toString(),
          sender: 'assistant',
          text: replyText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };

        setMessages(prev => [...prev, aiMsg]);
        speakText(replyText);
      }
    } catch (err) {
      console.error('Error fetching voice response', err);
      const fallbackMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: "I'm LifeFlow Voice Assistant. You're doing great with your habits today!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, fallbackMsg]);
      speakText(fallbackMsg.text);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-xl glass border border-indigo-500/30 rounded-3xl overflow-hidden shadow-2xl flex flex-col h-[620px] max-h-[90vh]">
        {/* Top Header */}
        <div className="px-6 py-4 border-b border-white/[0.08] flex items-center justify-between bg-[#05070A]/80 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl accent-gradient flex items-center justify-center shadow-md shadow-indigo-500/20 text-white font-bold">
              <Sparkles className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-white text-base">LifeFlow Voice AI</h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  Live Voice
                </span>
              </div>
              <p className="text-xs text-slate-400">Organize • Track • Grow via voice command</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setVoiceEnabled(!voiceEnabled)}
              className="p-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 transition-colors"
              title={voiceEnabled ? 'Mute spoken responses' : 'Enable spoken responses'}
            >
              {voiceEnabled ? <Volume2 className="w-4 h-4 text-indigo-400" /> : <VolumeX className="w-4 h-4 text-rose-400" />}
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Central Voice Orb & Wave Visualizer */}
        <div className="py-6 bg-gradient-to-b from-indigo-950/30 to-transparent flex flex-col items-center justify-center relative border-b border-white/[0.05]">
          <div className="relative flex items-center justify-center">
            {/* Pulsing Aura Rings */}
            <div className={`absolute w-32 h-32 rounded-full ${isListening ? 'bg-rose-500/20 animate-ping' : isSpeaking ? 'bg-indigo-500/20 animate-pulse' : 'bg-indigo-500/10'}`} />
            <div className={`absolute w-24 h-24 rounded-full ${isListening ? 'bg-amber-500/30 animate-pulse' : 'bg-purple-500/20'}`} />

            {/* Glowing Main Voice Orb */}
            <button
              onClick={toggleListening}
              className={`relative z-10 w-20 h-20 rounded-full flex items-center justify-center shadow-2xl transition-transform hover:scale-105 cursor-pointer ${
                isListening
                  ? 'bg-gradient-to-tr from-rose-500 to-amber-500 shadow-rose-500/50'
                  : isSpeaking
                  ? 'bg-gradient-to-tr from-indigo-500 to-purple-500 shadow-indigo-500/50'
                  : 'accent-gradient shadow-indigo-500/30'
              }`}
            >
              {isListening ? (
                <Mic className="w-8 h-8 text-white animate-bounce" />
              ) : isSpeaking ? (
                <Volume2 className="w-8 h-8 text-white animate-pulse" />
              ) : (
                <Mic className="w-8 h-8 text-white" />
              )}
            </button>
          </div>

          {/* Status Indicator */}
          <div className="mt-4 text-center">
            <div className="text-xs font-semibold text-white">
              {isListening ? (
                <span className="text-amber-400 flex items-center gap-1.5 justify-center">
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                  Listening... speak now
                </span>
              ) : isSpeaking ? (
                <span className="text-indigo-300 flex items-center gap-1.5 justify-center">
                  <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
                  LifeFlow Speaking...
                </span>
              ) : (
                <span className="text-slate-400">Tap mic orb to start speaking</span>
              )}
            </div>
            {transcript && (
              <p className="text-xs text-amber-200 mt-1 italic font-medium px-6 max-w-md truncate">
                "{transcript}"
              </p>
            )}
          </div>
        </div>

        {/* Conversation Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map(msg => (
            <div
              key={msg.id}
              className={`flex items-start gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.sender === 'assistant' && (
                <div className="w-7 h-7 rounded-xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-300 shrink-0 mt-1">
                  <Bot className="w-4 h-4" />
                </div>
              )}
              <div
                className={`max-w-[80%] p-3.5 rounded-2xl text-xs leading-relaxed ${
                  msg.sender === 'user'
                    ? 'accent-gradient text-white rounded-tr-none font-medium shadow-md'
                    : 'bg-white/[0.04] text-slate-200 border border-white/[0.08] rounded-tl-none'
                }`}
              >
                <p>{msg.text}</p>
                <span className="block text-[9px] opacity-60 text-right mt-1 font-mono">{msg.timestamp}</span>
              </div>
              {msg.sender === 'user' && (
                <div className="w-7 h-7 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-300 shrink-0 mt-1">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-indigo-300 text-xs italic p-2">
              <Sparkles className="w-4 h-4 animate-spin text-indigo-400" />
              <span>LifeFlow thinking...</span>
            </div>
          )}
          <div ref={chatBottomRef} />
        </div>

        {/* Recommended Voice Query Chips */}
        <div className="px-4 py-2 border-t border-white/[0.05] flex gap-1.5 overflow-x-auto bg-black/20">
          {[
            'What are my habits for today?',
            'Suggest optimal times for Wake up & Jogging',
            'How is my bike maintenance?',
            'Give me a motivation quote',
          ].map((chip, idx) => (
            <button
              key={idx}
              onClick={() => handleUserSubmit(chip)}
              className="px-3 py-1.5 rounded-xl bg-white/[0.03] hover:bg-indigo-500/20 hover:text-indigo-300 border border-white/[0.08] text-[11px] text-slate-300 whitespace-nowrap transition-all"
            >
              💬 {chip}
            </button>
          ))}
        </div>

        {/* Text Input Footer */}
        <div className="p-4 border-t border-white/[0.08] bg-[#05070A] flex items-center gap-2">
          <input
            type="text"
            value={textInput}
            onChange={e => setTextInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleUserSubmit(textInput)}
            placeholder="Type or speak a voice prompt..."
            className="flex-1 px-4 py-2.5 rounded-2xl bg-white/[0.04] border border-white/[0.1] text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
          />
          <button
            onClick={() => handleUserSubmit(textInput)}
            disabled={!textInput.trim()}
            className="p-2.5 rounded-2xl accent-gradient text-white hover:scale-105 transition-transform disabled:opacity-40"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
