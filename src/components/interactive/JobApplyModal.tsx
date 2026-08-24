import React, { useState } from 'react';
import { X, Briefcase, Upload, CheckCircle2, Sparkles, Send } from 'lucide-react';
import confetti from 'canvas-confetti';
import { JobOpening } from '../../types';

interface JobApplyModalProps {
  job: JobOpening | null;
  onClose: () => void;
}

export const JobApplyModal: React.FC<JobApplyModalProps> = ({ job, onClose }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [coverNote, setCoverNote] = useState('');
  const [fileName, setFileName] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!job) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const maxSize = 15 * 1024 * 1024; // 15MB
      const allowedTypes = [
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      ];
      if (file.size > maxSize) {
        alert('Selected file exceeds the maximum allowed size of 15MB. Please choose a smaller file.');
        setFileName(null);
        return;
      }
      if (!allowedTypes.includes(file.type)) {
        alert('Unsupported file type. Please upload a PDF or Word document.');
        setFileName(null);
        return;
      }
      setFileName(file.name);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    confetti({
      particleCount: 75,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#BA8454', '#F5B726', '#326355', '#E4C3A3']
    });
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-charcoal-950/85 backdrop-blur-md animate-reveal"
      onClick={onClose}
    >
      <div 
        className="w-full max-w-2xl bg-cream-50 dark:bg-charcoal-900 border border-charcoal-300 dark:border-charcoal-700 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="p-6 bg-forest-950 text-cream-50 flex items-start justify-between border-b border-forest-800">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
              <Briefcase size={14} />
              <span>Job Application • {job.type}</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-cream-50">
              {job.title}
            </h3>
            <p className="text-xs text-cream-300 font-light">
              {job.department} • {job.location}
            </p>
          </div>
          <button 
            onClick={onClose}
            className="p-1 text-cream-300 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto">
          {isSubmitted ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 bg-forest-900 text-amber-400 rounded-full flex items-center justify-center mx-auto border border-amber-400/40">
                <CheckCircle2 size={36} />
              </div>
              <h4 className="text-2xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
                Application Received, Asante!
              </h4>
              <p className="text-xs text-charcoal-600 dark:text-cream-300 max-w-md mx-auto leading-relaxed">
                Thank you for applying to join Kiswaga Timber House. Our talent & craft guild directors will review your background and reach out within 3 to 5 business days.
              </p>
              <button
                onClick={onClose}
                className="btn-gold text-xs px-8 py-3"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 dark:text-cream-300">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Juma Hamisi"
                    className="luxury-input text-xs"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 dark:text-cream-300">
                    Phone Number (WhatsApp) *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+255 7XX XXX XXX"
                    className="luxury-input text-xs"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 dark:text-cream-300">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@domain.com"
                  className="luxury-input text-xs"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 dark:text-cream-300">
                  Woodworking Experience & Cover Note
                </label>
                <textarea
                  rows={3}
                  value={coverNote}
                  onChange={(e) => setCoverNote(e.target.value)}
                  placeholder="Briefly describe your sawmill, carpentry, or engineering experience..."
                  className="luxury-input text-xs"
                />
              </div>

              {/* Resume Upload Simulation */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 dark:text-cream-300">
                  Resume / Portfolio (PDF or DOC)
                </label>
                <label className="border-2 border-dashed border-charcoal-300 dark:border-charcoal-700 p-4 text-center block cursor-pointer hover:border-amber-400 transition-colors bg-cream-100/50 dark:bg-charcoal-950">
                  <Upload size={20} className="mx-auto text-wood-600 dark:text-amber-400 mb-1" />
                  <span className="text-xs text-charcoal-600 dark:text-cream-300 font-medium block">
                    {fileName ? fileName : 'Click to select CV / Portfolio from device'}
                  </span>
                  <span className="text-[10px] text-charcoal-400">Max size 15MB</span>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="btn-gold w-full text-xs py-3.5 flex items-center justify-center gap-2"
                >
                  <Send size={15} />
                  <span>Submit Job Application</span>
                </button>
              </div>

            </form>
          )}
        </div>

      </div>
    </div>
  );
};
