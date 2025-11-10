import React, { useState , useEffect} from 'react';
import SideBar from '../components/SideBar';
import { Outlet, Link } from 'react-router';
import Navbar from '../components/Navbar';
import TableEdit from '../components/TableEdit';
const Admin = () => {
  const [show, setShow] = useState(false)
  const [navFull, setNavFull] = useState(
()=> JSON.parse(localStorage.getItem('navFull'))?? true
  )
  useEffect(() => {
    localStorage.setItem('navFull', JSON.stringify(navFull));
  }, [navFull]);
  return (
    <>
    <TableEdit show={show} setShow={setShow}/>
    <div className='min-h-screen bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 min-w-screen w-full relative flex gap-[20px] overflow-x-hidden'>
      <SideBar onClick={()=> setNavFull(true)} onClose={()=> setNavFull(false)}/>
      {/* Main content area */}

      <main className='flex w-screen justify-center  h-full flex-col gap-5 mt-3'>
        
        <Navbar navFull={navFull} onClose={()=> setNavFull(false)}/>
        <Outlet context={{setShow, show}}/>
        {/* 👈 child routes (Timetable, AssignTeacher) will render here */}
      </main>
    </div>
    </>
  );
};

export default Admin;