import { useRef } from 'react';

import Homepagehero from '../components/hero';
import Servicesection from '../components/service';
import Navbar from '../components/ui/navbar';
import Background from '../components/ui/background';
import Service from '../components/service';

const Home = () => {

    const HomeRef = useRef(null);
    const ServiceRef = useRef(null);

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
                <Navbar 
                ScrollToSection = {ScrollToSection}
                HomeRef = {HomeRef}
                ServiceRef = {ServiceRef}
                />
                <Homepagehero 
                HomeRef= {HomeRef}
                ServiceRef = {ServiceRef}
                ScrollToSection={ScrollToSection}
                />
                <Servicesection 
                ServiceRef = {ServiceRef}
                />
            </div>
        </div>
    )
}

export default Home;