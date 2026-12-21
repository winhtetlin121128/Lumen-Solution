import { Route, Routes, BrowserRouter } from 'react-router-dom';
import { ReactLenis } from 'lenis/react'
import Homeroute from './app/home';
import Projectroute from './app/project';
import AdminDashboard from './app/admin/admin';
import Contactroute from './app/contact';


// Admin Panel Route
import Panel from './components/admin/panel';
import Inbox from './components/admin/components/inbox';
import Home from './components/admin/components/home';
import Spam from './components/admin/components/spam';
import Task from './components/admin/components/task';
import Project from './components/admin/components/project';
import Staff from './components/admin/components/staff';

export default function App() {

  return (
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Homeroute />} />
          <Route path='/project' element={<Projectroute />}/>
          <Route path='/contact' element={<Contactroute />}/>
          
          <Route path='/admin' element={<AdminDashboard />}>
              <Route element={<Panel />}>
                <Route index element={<Home />} />
                <Route path='home' element={<Home />} />
                <Route path='inbox' element={<Inbox />} />
                <Route path='spam' element={<Spam />} />
                <Route path='task' element={<Task />} />
                <Route path='project' element={<Project />} />
                <Route path='staff' element={<Staff />} />
              </Route>
          </Route>
          
        </Routes>
      </BrowserRouter>
  )
}