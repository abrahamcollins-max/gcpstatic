import React, { useState, useEffect } from 'react';
import { LogoIcon } from './components/Icons';
import { ButtonPrimary, AppointmentModal, ApplicationModal } from './components/UI';
import { 
    HeroSection, 
    PartnersSection, 
    MethodologySection, 
    AboutSection, 
    ServicesSection, 
    InsightsSection, 
    CareersSection, 
    ContactSection, 
    FooterSection 
} from './components/Sections';

const App: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [showAppointment, setShowAppointment] = useState(false);
    const [showApplication, setShowApplication] = useState(false);
    const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollTo = (id: string) => {
        setIsMenuOpen(false);
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setFormStatus('submitting');
        setTimeout(() => setFormStatus('success'), 1500);
    };

    return (
        <div className="relative font-sans text-slate-800">
            {/* Navbar */}
            <nav className="fixed w-full z-50 top-4 px-4 pointer-events-none">
                <div className={`pointer-events-auto w-[90vw] md:w-[80vw] mx-auto rounded-full transition-all duration-500 ${isScrolled ? 'glass-ios px-6 py-3 shadow-xl' : 'glass-ios px-6 py-4 shadow-lg'}`}>
                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3">
                            <LogoIcon />
                        </div>
                        <div className="hidden md:flex items-center gap-8 font-medium text-sm text-navy-900">
                            {['Home', 'Methodology', 'Services', 'About', 'Careers'].map((item) => (
                                <button key={item} onClick={() => scrollTo(item.toLowerCase())} className="hover:text-orange-500 transition-colors">
                                    {item}
                                </button>
                            ))}
                            <ButtonPrimary onClick={() => setShowAppointment(true)} className="text-sm">
                                Book Consultation
                            </ButtonPrimary>
                        </div>
                        <button className="md:hidden text-orange-500 pointer-events-auto" onClick={() => setIsMenuOpen(true)}>
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="fixed inset-0 z-[100] md:hidden flex flex-col items-center justify-center animate-fade-in-up">
                    <div className="absolute inset-0 bg-navy-900/90 backdrop-blur-xl" onClick={() => setIsMenuOpen(false)}></div>
                    <div className="relative z-10 flex flex-col items-center gap-8 text-center p-4">
                        <button onClick={() => setIsMenuOpen(false)} className="absolute -top-20 right-0 p-2 text-white/50 hover:text-white">
                            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                        <LogoIcon className="h-[60px] brightness-0 invert" /> 
                        <div className="flex flex-col gap-6 w-full max-w-xs">
                            {['Home', 'Methodology', 'Services', 'About', 'Careers'].map((item, i) => (
                                <button key={item} style={{animationDelay: `${i * 50}ms`}} onClick={() => scrollTo(item.toLowerCase())} className="text-3xl font-bold text-white hover:text-orange-500 transition-colors animate-fade-in-up">
                                    {item}
                                </button>
                            ))}
                            <div className="pt-8 w-full">
                                <ButtonPrimary onClick={() => { setIsMenuOpen(false); setShowAppointment(true); }} className="w-full justify-center text-lg py-4">
                                    Book Consultation
                                </ButtonPrimary>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <HeroSection 
                onBook={() => setShowAppointment(true)} 
                onScrollToServices={() => scrollTo('services')} 
                onScrollToPartners={() => scrollTo('partners')} 
            />
            
            <PartnersSection />
            
            <MethodologySection />
            
            <AboutSection />
            
            <ServicesSection onBook={() => setShowAppointment(true)} />
            
            <InsightsSection />
            
            <CareersSection onApply={() => setShowApplication(true)} />
            
            <ContactSection onSubmit={handleFormSubmit} />
            
            <FooterSection />

            <AppointmentModal 
                isOpen={showAppointment} 
                onClose={() => { setShowAppointment(false); setFormStatus('idle'); }} 
                status={formStatus} 
                onSubmit={handleFormSubmit} 
            />

            <ApplicationModal 
                isOpen={showApplication}
                onClose={() => { setShowApplication(false); setFormStatus('idle'); }}
                status={formStatus}
                onSubmit={handleFormSubmit}
            />
        </div>
    );
};

export default App;