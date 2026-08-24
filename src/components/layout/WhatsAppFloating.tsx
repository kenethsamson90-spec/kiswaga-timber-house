import React, { useState } from 'react';
import { MessageCircle, X, Send, Sparkles, CheckCircle, Clock } from 'lucide-react';

export const WhatsAppFloating: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState('Request Quick Timber Quote');
  const [customMsg, setCustomMsg] = useState('');

  // Editable phone number placeholder (Rule 34: never invent real private info; clearly editable)
  const whatsAppNumber = '255748090376'; // Kiswaga Timber House WhatsApp

  const topics = [
    'Request Quick Timber Quote (Mninga/Pine)',
    'Check Kiln-Dried Hardwood Stock',
    'Custom Live-Edge Table Inquiry',
    'Sawmill Visit & Inspection Appointment',
    'Wholesale Contractor Bulk Pricing'
  ];

  const handleSend = () => {
    const fullMessage = encodeURIComponent(
      `Jambo Kiswaga Timber House! I am contacting you via the website regarding:\n*Topic:* ${selectedTopic}\n*Details:* ${customMsg || 'Please provide information and current pricing.'}`
    );
    window.open(`https://wa.me/${whatsAppNumber}?text=${fullMessage}`, '_blank');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      
      {/* Popover Drawer */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-96 bg-cream-50 dark:bg-charcoal-900 border border-wood-500/40 shadow-2xl overflow-hidden animate-reveal">
          
          {/* Popover Header */}
          <div className="bg-forest-950 p-4 text-cream-50 flex items-start justify-between border-b border-forest-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center text-white shadow-md">
                <MessageCircle size={22} />
              </div>
              <div>
                <h4 className="text-sm font-bold tracking-wide uppercase font-sans flex items-center gap-1.5">
                  <span>Kiswaga Timber Desk</span>
                  <Sparkles size={13} className="text-amber-400" />
                </h4>
                <div className="flex items-center gap-1.5 text-[11px] text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Online • Sawmill Logistics Team</span>
                </div>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-cream-400 hover:text-white p-1"
            >
              <X size={18} />
            </button>
          </div>

          {/* Body Content */}
          <div className="p-4 space-y-3.5 bg-cream-50 dark:bg-charcoal-900 text-xs">
            <p className="text-charcoal-700 dark:text-cream-200 leading-relaxed font-light">
              Habari! Choose an inquiry topic or type your message for instant connection with our senior wood specialists.
            </p>

            {/* Quick Topic Chips */}
            <div className="space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-wood-600 dark:text-amber-400">
                Select Inquiry Topic:
              </span>
              <div className="space-y-1">
                {topics.map(t => (
                  <button
                    key={t}
                    onClick={() => setSelectedTopic(t)}
                    className={`w-full text-left px-2.5 py-1.5 text-[11px] transition-colors flex items-center justify-between border ${
                      selectedTopic === t
                        ? 'bg-forest-900 text-cream-50 dark:bg-wood-700 border-forest-900 dark:border-wood-500 font-medium'
                        : 'bg-cream-100 dark:bg-charcoal-800 text-charcoal-700 dark:text-cream-300 border-charcoal-200 dark:border-charcoal-700 hover:bg-cream-200'
                    }`}
                  >
                    <span>{t}</span>
                    {selectedTopic === t && <CheckCircle size={12} className="text-amber-400" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Message input */}
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-wood-600 dark:text-amber-400">
                Additional Details (Optional):
              </span>
              <textarea
                value={customMsg}
                onChange={(e) => setCustomMsg(e.target.value)}
                placeholder="e.g. Need 40 pieces of 2x6 Mninga, 4 meters length delivered to Arusha..."
                rows={2}
                className="w-full bg-cream-100 dark:bg-charcoal-950 border border-charcoal-300 dark:border-charcoal-700 p-2 text-xs text-charcoal-900 dark:text-cream-50 focus:outline-none focus:border-wood-500"
              />
            </div>

            {/* Direct Send Button */}
            <button
              onClick={handleSend}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold uppercase tracking-wider text-xs flex items-center justify-center gap-2 shadow-lg transition-colors"
            >
              <MessageCircle size={16} />
              <span>Chat on WhatsApp (WhatsApp Desk)</span>
            </button>

            <div className="flex items-center justify-center gap-1 text-[10px] text-charcoal-500 dark:text-charcoal-400 pt-1">
              <Clock size={11} />
              <span>Average response time: &lt; 15 minutes during operating hours</span>
            </div>
          </div>

        </div>
      )}

      {/* Main Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex items-center gap-3 px-4 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 border-2 border-emerald-400/40"
        aria-label="Chat with Kiswaga Timber House on WhatsApp"
      >
        <MessageCircle size={24} className="animate-pulse-subtle" />
        <span className="hidden sm:inline font-sans text-xs font-bold uppercase tracking-wider">
          Chat With Kiswaga
        </span>
        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-amber-400 rounded-full border-2 border-charcoal-950" />
      </button>

    </div>
  );
};
