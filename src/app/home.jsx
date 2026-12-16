import { useRef, useEffect } from 'react';

import Homepagehero from '../components/hero';
import Servicesection from '../components/service';
import HowitworkSection from '../components/howitwork';
import Navbar from '../components/ui/navbar';
import Background from '../components/ui/background';
import Lenis from 'lenis';
import Processbar from '../components/ui/process';

const Home = () => {

    const HomeRef = useRef(null);
    const ServiceRef = useRef(null);
    const HowitworkRef = useRef(null);
    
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
        <div className='w-full h-full flex flex-col relaive'>

            <Background />

            <div className='absolute w-full'>
                <Processbar />
                <Navbar 
                ScrollToSection = {ScrollToSection}
                HomeRef = {HomeRef}
                ServiceRef = {ServiceRef}
                HowitworkRef = {HowitworkRef}
                />
                <Homepagehero 
                HomeRef= {HomeRef}
                ServiceRef = {ServiceRef}
                ScrollToSection={ScrollToSection}
                />
                <Servicesection 
                ServiceRef = {ServiceRef}
                />
                <HowitworkSection
                HowitworkRef = {HowitworkRef}
                />
            </div>
        </div>
    )
}

export default Home;