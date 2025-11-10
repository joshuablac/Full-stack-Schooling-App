import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Login from './components/Login';
import Upload from './components/Upload';
import Admin from './pages/Admin';
import Timetable from './pages/Timetable';
import AssignTeacher from './pages/AssignTeacher';
import SideBar from './components/SideBar';

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/home' element={<Dashboard />} />
        <Route path='/upload' element={<Upload />} />
        <Route path='/' element={<Login />} />
        <Route path='/admin' element={<Admin />}>
          {/* default child for /admin */}
          <Route index element={<Timetable />} />

          {/* relative child route -> /admin/assign */}
          <Route path='assign' element={<AssignTeacher />} />
        </Route>
      </Routes>
    </div>
  );
};

export default App;
