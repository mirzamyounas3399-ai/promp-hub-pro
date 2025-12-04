
import React from 'react';
import { X, Shield, FileText, Info } from './Icons';

type InfoType = 'about' | 'privacy' | 'terms';

interface InfoModalProps {
  type: InfoType;
  onClose: () => void;
}

export const InfoModal: React.FC<InfoModalProps> = ({ type, onClose }) => {
  const getContent = () => {
    switch (type) {
      case 'about':
        return {
          title: 'About Us',
          icon: <Info className="text-primary" size={24} />,
          content: (
            <div className="space-y-4 text-slate-300">
              <p>Welcome to <strong>Prompts Hub Pro</strong>, created by <strong>Mirza Aoun</strong>.</p>
              <p>We are dedicated to providing a premium library of AI photo editing prompts. Our platform helps photographers, editors, and enthusiasts unlock the full potential of AI tools like Gemini and ChatGPT.</p>
              <p>Whether you need to fix lighting, change backgrounds, or apply creative styles, Prompts Hub Pro organizes the best commands to get the job done efficiently.</p>
            </div>
          )
        };
      case 'privacy':
        return {
          title: 'Privacy Policy',
          icon: <Shield className="text-green-400" size={24} />,
          content: (
            <div className="space-y-4 text-slate-300">
              <p><strong>Effective Date:</strong> October 2023</p>
              <p>Your privacy is important to us. Prompts Hub Pro operates as a client-side application. We do not store your personal data or uploaded images on our servers.</p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Local Storage:</strong> Your prompts and settings are stored locally on your device using your browser's Local Storage.</li>
                <li><strong>Image Processing:</strong> Images uploaded for the playground are sent directly to the Google Gemini API for processing and are not retained by us.</li>
                <li><strong>Usage Data:</strong> We do not track personal usage data.</li>
              </ul>
            </div>
          )
        };
      case 'terms':
        return {
          title: 'Terms of Service',
          icon: <FileText className="text-purple-400" size={24} />,
          content: (
            <div className="space-y-4 text-slate-300">
              <p>By using Prompts Hub Pro, you agree to the following terms:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Usage:</strong> You may use the prompts for personal and commercial projects.</li>
                <li><strong>Content:</strong> You are responsible for the content you generate using the provided prompts.</li>
                <li><strong>Availability:</strong> The app is provided "as is". We are not responsible for data loss stored in your local browser cache.</li>
                <li><strong>AI Services:</strong> Integration with Gemini and ChatGPT depends on their respective availability and terms.</li>
              </ul>
            </div>
          )
        };
    }
  };

  const { title, icon, content } = getContent();

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-surface w-full max-w-lg rounded-2xl border border-slate-700 shadow-2xl flex flex-col max-h-[90vh] animate-slide-up relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors">
          <X size={24} />
        </button>
        
        <div className="p-6 border-b border-slate-700 flex items-center gap-3">
          {icon}
          <h2 className="text-2xl font-bold text-white">{title}</h2>
        </div>

        <div className="p-6 overflow-y-auto custom-scrollbar">
          {content}
        </div>

        <div className="p-6 border-t border-slate-700 bg-surface/50 rounded-b-2xl flex justify-end">
          <button 
            onClick={onClose}
            className="px-6 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
