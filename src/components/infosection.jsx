import React from 'react';
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

export default function InfoSection() {
    const textRef = React.useRef(null);
    useGSAP(() => {
        const text = new SplitType(textRef.current, { types: 'chars' });
        gsap.to('.info-section', {
            scrollTrigger: {
                trigger: '.hero-content', // Stable trigger container
                start: "top bottom",
                end: "bottom top",
                scrub: true,
            },
            y: -400,                // Slight parallax
            ease: 'none',
        })
        gsap.fromTo(text.chars,
            {
                opacity: 0,
                y: 20,
            }, {
                y: 0,
                opacity: 1,
                ease: "power1.out",
                stagger: 0.2,
                scrollTrigger: {
                    trigger: '.info-section-content',
                    start: "top 70%",
                    end: "top 35%",
                    scrub: true,
                }
            }
            )
    })
    return (
        <div className="info-section bg-brand-primary w-full h-380 mt-0 z-0">
            <div className="info-section-content flex flex-col items-center justify-center h-80 w-[30%]   rounded-sm mx-auto">
                <h1 ref={textRef} className="info-section-header font-headline text-brand-surface text-[9.5rem]">ABOUT US</h1>

            </div>

        </div>
    )
}