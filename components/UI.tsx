import React, { useState, useRef, useEffect, ReactNode } from 'react';
import { IconCheck } from './Icons';

interface RevealProps {
    children: ReactNode;
    className?: string;
    delay?: number;
}

export const Reveal: React.FC<RevealProps> = ({ children, className = "", delay = 0 }) => {
    const ref = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) setIsVisible(true);
        }, { threshold: 0.1 });
        
        if (ref.current) observer.observe(ref.current);
        
        return () => {
            if (ref.current) observer.unobserve(ref.current); // eslint-disable-line
            observer.disconnect();
        };
    }, []);

    return (
        <div 
            ref={ref} 
            style={{ transitionDelay: `${delay}ms` }}
            className={`fade-in-section ${isVisible ? 'is-visible' : ''} ${className}`}
        >
            {children}
        </div>
    );
};

interface TypewriterProps {
    text: string;
    speed?: number;
    delay?: number;
    className?: string;
    onComplete?: () => void;
    showCursor?: boolean;
    keepCursor?: boolean;
}

export const Typewriter: React.FC<TypewriterProps> = ({ 
    text, 
    speed = 50, 
    delay = 0, 
    className = "", 
    onComplete, 
    showCursor = true,
    keepCursor = false
}) => {
    const [displayedText, setDisplayedText] = useState("");
    const [started, setStarted] = useState(false);
    const [isComplete, setIsComplete] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setStarted(true), delay);
        return () => clearTimeout(timer);
    }, [delay]);

    useEffect(() => {
        if (!started) return;
        
        let index = 0;
        const interval = setInterval(() => {
            if (index < text.length) {
                setDisplayedText(text.slice(0, index + 1));
                index++;
            } else {
                clearInterval(interval);
                setIsComplete(true);
                if (onComplete) onComplete();
            }
        }, speed);

        return () => clearInterval(interval);
    }, [started, text, speed]);

    return (
        <span className={className}>
            {displayedText}
            {(showCursor && (!isComplete || keepCursor)) && (
                <span className="animate-pulse ml-0.5 border-r-[3px] border-orange-500 inline-block h-[0.9em] align-middle mb-1.5 opacity-80"></span>
            )}
        </span>
    );
};

export const ButtonPrimary: React.FC<{ children: ReactNode; onClick?: () => void; className?: string }> = ({ children, onClick, className = "" }) => (
    <button 
        onClick={onClick}
        className={`group relative inline-block ${className}`}
    >
        <div className="absolute -inset-1 bg-gradient-to-r from-orange-600 to-orange-400 rounded-full blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
        <div className="relative px-8 py-3 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full ring-1 ring-white/20 leading-none flex items-center gap-2 overflow-hidden shadow-lg shadow-orange-500/20">
            <span className="relative z-10 text-white font-medium flex items-center gap-2 group-hover:scale-105 transition-transform duration-300">
                {children}
            </span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
        </div>
    </button>
);

export const SectionHeader: React.FC<{ title: string; subtitle: string; centered?: boolean }> = ({ title, subtitle, centered = true }) => (
    <div className={`mb-16 ${centered ? 'text-center' : ''}`}>
        <h2 className="text-orange-600 font-mono text-sm uppercase mb-3 tracking-widest font-semibold">
            {subtitle}
        </h2>
        <h3 className="text-4xl md:text-5xl font-sans font-extrabold text-navy-900 leading-tight tracking-tight">
            {title}
        </h3>
        <div className={`h-1.5 w-24 bg-gradient-to-r from-orange-500 to-orange-300 rounded-full mt-6 ${centered ? 'mx-auto' : ''}`}></div>
    </div>
);

export const SkeletonCard: React.FC = () => (
    <div className="glass-level-2 overflow-hidden">
        <div className="bg-slate-200 w-full h-56 animate-pulse"></div>
        <div className="p-6">
            <div className="bg-slate-200 w-20 h-4 mb-4 rounded animate-pulse"></div>
            <div className="bg-slate-200 w-full h-6 mb-2 rounded animate-pulse"></div>
            <div className="bg-slate-200 w-2/3 h-6 mb-4 rounded animate-pulse"></div>
            <div className="bg-slate-200 w-24 h-4 rounded animate-pulse"></div>
        </div>
    </div>
);

interface InputProps {
    type?: string;
    label: string;
    required?: boolean;
}

export const FloatingLabelInput: React.FC<InputProps> = ({ type = "text", label, required = false }) => {
    const [touched, setTouched] = useState(false);
    const [valid, setValid] = useState<boolean | null>(null);
    const [value, setValue] = useState("");
    const [isFocused, setIsFocused] = useState(false);

    // Determines if label should float: text has content, focused, or is a date/time/select input
    const isFloating = value.length > 0 || isFocused || type === 'date' || type === 'datetime-local' || type === 'time';

    const handleBlur = () => {
        setTouched(true);
        setIsFocused(false);
        const isValid = required && value.trim() === "" ? false : 
                       (type === "email" && value !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) ? false : true;
        setValid(isValid);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setValue(e.target.value);
        if(touched) {
            const isValid = required && e.target.value.trim() === "" ? false : 
                           (type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.target.value)) ? false : true;
            setValid(isValid);
        }
    }

    const borderColor = touched 
        ? (valid ? 'border-green-500 focus:border-green-500 ring-green-500/10' : 'border-red-500 focus:border-red-500 ring-red-500/10') 
        : 'border-slate-300 focus:border-orange-500 focus:ring-orange-500/20';

    return (
        <div className="relative z-0 w-full mb-6 group">
            <input 
                type={type} 
                value={value}
                onChange={handleChange}
                onFocus={() => setIsFocused(true)}
                onBlur={handleBlur}
                className={`block py-3 px-4 w-full text-base text-slate-800 bg-white border rounded-xl appearance-none focus:outline-none focus:ring-4 transition-all duration-300 shadow-sm ${borderColor}`} 
                required={required} 
            />
            <label className={`absolute left-4 transition-all duration-200 pointer-events-none origin-[0] z-10 ${
                isFloating 
                    ? '-translate-y-2.5 scale-75 top-0 bg-white px-2 text-orange-600 font-semibold' 
                    : 'top-3.5 scale-100 text-slate-500'
            }`}>
                {label} {touched && valid && <span className="text-green-500 ml-1 text-xs">●</span>}
            </label>
        </div>
    );
};

export const ContactInput: React.FC<{ label: string; type?: string }> = ({ label, type = "text" }) => {
    const [status, setStatus] = useState<"neutral" | "valid" | "invalid">("neutral");
    
    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
        const val = e.target.value;
        setStatus((!val || (type === "email" && !val.includes("@"))) ? "invalid" : "valid");
    };

    return (
        <div>
            <label className="block text-slate-300 text-sm font-semibold mb-2 ml-1">{label}</label>
            <div className="relative">
                <input 
                    type={type} 
                    onBlur={handleBlur}
                    className={`w-full bg-slate-800/80 border rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:bg-slate-800 outline-none transition ${status === 'valid' ? 'border-green-500 ring-1 ring-green-500/50' : status === 'invalid' ? 'border-red-500 ring-1 ring-red-500/50' : 'border-slate-600 focus:border-orange-500 focus:ring-1 focus:ring-orange-500'}`} 
                />
                {status === 'valid' && <span className="absolute right-4 top-3.5 text-green-500">✓</span>}
            </div>
        </div>
    );
};

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    status: 'idle' | 'submitting' | 'success';
    onSubmit: (e: React.FormEvent) => void;
}

export const AppointmentModal: React.FC<ModalProps> = ({ isOpen, onClose, status, onSubmit }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-navy-900/60 backdrop-blur-md" onClick={onClose}></div>
            <div className="glass-level-3 w-full max-w-lg relative z-10 overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-300">
                {status === 'success' ? (
                    <div className="p-12 text-center bg-slate-50">
                        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                            <IconCheck className="w-8 h-8 mr-0" />
                        </div>
                        <h3 className="text-2xl font-sans font-bold text-navy-900 mb-2">Message Sent</h3>
                        <p className="text-slate-600 mb-6">We'll be in touch within 24 hours.</p>
                        <button onClick={onClose} className="text-orange-600 font-bold hover:underline">Close Window</button>
                    </div>
                ) : (
                    <>
                        <div className="bg-navy-900 p-6 flex justify-between items-center text-white">
                            <h3 className="text-xl font-sans font-bold">Schedule Consultation</h3>
                            <button onClick={onClose} className="hover:text-orange-500 transition-colors">✕</button>
                        </div>
                        <form onSubmit={onSubmit} className="p-8 space-y-4 bg-slate-100/50">
                            <div className="grid grid-cols-2 gap-4">
                                <FloatingLabelInput label="Full Name" required />
                                <FloatingLabelInput label="Email Address" type="email" required />
                            </div>
                            <div className="relative z-0 w-full mb-6 group">
                                <select className="block py-3 px-4 w-full text-base text-slate-800 bg-white border border-slate-300 rounded-xl appearance-none focus:outline-none focus:ring-4 focus:ring-orange-500/20 focus:border-orange-500 transition-all shadow-sm">
                                    <option>Clinical Audit</option>
                                    <option>Strategy Consulting</option>
                                    <option>QMS Development</option>
                                    <option>Clinical Operations</option>
                                </select>
                                <label className="absolute -translate-y-2.5 scale-75 top-0 left-4 bg-white px-2 text-orange-600 font-semibold z-10 pointer-events-none">Service Interest</label>
                                <div className="absolute right-4 top-4 pointer-events-none text-slate-400">▼</div>
                            </div>
                            
                            <FloatingLabelInput label="Preferred Date & Time" type="datetime-local" required />
                            
                            <div className="relative z-0 w-full mb-6 group">
                                <textarea rows={3} className="block py-3 px-4 w-full text-base text-slate-800 bg-white border border-slate-300 rounded-xl appearance-none focus:outline-none focus:ring-4 focus:ring-orange-500/20 focus:border-orange-500 transition-all shadow-sm" placeholder=" "></textarea>
                                <label className="absolute left-4 top-3.5 text-slate-500 duration-200 transform origin-[0] peer-focus:-translate-y-2.5 peer-focus:scale-75 peer-focus:top-0 peer-focus:bg-white peer-focus:px-2 peer-focus:text-orange-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0">How can we help?</label>
                            </div>
                            <div className="pt-2">
                                <button type="submit" disabled={status === 'submitting'} className="w-full bg-orange-600 hover:bg-orange-500 text-white py-3.5 rounded-xl font-bold text-lg shadow-lg hover:shadow-orange-500/40 transition-all duration-300 transform hover:-translate-y-0.5 flex justify-center items-center">
                                    {status === 'submitting' ? <div className="animate-spin h-6 w-6 border-2 border-white border-t-transparent rounded-full"></div> : 'Confirm Request'}
                                </button>
                            </div>
                        </form>
                    </>
                )}
            </div>
        </div>
    );
};

export const ApplicationModal: React.FC<ModalProps> = ({ isOpen, onClose, status, onSubmit }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-navy-900/60 backdrop-blur-md" onClick={onClose}></div>
            <div className="glass-level-3 w-full max-w-2xl relative z-10 overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-300 max-h-[90vh] overflow-y-auto">
                {status === 'success' ? (
                    <div className="p-12 text-center bg-slate-50">
                        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                            <IconCheck className="w-8 h-8 mr-0" />
                        </div>
                        <h3 className="text-2xl font-sans font-bold text-navy-900 mb-2">Application Received</h3>
                        <p className="text-slate-600 mb-6">Thank you for your interest. Our HR team will review your application and get back to you.</p>
                        <button onClick={onClose} className="text-orange-600 font-bold hover:underline">Close Window</button>
                    </div>
                ) : (
                    <>
                        <div className="bg-white border-b border-slate-100 p-6 flex justify-between items-center">
                            <h3 className="text-2xl font-sans font-bold text-navy-900">Apply Now</h3>
                            <button onClick={onClose} className="text-slate-400 hover:text-orange-500 text-2xl leading-none transition-colors">×</button>
                        </div>
                        <form onSubmit={onSubmit} className="p-8 space-y-6 bg-slate-50/50">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <FloatingLabelInput label="Full Name" required />
                                <FloatingLabelInput label="Email Address" type="email" required />
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <FloatingLabelInput label="Phone Number" type="tel" required />
                                <div className="relative">
                                    <select className="peer w-full border border-slate-300 rounded-xl px-4 py-3 bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-500/20 focus:outline-none appearance-none transition-all shadow-sm text-slate-800" id="position" required>
                                        <option value="" disabled selected hidden></option>
                                        <option value="Senior GCP Auditor">Senior GCP Auditor</option>
                                        <option value="Clinical Project Manager">Clinical Project Manager</option>
                                        <option value="QA Specialist">QA Specialist</option>
                                        <option value="Other">Other</option>
                                    </select>
                                    <label htmlFor="position" className="absolute left-4 -top-2.5 bg-white px-1 text-sm text-orange-600 font-semibold transition-all">Position Type *</label>
                                    <div className="absolute right-4 top-4 pointer-events-none">
                                        <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                                    </div>
                                </div>
                            </div>

                            <FloatingLabelInput label="Years of Experience in Clinical Research" />

                            <div className="relative">
                                <label className="block text-sm font-semibold text-slate-700 mb-2 ml-1">Upload Resume (PDF/DOC)</label>
                                <div className="border border-slate-300 bg-white rounded-xl p-2 flex items-center shadow-sm hover:border-orange-500 transition-colors">
                                    <label className="bg-slate-100 hover:bg-orange-100 text-slate-700 hover:text-orange-700 px-4 py-2 rounded-lg cursor-pointer border border-slate-200 text-sm font-bold transition-all duration-300">
                                        Choose File
                                        <input type="file" className="hidden" accept=".pdf,.doc,.docx" />
                                    </label>
                                    <span className="ml-3 text-slate-500 text-sm italic">No file chosen</span>
                                </div>
                            </div>

                            <div className="relative z-0 w-full mb-6 group">
                                <textarea rows={4} className="block py-3 px-4 w-full text-base text-slate-800 bg-white border border-slate-300 rounded-xl appearance-none focus:outline-none focus:ring-4 focus:ring-orange-500/20 focus:border-orange-500 transition-all shadow-sm" placeholder=" "></textarea>
                                <label className="absolute left-4 top-3.5 text-slate-500 duration-200 transform origin-[0] peer-focus:-translate-y-2.5 peer-focus:scale-75 peer-focus:top-0 peer-focus:bg-white peer-focus:px-2 peer-focus:text-orange-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0">Tell us why you're interested in joining our team...</label>
                            </div>

                            <div className="pt-2">
                                <button type="submit" disabled={status === 'submitting'} className="w-full bg-orange-600 hover:bg-orange-500 text-white py-4 rounded-xl font-bold shadow-lg hover:shadow-orange-500/40 transition-all duration-300 transform hover:-translate-y-0.5 flex justify-center items-center text-lg">
                                    {status === 'submitting' ? <div className="animate-spin h-6 w-6 border-2 border-white border-t-transparent rounded-full"></div> : 'Submit Application'}
                                </button>
                            </div>
                        </form>
                    </>
                )}
            </div>
        </div>
    );
};