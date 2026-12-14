// Puts GSAP, ScrollTrigger and Lenis on window, as the original scripts expect.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
if (typeof window !== 'undefined') { window.gsap = gsap; window.ScrollTrigger = ScrollTrigger; window.Lenis = Lenis; }
export default gsap;
