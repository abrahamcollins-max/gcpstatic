import React, { useState, useEffect } from 'react';

const HeroCardCarousel: React.FC = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    const cards = [
        {
            id: 1,
            label: "AUDIT SUCCESS RATE",
            value: "100%",
            icon: <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />,
            quote: "\"Zero 483s in our last FDA inspection.\"",
            visual: "bar" 
        },
        {
            id: 2,
            label: "CLIENT SATISFACTION",
            value: "4.9/5",
            icon: <path strokeLinecap="round" strokeLinejoin="round" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />,
            quote: "\"The most seamless audit process ever.\"",
            visual: "stars"
        },
        {
            id: 3,
            label: "AUDIT SPEED",
            value: "2 WEEKS",
            icon: <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />,
            quote: "\"30% faster than industry average.\"",
            visual: "graph"
        }
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % cards.length);
        }, 4000); 
        return () => clearInterval(interval);
    }, [cards.length]);

    return (
        <div className="card-perspective relative w-full max-w-sm h-64 ml-auto">
            {cards.map((card, index) => {
                let position = 'waiting';
                let style: React.CSSProperties = {};

                if (index === activeIndex) {
                    position = 'active';
                    style = {
                        opacity: 1,
                        transform: 'translateY(0) translateZ(0) scale(1)',
                        zIndex: 20,
                        filter: 'blur(0px)'
                    };
                } else if (index === (activeIndex + 1) % cards.length) {
                    position = 'next';
                    style = {
                        opacity: 0.6,
                        transform: 'translateY(40px) translateZ(-50px) scale(0.9)',
                        zIndex: 10,
                        filter: 'blur(2px)'
                    };
                } else {
                    position = 'prev';
                    style = {
                        opacity: 0,
                        transform: 'translateY(-60px) translateZ(-100px) scale(0.8)',
                        zIndex: 0,
                        filter: 'blur(4px)'
                    };
                }

                // Handle the wrap-around animation smoothness
                const isLastAndFirst = activeIndex === cards.length - 1 && index === 0;
                if(isLastAndFirst) {
                        style = {
                        opacity: 0.6,
                        transform: 'translateY(40px) translateZ(-50px) scale(0.9)',
                        zIndex: 10,
                        filter: 'blur(2px)'
                    };
                }

                return (
                    <div 
                        key={card.id}
                        className="absolute inset-0 transition-all duration-700 ease-in-out"
                        style={style}
                    >
                        <div className="glass-level-2 p-8 border-white/60 bg-white/90 shadow-2xl h-full flex flex-col justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-500 ring-4 ring-orange-50">
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                        {card.icon}
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">{card.label}</p>
                                    <p className="text-3xl font-extrabold text-navy-900 tracking-tight">{card.value}</p>
                                </div>
                            </div>
                            
                            <div className="py-2">
                                {card.visual === 'bar' && (
                                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                        <div className="h-full bg-orange-500 w-full animate-pulse shadow-[0_0_10px_rgba(249,115,22,0.5)]"></div>
                                    </div>
                                )}
                                {card.visual === 'stars' && (
                                    <div className="flex gap-1">
                                        {[1,2,3,4,5].map(s => (
                                            <span key={s} className="text-orange-400">★</span>
                                        ))}
                                    </div>
                                )}
                                {card.visual === 'graph' && (
                                    <div className="flex items-end gap-1 h-8">
                                        <div className="w-1/5 bg-orange-200 h-2 rounded-t"></div>
                                        <div className="w-1/5 bg-orange-300 h-4 rounded-t"></div>
                                        <div className="w-1/5 bg-orange-400 h-6 rounded-t"></div>
                                        <div className="w-1/5 bg-orange-500 h-full rounded-t animate-pulse"></div>
                                        <div className="w-1/5 bg-orange-300 h-5 rounded-t"></div>
                                    </div>
                                )}
                            </div>

                            <p className="text-sm text-slate-500 italic border-l-2 border-orange-200 pl-3">
                                {card.quote}
                            </p>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default HeroCardCarousel;