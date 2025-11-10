import React, { useState } from 'react';
import navProfile from '../assets/nav-profile.svg';
import { Link } from 'react-router';
import {
  Bell,
  User,
  Search,
  Settings,
  LogOut,
  PlusCircle,
  UserPlus,
  ClipboardList,
  Slack,
  CheckCircle,
  X,
} from 'lucide-react';
const Navbar = ({ navFull,onClose}) => {
  const [query, setQuery] = useState('');
  return (
    <div>
      <header
        className={`flex items-center justify-between   px-10 py-6 bg-white shadow-sm border-b ${
          navFull
            ? 'w-[79%] ease-in duration-150 delay-75'
            : 'w-[67%] ease-in duration-150 delay-75'
        } transition ease-in duration-150 delay-75 rounded-xl`}
      >
        <div className='flex items-center gap-8'>
          <div className='rounded-md px-4 py-5 text-sm font-medium ring-1 ring-slate-200 hover:bg-slate-100 flex justify-center text-center'>
            Admin <br /> Dashboard
          </div>

          <div className='flex items-center gap-3 bg-slate-100 rounded-md px-4 py-4 forced-color-adjust-auto transition-all duration-200 ease-in'>
            <Search size={19} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder='Search teachers, subjects, classes...'
              className='bg-transparent outline-none text-sm w-72 focus:w-77 transition-all duration-200 ease-in'
            />
          </div>
        </div>

        <div className='flex items-center gap-4'>
          <Link to='/admin/assign' onClick={onClose}>
            {' '}
            <button
              className='relative p-2 rounded-md hover:bg-slate-100 cursor-pointer'
              title='Notifications'
            >
              <Bell size={27} />
              <span className='absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] font-semibold px-1 rounded-full'>
                3
              </span>
            </button>
          </Link>

          <div className='flex items-center gap-3'>
            <img src={navProfile} alt='' className='w-[110px]' />
          </div>
        </div>
      </header>
    </div>
  );
};

export default Navbar;
