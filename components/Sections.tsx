import React, { useState, useEffect } from 'react';
import { Reveal, ButtonPrimary, SectionHeader, SkeletonCard, ContactInput, Typewriter } from './UI';
import { IconArrow, IconLinkedin, LogoIcon, WaveSeparator } from './Icons';
import HeroCardCarousel from './Carousel';

// --- Types ---
interface Service {
    id: string;
    title: string;
    desc: string;
    tags: string[];
    features: string[];
    icon: string;
    image: string;
}

const servicesList: Service[] = [
    { 
        id: "audits", 
        title: "Remote & On-Site GCP Audits", 
        desc: "Comprehensive audits that save time and resources while maintaining rigorous standards.",
        tags: ["Remote", "On-Site"],
        features: ["Real-time document review", "Virtual site tours", "Onsite visits when required", "Flexible scheduling"],
        icon: "🔍",
        image: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=800&q=80"
    },
    { 
        id: "strategy", 
        title: "Regulatory Strategy & Consulting", 
        desc: "Navigate complex regulations with confidence through personalized guidance.", 
        tags: ["FDA", "EMA", "Compliance"],
        features: ["FDA submission support", "Protocol optimization", "Risk mitigation strategies", "Regulatory intelligence"],
        icon: "📈",
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80"
    },
    { 
        id: "qms", 
        title: "Quality Management Systems", 
        desc: "Build robust systems that grow with your organization and ensure sustainable compliance.", 
        tags: ["SOPs", "Training"],
        features: ["SOP development", "CAPA management", "Training programs", "Continuous improvement"],
        icon: "⚙️",
        image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80"
    },
    { 
        id: "ops", 
        title: "Clinical Trial Excellence", 
        desc: "Elevate your clinical research with expert support at every phase of your trial.", 
        tags: ["Phase I-IV", "Operations"],
        features: ["Site readiness", "Monitoring oversight", "Data integrity", "Inspection preparation"],
        icon: "🔬",
        image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    }
];

const partners = ["Novartis", "Pfizer", "Amgen", "Gilead", "Biogen", "Merck", "Roche", "AbbVie", "Sanofi", "Bayer"];

const team = [
    { name: "Dr. Elena Vance", role: "Principal Consultant", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop" },
    { name: "Marcus Thorne", role: "Head of Auditing", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop" },
    { name: "Sarah Lin", role: "Regulatory Strategy", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop" }
];

// --- Sub-components for Sections ---

const ServiceItem: React.FC<{ service: Service; index: number; onBook: () => void }> = ({ service, index, onBook }) => (
    <div id={service.id} className={`group glass-level-2 service-card p-0 flex flex-col md:flex-row gap-0 items-stretch overflow-hidden relative ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
         <div className={`absolute -bottom-10 opacity-5 font-bold text-9xl pointer-events-none select-none ${index % 2 === 1 ? 'left-4' : 'right-4'}`}>
            0{index + 1}
         </div>

         <div className="flex-1 relative overflow-hidden h-64 md:h-auto min-h-[300px]">
            <div className="absolute inset-0 bg-navy-900/10 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
            <img 
                src={service.image}
                alt={service.title} 
                className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110" 
            />
        </div>
        <div className="flex-1 p-8 md:p-12 flex flex-col justify-center space-y-6 relative z-10">
            <div className="flex items-start justify-between">
                <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center text-3xl shadow-sm text-orange-600 border border-orange-100 group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                </div>
                <div className="flex gap-2">
                    {service.tags.map(tag => (
                        <span key={tag} className="px-3 py-1 text-xs font-semibold bg-slate-100 text-slate-500 rounded-full border border-slate-200">
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
            
            <div>
                <h3 className="text-2xl md:text-3xl font-sans font-bold text-navy-900 mb-3 group-hover:text-orange-600 transition-colors">
                    {service.title}
                </h3>
                <p className="text-base text-slate-600 leading-relaxed font-light mb-4">
                    {service.desc}
                </p>
                <ul className="space-y-2 mb-4">
                    {service.features.map((feature, i) => (
                        <li key={i} className="flex items-start text-sm text-slate-600">
                            <svg className="w-5 h-5 text-orange-500 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                            {feature}
                        </li>
                    ))}
                </ul>
            </div>

            <div className="pt-2">
                <button onClick={onBook} className="text-orange-600 font-bold hover:text-navy-900 flex items-center group/btn font-mono text-sm transition-colors uppercase tracking-wide">
                    Explore Service 
                    <span className="ml-2 transform group-hover/btn:translate-x-2 transition-transform duration-300">→</span>
                </button>
            </div>
        </div>
    </div>
);

// --- Section Components ---

export const HeroSection: React.FC<{ onBook: () => void; onScrollToServices: () => void; onScrollToPartners: () => void }> = ({ onBook, onScrollToServices, onScrollToPartners }) => {
    const [startSecondLine, setStartSecondLine] = useState(false);

    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-fixed bg-cover bg-center" style={{backgroundImage: "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=90')"}}>
            {/* Subtle Vignette instead of white overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-50/20 pointer-events-none"></div>
            
            <div className="relative z-10 w-[80vw] mx-auto grid md:grid-cols-2 gap-12 items-center">
                {/* Contained Glass Card for Text Visibility */}
                <div className="animate-fade-in-up">
                    <div className="glass-ios p-8 md:p-12 shadow-2xl relative overflow-hidden">
                         {/* Decorative background element inside card */}
                        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-orange-200 rounded-full opacity-20 blur-3xl"></div>
                        
                        <div className="relative z-10">
                            <div className="inline-block px-4 py-1.5 rounded-full border border-orange-500/30 bg-orange-50/80 backdrop-blur-sm text-orange-600 font-mono text-xs tracking-wide uppercase shadow-sm mb-6">
                                GCP Clinical Trials
                            </div>
                            <h1 className="text-4xl md:text-6xl font-sans font-bold text-navy-900 leading-tight mb-4">
                                <Typewriter 
                                    text="Your Trusted Partner" 
                                    speed={50} 
                                    onComplete={() => setStartSecondLine(true)}
                                />
                                <br/>
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-orange-400">
                                    {startSecondLine ? (
                                        <Typewriter 
                                            text="in Clinical Excellence" 
                                            speed={50} 
                                            keepCursor={true}
                                        />
                                    ) : (
                                        <span className="opacity-0">in Clinical Excellence</span>
                                    )}
                                </span>
                            </h1>
                            <p className="text-lg text-slate-900 leading-relaxed font-medium mb-8">
                                Welcome! We're passionate about making regulatory compliance accessible and achievable. Based in sunny California, we bring expertise, warmth, and dedication to every client relationship.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <ButtonPrimary onClick={onBook}>
                                    Schedule Discovery Call
                                </ButtonPrimary>
                                <button onClick={onScrollToServices} className="px-8 py-3 text-navy-700 border border-navy-200 bg-white/70 rounded-full hover:bg-white transition font-medium shadow-sm hover:shadow-md">
                                    Explore Solutions
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <Reveal className="hidden md:block relative h-full min-h-[400px]" delay={300}>
                    {/* 3D element placeholder or keeping the view clear for the skyline */}
                    <div className="w-full h-full"></div>
                </Reveal>
            </div>
            
            <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white hover:text-orange-500 transition-colors animate-bounce-slow cursor-pointer drop-shadow-lg" onClick={onScrollToPartners}>
                <svg className="w-8 h-8 filter drop-shadow-md" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
            </div>
        </section>
    );
};

export const PartnersSection: React.FC = () => (
    <div id="partners" className="bg-white border-b border-slate-100 py-10 overflow-hidden relative">
        <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>
        <div className="w-[80vw] mx-auto mb-6">
            <p className="text-center text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">Trusted by Industry Leaders</p>
        </div>
        <div className="relative w-full flex overflow-x-hidden">
            <div className="flex animate-scroll whitespace-nowrap">
                {[...partners, ...partners].map((brand, i) => (
                    <span key={i} className="mx-12 text-3xl font-sans font-bold text-slate-300 hover:text-navy-900 transition-colors cursor-default">
                        {brand}
                    </span>
                ))}
            </div>
        </div>
    </div>
);

export const MethodologySection: React.FC = () => (
    <section id="methodology" className="py-24 relative overflow-hidden">
        <div className="ambient-blob bg-blue-200 w-96 h-96 top-0 right-0"></div>
        <div className="w-[80vw] mx-auto relative">
            <SectionHeader title="Our Methodology" subtitle="Process" />
            <div className="grid md:grid-cols-4 gap-8 relative">
                <div className="absolute top-[4.5rem] left-[10%] w-[80%] border-t-2 border-dashed border-orange-200 hidden md:block z-0"></div>
                <div className="absolute top-[2rem] bottom-[2rem] left-1/2 -ml-[1px] border-l-2 border-dashed border-orange-200 md:hidden z-0"></div>
                {[
                    { step: "01", title: "Discovery", desc: "Gap Analysis & Risk Assessment" },
                    { step: "02", title: "Strategy", desc: "Customized Compliance Roadmap" },
                    { step: "03", title: "Execution", desc: "Implementation & Training" },
                    { step: "04", title: "Sustain", desc: "Ongoing Monitoring & Support" }
                ].map((item, i) => (
                    <Reveal key={i} className="pt-4 pl-4 md:pl-0 relative z-10" delay={i * 150}>
                        <div className="glass-level-2 p-6 text-center hover:bg-white transition-colors duration-300">
                            <div className="w-16 h-16 bg-navy-900 text-white rounded-full flex items-center justify-center font-mono text-xl font-bold mb-4 mx-auto shadow-lg shadow-orange-500/20 ring-4 ring-white/50 relative z-20">
                                {item.step}
                            </div>
                            <h4 className="text-xl font-bold text-navy-900 mb-2 font-sans">{item.title}</h4>
                            <p className="text-sm text-slate-500">{item.desc}</p>
                        </div>
                    </Reveal>
                ))}
            </div>
        </div>
    </section>
);

export const AboutSection: React.FC = () => (
    <section id="about" className="py-24 relative overflow-hidden bg-orange-50/50">
        <div className="ambient-blob bg-orange-200 w-[500px] h-[500px] bottom-0 left-0"></div>
        <div className="w-[80vw] mx-auto relative z-10">
            <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
                <Reveal>
                     <div className="mb-6">
                        <h2 className="text-orange-600 font-mono text-sm uppercase mb-3 tracking-widest">
                            Who We Are
                        </h2>
                        <h3 className="text-4xl md:text-5xl font-sans font-bold text-navy-900 leading-tight mb-8">
                            Building Bridges to Compliance Success
                        </h3>
                    </div>
                    <div className="glass-level-2 p-8">
                        <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                            Our approach is simple: We believe that compliance doesn't have to be overwhelming. Through collaborative partnerships and practical solutions, we help you navigate the complex world of clinical research with confidence and ease.
                        </p>
                        <div className="grid grid-cols-2 gap-4 mt-8">
                             <div className="text-center p-4 bg-white/50 rounded-2xl border border-white">
                                <span className="block text-3xl font-bold text-orange-600">25+</span>
                                <span className="text-sm text-slate-500">Years Experience</span>
                             </div>
                             <div className="text-center p-4 bg-white/50 rounded-2xl border border-white">
                                <span className="block text-3xl font-bold text-orange-600">100%</span>
                                <span className="text-sm text-slate-500">Flexible Delivery</span>
                             </div>
                        </div>
                    </div>
                </Reveal>
                <Reveal className="relative flex justify-center items-center">
                    <div className="absolute inset-0 bg-gradient-to-tr from-orange-200/50 to-transparent rounded-full filter blur-3xl"></div>
                    {/* Cleverly placed cards using the Carousel */}
                    <div className="relative z-10 w-full max-w-sm">
                        <div className="absolute -top-12 -right-12 w-24 h-24 bg-orange-100 rounded-full blur-xl opacity-60"></div>
                        <HeroCardCarousel />
                    </div>
                </Reveal>
            </div>

            {/* Why Choose Us Section */}
            <Reveal className="mb-24">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                    <div className="absolute inset-0">
                        <img 
                            src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1000&q=80" 
                            alt="Team Meeting" 
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-navy-900/90 backdrop-blur-[2px]"></div>
                    </div>
                    <div className="relative z-10 p-8 md:p-12 lg:p-16 grid md:grid-cols-2 gap-12 items-center">
                        <div>
                             <div className="inline-block px-3 py-1 rounded-full border border-orange-500/50 bg-orange-500/20 text-orange-400 font-mono text-xs tracking-wide uppercase mb-4">
                                Why Choose Us
                            </div>
                            <h3 className="text-3xl md:text-4xl font-sans font-bold text-white mb-6">
                                Proven Expertise. <br/>
                                <span className="text-orange-500">Tangible Results.</span>
                            </h3>
                            <p className="text-slate-300 leading-relaxed mb-8 text-lg font-light">
                                In an industry where precision is paramount, we bring a level of detail and foresight that prevents costly delays and ensures patient safety.
                            </p>
                            <div className="flex flex-col gap-4">
                                {[
                                    "Former FDA & EMA Inspectors on Team",
                                    "100% Audit Success Rate in 2024",
                                    "Rapid Response Times (< 24 Hours)"
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center text-white font-medium">
                                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center mr-3 shadow-lg shadow-orange-500/20 flex-shrink-0">
                                            <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                                        </div>
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="relative">
                             <div className="glass-level-2 p-8 border-l-4 border-orange-500 rounded-r-3xl rounded-l-md transform md:translate-x-6 hover:-translate-x-0 transition-transform duration-500 bg-white/90">
                                <div className="text-4xl font-bold text-navy-900 mb-2">30%</div>
                                <div className="text-sm font-mono text-orange-600 uppercase tracking-wider mb-4">Faster Approval Times</div>
                                <p className="text-slate-600 italic border-t border-slate-200 pt-4 mb-4">
                                    "Their proactive approach identified risks we hadn't even considered, saving us months of remediation."
                                </p>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-slate-300 overflow-hidden">
                                         <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=100&h=100" alt="Client" className="w-full h-full object-cover" />
                                    </div>
                                    <div className="text-xs">
                                        <p className="font-bold text-navy-900">David Chen</p>
                                        <p className="text-slate-500">Director of Clinical Ops, BioGenix</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Reveal>

            <div className="mt-0">
                <h3 className="text-2xl font-sans font-bold text-navy-900 mb-8 text-center">Executive Leadership</h3>
                <div className="grid md:grid-cols-3 gap-8">
                    {team.map((member, i) => (
                        <Reveal key={i} className="group glass-level-2 p-2 relative overflow-hidden rounded-3xl" delay={i * 150}>
                            <div className="overflow-hidden rounded-2xl relative">
                                <img src={member.img} alt={member.name} className="w-full h-80 object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                                <div className="absolute bottom-0 left-0 w-full glass-panel-dark p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                                    <h4 className="text-white font-bold text-lg">{member.name}</h4>
                                    <p className="text-orange-400 text-sm font-mono mb-3">{member.role}</p>
                                    <div className="flex gap-4">
                                        <a href="#" className="text-white hover:text-orange-400"><IconLinkedin /></a>
                                    </div>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </div>
        <WaveSeparator />
    </section>
);

export const ServicesSection: React.FC<{ onBook: () => void }> = ({ onBook }) => (
    <section id="services" className="py-24 relative overflow-hidden">
        <div className="ambient-blob bg-indigo-200 w-full h-[500px] top-1/2 left-0 -translate-y-1/2"></div>
        <div className="w-[80vw] mx-auto relative">
            <div className="text-center mb-16">
                 <h2 className="text-4xl md:text-5xl font-sans font-bold text-navy-900 leading-tight mb-6">
                    Services Tailored to Your Success
                </h2>
                <p className="text-lg text-slate-600 max-w-3xl mx-auto">
                    Every organization is unique. We offer flexible, personalized solutions that adapt to your specific needs and goals.
                </p>
                <div className="h-1 w-20 bg-orange-500 mt-8 mx-auto"></div>
            </div>
            <div className="space-y-12">
                {servicesList.map((service, index) => (
                    <Reveal key={service.id} delay={index * 100}>
                        <ServiceItem service={service} index={index} onBook={onBook} />
                    </Reveal>
                ))}
            </div>
        </div>
    </section>
);

export const InsightsSection: React.FC = () => {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    const posts = [
        { 
            title: "Navigating FDA's Latest GCP Guidelines: What You Need to Know", 
            desc: "Understanding the recent updates to GCP regulations and how they impact your clinical trials...",
            category: "Regulatory Updates", 
            date: "November 10, 2025", 
            image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800", 
            readTime: "Read more >" 
        },
        { 
            title: "Remote Auditing Best Practices: Ensuring Compliance from Anywhere", 
            desc: "How technology is transforming clinical trial audits and maintaining quality standards virtually...",
            category: "Audit Strategies", 
            date: "November 5, 2025", 
            image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800", 
            readTime: "Read more >" 
        },
        { 
            title: "Building a Culture of Compliance: Leadership in Clinical Research", 
            desc: "Creating sustainable compliance programs that empower your entire organization...",
            category: "Leadership", 
            date: "October 28, 2025", 
            image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800", 
            readTime: "Read more >" 
        }
    ];

    return (
        <section className="py-24 relative bg-slate-50">
            <div className="w-[80vw] mx-auto">
                <SectionHeader title="Insights & Resources" subtitle="Stay Informed with the latest trends and best practices in clinical research" />
                <div className="grid md:grid-cols-3 gap-8">
                    {isLoading ? (
                        <>
                            <SkeletonCard />
                            <SkeletonCard />
                            <SkeletonCard />
                        </>
                    ) : (
                        posts.map((post, i) => (
                            <Reveal key={i} className="group cursor-pointer glass-level-2 p-6 hover:bg-white transition-colors flex flex-col h-full" delay={i * 150}>
                                <div className="mb-4">
                                     <span className="text-orange-500 font-bold text-sm tracking-wide uppercase">{post.category}</span>
                                </div>
                                <h3 className="text-xl font-bold text-navy-900 group-hover:text-orange-600 transition-colors mb-3 leading-tight">
                                    {post.title}
                                </h3>
                                <p className="text-slate-500 text-sm mb-6 flex-grow">
                                    {post.desc}
                                </p>
                                <div className="flex items-center justify-between border-t border-slate-100 pt-4 mt-auto">
                                    <span className="text-slate-400 text-xs font-mono">{post.date}</span>
                                    <div className="flex items-center text-sm font-bold text-orange-600 hover:text-orange-700">
                                        Read more <IconArrow />
                                    </div>
                                </div>
                            </Reveal>
                        ))
                    )}
                </div>
            </div>
        </section>
    );
};

export const CareersSection: React.FC<{ onApply: () => void }> = ({ onApply }) => {
    const [activeCareerIndex, setActiveCareerIndex] = useState<number | null>(null);
    return (
        <section id="careers" className="py-24 relative overflow-hidden">
            <div className="ambient-blob bg-orange-100 w-96 h-96 top-0 left-0"></div>
            <div className="max-w-4xl mx-auto px-4 relative">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-sans font-bold text-navy-900 mb-4">Join Our Growing Team</h2>
                    <p className="text-slate-600">We're looking for meticulous minds passionate about patient safety.</p>
                </div>
                <div className="glass-level-2 overflow-hidden divide-y divide-slate-200">
                    {[
                        { title: "Senior GCP Auditor", loc: "Remote (US)", desc: "Lead complex site audits and mock inspections for Phase II-III trials." },
                        { title: "Clinical Project Manager", loc: "San Diego, CA (Hybrid)", desc: "Oversee timeline and budget for client remediation projects." },
                        { title: "QA Specialist", loc: "Remote", desc: "Assist with SOP development and document control systems." }
                    ].map((job, idx) => (
                        <div key={idx} className="group">
                            <button 
                                onClick={() => setActiveCareerIndex(activeCareerIndex === idx ? null : idx)}
                                className="w-full flex items-center justify-between p-6 text-left hover:bg-white/50 transition-colors"
                            >
                                <div>
                                    <h4 className="font-bold text-navy-900 text-lg">{job.title}</h4>
                                    <p className="text-sm text-slate-500">{job.loc}</p>
                                </div>
                                <span className={`transform transition-transform duration-300 text-slate-400 ${activeCareerIndex === idx ? 'rotate-180' : ''}`}>
                                    ⌄
                                </span>
                            </button>
                            <div className={`px-6 overflow-hidden transition-all duration-300 ${activeCareerIndex === idx ? 'max-h-40 pb-6' : 'max-h-0'}`}>
                                <p className="text-slate-600 mb-4">{job.desc}</p>
                                <button 
                                    onClick={onApply}
                                    className="text-sm font-bold text-orange-600 hover:text-navy-900 transition-colors hover:underline"
                                >
                                    Apply for this role
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export const ContactSection: React.FC<{ onSubmit: (e: React.FormEvent) => void }> = ({ onSubmit }) => (
    <section id="contact" className="relative py-32 bg-navy-950 bg-fixed bg-cover bg-center" style={{backgroundImage: "url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1600')"}}>
        <div className="absolute inset-0 bg-navy-900/90"></div>
        <div className="relative z-10 w-[80vw] mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
                <div className="pt-8">
                    <h2 className="text-4xl md:text-5xl font-sans font-bold text-white mb-6 leading-tight">
                        Ready to Transform Your Compliance Journey?
                    </h2>
                    <p className="text-lg text-slate-300 font-light mb-12 leading-relaxed">
                        Let's have a conversation about how we can work together to achieve your goals. Our team in California is ready to assist you.
                    </p>
                    <div className="space-y-8">
                        <div className="flex items-center group">
                            <div className="w-14 h-14 bg-orange-500 rounded-full flex items-center justify-center text-white mr-6 shrink-0 shadow-lg shadow-orange-500/30 group-hover:scale-110 transition-transform duration-300">
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                            </div>
                            <div>
                                <p className="font-bold text-white text-lg mb-0.5">Email Us</p>
                                <p className="text-slate-300 font-medium group-hover:text-orange-400 transition-colors cursor-pointer">consult@gcpclinical.com</p>
                            </div>
                        </div>
                        <div className="flex items-center group">
                            <div className="w-14 h-14 bg-orange-500 rounded-full flex items-center justify-center text-white mr-6 shrink-0 shadow-lg shadow-orange-500/30 group-hover:scale-110 transition-transform duration-300">
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                            </div>
                            <div>
                                <p className="font-bold text-white text-lg mb-0.5">Location</p>
                                <p className="text-slate-300 font-medium">San Diego, California</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div>
                    <form onSubmit={onSubmit} className="glass-form-deep p-8 md:p-10">
                        <h3 className="text-2xl font-bold text-white mb-8">Send a Message</h3>
                        <div className="space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <ContactInput label="Name" />
                                <ContactInput label="Email" type="email" />
                            </div>
                            <div className="relative">
                                <label className="block text-slate-300 text-sm font-semibold mb-2 ml-1">Topic</label>
                                <select className="w-full bg-slate-800/80 border border-slate-600 rounded-xl px-4 py-3 text-white focus:bg-slate-800 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition appearance-none cursor-pointer">
                                    <option className="bg-navy-900">Clinical Audit</option>
                                    <option className="bg-navy-900">Strategy Consulting</option>
                                    <option className="bg-navy-900">QMS Development</option>
                                    <option className="bg-navy-900">Other Inquiry</option>
                                </select>
                                <div className="absolute right-4 bottom-3.5 pointer-events-none text-slate-400 text-xs">▼</div>
                            </div>
                            <div>
                                <label className="block text-slate-300 text-sm font-semibold mb-2 ml-1">How can we help?</label>
                                <textarea rows={4} className="w-full bg-slate-800/80 border border-slate-600 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:bg-slate-800 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition resize-none"></textarea>
                            </div>
                            <button type="submit" className="w-full bg-orange-600 hover:bg-orange-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-orange-600/30 transition-all duration-300 transform hover:-translate-y-1 text-lg">
                                Send Message
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </section>
);

export const FooterSection: React.FC = () => (
    <footer className="bg-navy-900 text-slate-300 py-16 border-t border-white/10 relative bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-800 to-navy-900">
        <div className="w-[80vw] mx-auto">
            <div className="border-b border-white/10 pb-12 mb-12">
                <h2 className="text-4xl md:text-6xl font-bold text-white max-w-4xl leading-tight">
                    Compliance is a journey. <br/>
                    <span className="text-orange-500">Let's walk it together.</span>
                </h2>
            </div>
            <div className="grid md:grid-cols-4 gap-12 mb-12">
                <div className="col-span-1 md:col-span-1">
                    <div className="flex items-center gap-2 mb-6 text-white">
                        <LogoIcon className="h-[60px] w-auto brightness-0 invert" />
                    </div>
                    <p className="text-sm leading-relaxed mb-6 text-slate-400">
                        Elevating clinical research standards through expert auditing and strategic compliance consulting.
                    </p>
                    <div className="flex gap-4">
                        <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-[#0077b5] transition-colors text-white">
                            <IconLinkedin />
                        </a>
                    </div>
                </div>
                <div>
                    <h4 className="text-white font-bold mb-6 tracking-wide">Quick Links</h4>
                    <ul className="space-y-3 text-sm text-slate-400">
                        <li><a href="#" className="hover:text-orange-400 transition">Services</a></li>
                        <li><a href="#" className="hover:text-orange-400 transition">About Us</a></li>
                        <li><a href="#" className="hover:text-orange-400 transition">Careers</a></li>
                        <li><a href="#" className="hover:text-orange-400 transition">Privacy Policy</a></li>
                    </ul>
                </div>
                <div className="col-span-1 md:col-span-2">
                    <h4 className="text-white font-bold mb-6 tracking-wide">Stay Compliant</h4>
                    <p className="text-sm mb-4 text-slate-400">Subscribe to our newsletter for the latest FDA updates.</p>
                    <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); alert('Subscribed!'); }}>
                        <input type="email" placeholder="Enter your email" className="bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-slate-400 flex-1 focus:outline-none focus:border-orange-500" />
                        <button type="submit" className="bg-orange-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-orange-700 transition">
                            Subscribe
                        </button>
                    </form>
                </div>
            </div>
            <div className="border-t border-white/10 pt-8 flex justify-between items-center text-xs font-mono text-slate-500">
                <p>© 2025 GCP Clinical Trials. All rights reserved.</p>
                <p>Designed by Web Design Vibe®</p>
            </div>
        </div>
    </footer>
);