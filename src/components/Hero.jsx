import React from 'react';
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from 'split-type';
import whiteTulip from '../assets/white-tulip-nobg.png';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
    const textRef = React.useRef(null);
    useGSAP(() => {
        const text = new SplitType(textRef.current, { types: 'chars' });

        gsap.fromTo(
            text.chars,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 1, ease: "power2.out", stagger: 0.1 });

        gsap.to('.hero-img', {
            scrollTrigger: {
                trigger: '.hero-content', // Stable trigger container
                start: "top bottom",
                end: "bottom top",
                scrub: true,
            },
            y: -400,                // Slight parallax
            ease: 'none',
        })
        gsap.to('.hero-header', {
            scrollTrigger: {
                trigger: '.hero-header',
                start: "top bottom",
                end: "bottom top",
                scrub: true,
            },
            y: 175,                // Slower movement down
            ease: 'none',
        })
        gsap.fromTo('.tile-left',
            {
                x: -500,
                opacity: 0
            }, // START: Wo kommt es her?
            {
                x: 0,
                opacity: 1,
                ease: 'power1.out',
                y: -22,
                scrollTrigger: {
                    trigger: '.tile-left',
                    start: "top 100%", // Startet, wenn die Kachel 90% vom oberen Bildschirmrand ist
                    end: "top 60%",   // Ist fertig animiert, wenn sie bei 60% angekommen ist
                    scrub: 3,
                    // '1' für ein weiches Nachlaufen (Smoothness)
                }
            } // ZIEL: Wo soll es hin?
        );
        gsap.fromTo('.tile-right',
            {
                x: 500,
                opacity: 0,
            }, // START: Wo kommt es her?
            {
                x: 0,
                opacity: 1,
                ease: 'power1.out',
                y: -22,
                scrollTrigger: {
                    trigger: '.tile-right',
                    start: "top 90%", // Startet, wenn die Kachel 90% vom oberen Bildschirmrand ist
                    end: "top 55%",   // Ist fertig animiert, wenn sie bei 60% angekommen ist
                    scrub: 3,         // '1' für ein weiches Nachlaufen (Smoothness)
                }
            } // ZIEL: Wo soll es hin?
        );
    })

    return(
        <div className='hero bg-brand-background overflow-hidden min-h-screen flex flex-col mb-0'>
            <span ref={textRef} className="hero-header text-brand-primary font-headline text-headline text-center block mt-20 mx-auto w-fit mb-10">FLORAISON</span>
            
            <div className='hero-content flex items-center justify-center gap-8 px-10 relative flex-1'>
                <div className="tile-left max-w-sm p-8 bg-brand-surface rounded-sm border border-brand-border/30 shadow-sm z-10 -mt-20">
                    <h3 className="font-serif text-brand-primary text-xl font-medium">REFERENZ</h3>
                    <p className="font-serif text-brand-secondary text-sm mt-4 leading-relaxed italic">"Lorem ipsum dolor sit amet, consectetur adipiscing elit." - [Client Name]</p>
                </div>

                <div className="relative">
                    <img src={whiteTulip} alt="White Tulip" className="hero-img w-full h-full object-contain pointer-events-none mb-0 z-10 "/>
                </div>

                <div className="tile-right max-w-sm p-8 bg-brand-surface rounded-sm border border-brand-border/30 shadow-sm z-10 mt-64">
                    <h3 className="font-serif text-brand-primary text-xl font-medium">TESTIMONIAL</h3>
                    <p className="font-serif text-brand-secondary text-sm mt-4 leading-relaxed italic">"Lorem ipsum dolor sit amet, consectetur adipiscing elit." - [Client Name]</p>
                </div>
            </div>
        </div>
    )
}