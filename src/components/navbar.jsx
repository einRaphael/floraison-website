import React from 'react';
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

// WICHTIG: Hier müssen BEIDE Plugins rein!
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

export default function Navbar() {
    const navItems = [
        { name: 'About', href: 'about' },
        { name: 'Projects', href: 'projects' },
        { name: 'Services', href: 'services' },
        { name: 'Contact', href: 'contact' },
    ];

    useGSAP(() => {
        gsap.fromTo(
            ".fly-in",
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 1, ease: "power2.out", stagger: 0.1 }
        );
    });

    const scrollToSection = (id) => {
        gsap.to(window, {
            duration: 1.5,
            // GSAP sucht jetzt nach der ID, z.B. #about
            scrollTo: { y: `#${id}`, offsetY: 384 },
            ease: "power4.inOut"
        });
    };

    return (
        <nav className="uppercase gap-x-12 justify-center w-full bg-[#f3eee9]/80 backdrop-blur-md h-16 flex items-center px-4 fixed top-0 z-[100]">
            {navItems.map((item) => (
                <button
                    key={item.name}
                    onClick={() => scrollToSection(item.href)}
                    className="fly-in font-headline text-[#b0a8a0] hover:text-[#ac8f6e] text-[24px] font-thin transition-colors duration-300 ease-in-out"
                >
                    {item.name}
                </button>
            ))}
        </nav>
    );
}