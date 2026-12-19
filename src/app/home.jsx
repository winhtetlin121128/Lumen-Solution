import { useRef, useEffect } from 'react';

import Homepagehero from '../components/hero';
import Servicesection from '../components/service';
import HowitworkSection from '../components/howitwork';
import FAQssection from '../components/faq';
import Projectsection from '../components/project';
import Contactsection from '../components/connect';
import Navbar from '../components/ui/navbar';
import Footersection from '../components/ui/footer';
import Background from '../components/ui/background';
import Lenis from 'lenis';
import Processbar from '../components/ui/process';

import { motion } from 'motion/react'

const Home = () => {

    const HomeRef = useRef(null);
    const ServiceRef = useRef(null);
    const HowitworkRef = useRef(null);
    const FAQRef = useRef(null);
    const ProjectRef = useRef(null);
    
    useEffect(() => {
        const lenis = new Lenis();
        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);
    }, []);

    const ScrollToSection = (ref) => {
        ref.current?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        })
    }

    return (
        <motion.div 
        initial = {{ opacity: 0 }}
        animate = {{ opacity: 1 }}
        className='w-full h-full flex flex-col relative'>

            <Background />

            <div className='absolute w-full'>
                <Processbar />
                <Navbar 
                ScrollToSection = {ScrollToSection}
                HomeRef = {HomeRef}
                ProjectRef = {ProjectRef}
                ServiceRef = {ServiceRef}
                HowitworkRef = {HowitworkRef}
                FAQRef = {FAQRef}
                />
                <Homepagehero 
                HomeRef= {HomeRef}
                ProjectRef = {ProjectRef}
                ScrollToSection={ScrollToSection}
                />
                <Projectsection 
                ProjectRef = {ProjectRef}
                />
                <Servicesection 
                ServiceRef = {ServiceRef}
                />
                <HowitworkSection
                HowitworkRef = {HowitworkRef}
                />
                <FAQssection 
                FAQRef = {FAQRef}
                />
                <Contactsection />
                <Footersection 
                ScrollToSection = {ScrollToSection}
                HomeRef = {HomeRef}
                />
            </div>
        </motion.div>
    )
}

export default Home;