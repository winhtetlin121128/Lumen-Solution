import { useRef } from 'react';

import Homepagehero from '../components/hero';
import Preproject from '../components/preproject';
import Navbar from '../components/ui/navbar';
import Background from '../components/ui/background';

const Home = () => {

    const HomeRef = useRef(null);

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
                />
                <Homepagehero 
                HomeRef= {HomeRef}
                />
                <Preproject />
            </div>
        </div>
    )
}

export default Home;