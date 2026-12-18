import { Route, Routes, BrowserRouter } from 'react-router-dom';
import { ReactLenis } from 'lenis/react'
import Homeroute from './app/home';
import Projectroute from './app/project';
import Contactroute from './app/contact';

export default function App() {

  return (
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Homeroute />} />
          <Route path='/project' element={<Projectroute />}/>
          <Route path='/contact' element={<Contactroute />}/>
        </Routes>
      </BrowserRouter>
  )
}